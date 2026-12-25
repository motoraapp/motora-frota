// Ciclo de vida dos QR Codes do Asaas: registrar antes de mostrar, uma geração por motorista por vez,
// conferir pagamentos em processamento e cancelar os códigos substituídos.
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
type Extra = Record<string, any>;

// Mensagem segura para mostrar a quem pediu o Pix. Qualquer outro erro sai com texto genérico.
export class Aviso extends Error {}
export class ErroAsaas extends Error {
  status: number;
  constructor(status: number, texto: string) { super(texto); this.status = status; }
}
const RECEBIDO = ["RECEIVED", "CONFIRMED"], PROCESSANDO = ["PENDING", "AWAITING_RISK_ANALYSIS"];
const TRAVA = "pix_restante_em_andamento";

export function controleQr(admin: SupabaseClient, asaas: (metodo: string, caminho: string, corpo?: unknown) => Promise<Extra>) {
  async function rpc(nome: string, p: Extra) {
    const { data, error } = await admin.rpc(nome, p);
    if (error) throw new Error("banco: " + nome);
    return data;
  }
  // Mesma trava para aplicativo, link, dono, webhook e rotinas automáticas. Vence sozinha em 2 minutos.
  async function travar(id: string, esperaMs = 30000) {
    const token = crypto.randomUUID(), fim = Date.now() + esperaMs;
    for (;;) {
      await admin.from(TRAVA).delete().eq("driver_id", id).lt("inicio", new Date(Date.now() - 120000).toISOString());
      const { error } = await admin.from(TRAVA).insert({ driver_id: id, token });
      if (!error) return token;
      if (error.code !== "23505") throw new Error("banco: trava");
      if (Date.now() >= fim) throw new Aviso("Outro Pix está sendo gerado. Aguarde um minuto e tente de novo.");
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  const destravar = (id: string, token: string) => admin.from(TRAVA).delete().eq("driver_id", id).eq("token", token);

  // O filtro é repetido aqui: se o Asaas o ignorasse, viriam pagamentos de outras pessoas.
  async function pagamentosDe(qr: string) {
    const r = await asaas("GET", `/payments?pixQrCodeId=${encodeURIComponent(qr)}&limit=20`);
    if (!Array.isArray(r?.data)) throw new ErroAsaas(0, "Asaas: lista de pagamentos inválida");
    const lista = r.data.filter((p: Extra) => p.pixQrCodeId === qr);
    return {
      recebidos: lista.filter((p: Extra) => RECEBIDO.includes(p.status)).map((p: Extra) => String(p.id)) as string[],
      processando: lista.some((p: Extra) => PROCESSANDO.includes(p.status)),
    };
  }
  async function dono(qr: unknown) {
    if (!qr) return null;
    const { data, error } = await admin.from("motora_pix_qrs").select("qr, driver_id, origem, estado, teste, pagamento, criado_em").eq("qr", String(qr)).maybeSingle();
    if (error) throw new Error("banco: qr");
    return data as Extra | null;
  }
  // Registro antes de mostrar: o pagamento de um código sempre encontra o motorista.
  async function registrar(qr: Extra, driver: string | null, valor: number, origem: string, expira: string | null = null, teste = false) {
    try {
      await rpc("motora_qr_registrar", { p_qr: qr.id, p_driver: driver, p_valor: valor, p_origem: origem, p_codigo: qr.payload || null, p_expira: expira, p_teste: teste });
    } catch (e) {
      await asaas("DELETE", `/pix/qrCodes/static/${encodeURIComponent(qr.id)}`).catch(() => {});
      throw e;
    }
  }
  // Cancela os substituídos. Confere pagamentos antes e depois do DELETE: o Pix pode cair nesse intervalo.
  // Falha de rede não perde nada, o registro continua na fila. Devolve pagamentos encontrados para registro.
  async function limpar(driver: string | null = null, limite = 10) {
    const achados: { id: string; qr: string }[] = [];
    let pendencias = 0;
    for (const x of (await rpc("motora_qr_pendentes", { p_driver: driver, p_limite: limite }) ?? []) as Extra[]) {
      try {
        let p = await pagamentosDe(x.qr);
        if (!p.recebidos.length && !p.processando) {
          try { await asaas("DELETE", `/pix/qrCodes/static/${encodeURIComponent(x.qr)}`); }
          catch (e) { if (!(e instanceof ErroAsaas) || e.status !== 404) throw e; }
          p = await pagamentosDe(x.qr);
        }
        if (p.recebidos.length) {
          // quem chama registra o recibo e só depois encerra o código; se cair no meio, a fila tenta de novo
          if (x.origem !== "legado") achados.push(...p.recebidos.map((id) => ({ id, qr: x.qr })));
          else await rpc("motora_qr_concluir", { p_qr: x.qr, p_estado: "pago", p_pagamento: p.recebidos[0] });
        } else if (!p.processando) await rpc("motora_qr_concluir", { p_qr: x.qr, p_estado: "cancelado" });
        else pendencias++;
      } catch { pendencias++; console.warn("asaas.qr.cancelamento_adiado", x.tentativas); }
    }
    return { achados, pendencias };
  }
  return { rpc, travar, destravar, pagamentosDe, dono, registrar, limpar };
}
