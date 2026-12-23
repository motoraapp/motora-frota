// Muse pessoal: a única escrita é o controle de uso da chave. Nunca aceitar
// o motorista pela URL, retornar linhas inteiras, registrar o pedido ou a chave.
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
import { Buffer } from "node:buffer";
import QRCode from "npm:qrcode@1.5.4";
import jsQR from "npm:jsqr@1.4.0";
import { PNG } from "npm:pngjs@7.0.0";
import { pixConfere } from "../_shared/pix.ts";
import { calcularSaldo, consultarSaldo } from "../_shared/saldo.ts";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "x-api-key, authorization, content-type, apikey",
  "Cache-Control": "no-store",
};
const json = (dados: object, status = 200) => Response.json(dados, {
  status, headers: status === 429 ? { ...headers, "Retry-After": "60" } : headers,
});
const erro = (error: string, status: number) => json({ ok: false, error }, status);
const negar = () => erro("Acesso não autorizado.", 401);
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function reais(n: number | null) {
  if (n == null || !Number.isFinite(n)) return null;
  const valor = Math.round(n * 100) / 100;
  return { valor, formatado: brl(valor) };
}
const fuso = "America/Sao_Paulo";
const dia = (ms: number) => new Date(ms).toLocaleDateString("sv-SE", { timeZone: fuso });
function data(v: string | null) {
  if (!v) return null;
  const d = new Date(v);
  if (!Number.isFinite(+d)) return null;
  return { iso: d.toISOString(), texto: d.toLocaleString("pt-BR", { timeZone: fuso }), fuso };
}

// Observações livres e comprovantes podem conter dados pessoais. Expor apenas
// a natureza da cobrança, sem copiar notas, nomes de terceiros ou [atraso:id].
function descricao(v: string | null) {
  const s = v || "";
  if (/\[atraso:/i.test(s)) return "Multa e juros de atraso";
  const itens = ["Aluguel", "Caução", "Multa", "Desconto", "Ajuste"].filter(x => s.toLowerCase().includes(x.toLowerCase()));
  return itens.join(" + ") || "Cobrança da locação";
}

// Só assina PNG de Pix do próprio motorista e com o mesmo conteúdo da cobrança.
// Nunca usa qr_semana, caminhos informados pela requisição ou serviços externos.
async function imagemPix(admin: SupabaseClient, d: Record<string, any>, valor: number) {
  const path = String(d.pix_qr_path || "");
  let codigo = pixConfere(d.pix_code, valor, true);
  const vazio = { copia_e_cola: null, qr_code_imagem: null, qr_code_expira_em: null };
  if (d.pix_code && !codigo) return vazio;
  if (path.startsWith(d.id + "/") && /^pix-qr-(?:asaas-)?\d+\.png$/i.test(path.slice(d.id.length + 1))) {
    try {
      const docs = admin.storage.from("docs");
      const { data: blob } = await docs.download(path);
      if (blob && blob.size <= 1500000) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const view = new DataView(bytes.buffer);
        if (view.getUint32(16) <= 1600 && view.getUint32(20) <= 1600) {
          const png = PNG.sync.read(Buffer.from(bytes));
          const lido = jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data;
          if (lido && pixConfere(lido, valor, true) && (codigo ? lido === codigo : !d.pix_extra?.asaas?.qr)) {
            codigo = lido;
            const fim = new Date(Date.now() + 600000).toISOString();
            const { data: link } = await docs.createSignedUrl(path, 600);
            if (link?.signedUrl) return { copia_e_cola: codigo, qr_code_imagem: link.signedUrl, qr_code_expira_em: fim };
          }
        }
      }
    } catch { /* Imagem indisponível ou divergente. Redesenhar só do código atual. */ }
  }
  if (!codigo) return vazio;
  const imagem = await QRCode.toDataURL(codigo, { type: "image/png", width: 480, margin: 4 });
  return { copia_e_cola: codigo, qr_code_imagem: imagem, qr_code_expira_em: null };
}


function demoConfigurada(d: Record<string, any>, cfg: Record<string, any>, acao: string, q: URLSearchParams,
  resposta: (dados: object) => Response) {
  const moeda = (v: unknown, padrao: number) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 1000000 ? Math.round(v * 100) / 100 : padrao;
  const aluguel = moeda(cfg.aluguel_semanal, 1500);
  const pagoAluguel = moeda(cfg.aluguel_semanal, -1) < 0 ? Math.min(aluguel, 1000) : 0;
  const saldoAluguel = moeda(aluguel - pagoAluguel, 0);
  const caucao = moeda(cfg.caucao_total, 0), paga = Math.min(caucao, moeda(cfg.caucao_paga, 0));
  const restante = moeda(caucao - paga, 0), saldo = Math.round((saldoAluguel + restante) * 100) / 100;
  const inicio = new Date(dia(Date.now()) + "T00:00:00Z");
  inicio.setUTCDate(inicio.getUTCDate() - (inicio.getUTCDay() + 6) % 7);
  const quando = (dias: number, hora = "12:00:00") => new Date(+inicio + dias * 86400000).toISOString().slice(0, 10) + "T" + hora + "-03:00";
  const venc = quando(6, "23:59:59"), detalhes = { aluguel_semanal: reais(aluguel), saldo_aluguel: reais(saldoAluguel),
    caucao: { total: reais(caucao), paga: reais(paga), restante: reais(restante) }, saldo: reais(saldo),
    saldo_descricao: "Soma do aluguel semanal e da caução restante; a caução não integra o Pix semanal simulado." };
  if (acao === "resumo") return resposta({ nome: d.name, veiculo: { modelo: typeof cfg.veiculo_modelo === "string" && /^[a-zA-Z0-9 .\/-]{1,64}$/.test(cfg.veiculo_modelo.trim()) ? cfg.veiculo_modelo.trim() : "Carro de teste", placa: "TESTE" }, status_pagamento: saldoAluguel > 0 ? "Pendente" : "Em dia",
    ...detalhes, proximo_vencimento: saldoAluguel > 0 ? data(venc) : null, em_atraso: false, dias_atraso: 0, multa: reais(0), juros: reais(0), aguardando_conferencia: false });
  if (acao === "pix_atual") return resposta({ ativo: saldoAluguel > 0, pagavel: false, valor: reais(saldoAluguel), vencimento: saldoAluguel > 0 ? data(venc) : null,
    descricao: "Aluguel semanal (demonstração)", copia_e_cola: null, qr_code_imagem: null, qr_code_expira_em: null, mensagem: "Pix fictício, sem código pagável. Caução separada." });
  if (acao === "lembretes") return resposta({ avisos: [
    ...(saldoAluguel > 0 ? [{ tipo: "pix_demonstracao", titulo: "Aluguel semanal de teste", texto: "Cobrança fictícia, sem pagamento real.", valor: reais(saldoAluguel), vencimento: data(venc) }] : []),
    ...(restante > 0 ? [{ tipo: "caucao_pendente", titulo: "Caução de teste", texto: "Saldo separado do aluguel semanal.", valor: reais(restante) }] : []),
  ] });
  const limite = Math.min(30, Math.max(1, Math.trunc(Number(q.get("limite"))) || 10));
  const cobrancas = [
    { data: data(quando(0)), vencimento: data(venc), valor: reais(aluguel), descricao: "Aluguel semanal (demonstração)", situacao: saldoAluguel === 0 ? "Quitada" : pagoAluguel > 0 ? "Parcial" : "Em aberto" },
    ...(caucao > 0 ? [{ data: data(quando(-7)), vencimento: null, valor: reais(caucao), descricao: "Caução (demonstração)", situacao: restante === 0 ? "Quitada" : paga > 0 ? "Parcial" : "Em aberto" }] : []),
  ].slice(0, limite);
  const pagamentos = [
    ...(pagoAluguel > 0 ? [{ data: data(quando(0)), valor: reais(pagoAluguel), descricao: "Pagamento fictício do aluguel", situacao: "Confirmado" }] : []),
    ...(paga > 0 ? [{ data: data(quando(-7)), valor: reais(paga), descricao: "Pagamento fictício da caução", situacao: "Confirmado" }] : []),
  ].slice(0, limite);
  return resposta({ ...detalhes, cobrancas, pagamentos });
}

export async function atender(req: Request, admin: SupabaseClient) {
  if (req.method === "OPTIONS") return new Response(null, { headers, status: 204 });
  if (req.method !== "GET") return erro("Use GET para consultar.", 405);
  try {
    const chave = req.headers.get("x-api-key") || req.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
    if (!chave || !/^mtr_live_[a-f0-9]{64}$/.test(chave)) return negar();
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(chave));
    const p_hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    const { data: acesso, error } = await admin.rpc("validar_chave_motorista", { p_hash });
    if (error) throw error;
    if (acesso?.limite) return erro("Limite de consultas atingido. Aguarde um minuto.", 429);
    if (!acesso?.driver_id) return negar();
    const q = new URL(req.url).searchParams;
    const acao = q.get("acao") || "resumo";
    if (!["resumo", "pix_atual", "lembretes", "historico"].includes(acao)) return erro("Consulta inválida.", 400);
    const { data: d, error: falha } = await admin.from("profiles")
      .select("id,name,created_at,vehicle_id,payment_status,deleted_at,pix_extra,pix_sent_at,pix_due_at,pix_amount,pix_code,pix_qr_path,pix_description")
      .eq("id", acesso.driver_id).eq("role", "driver").maybeSingle();
    if (falha) throw falha;
    if (!d || d.deleted_at) return erro("Cadastro indisponível.", 403);
    const ex = d.pix_extra || {};
    if (ex.contrato_encerrado || ex.arquivado) return erro("Locação encerrada.", 403);
    if (ex.sem_cobranca) return erro("Sem cobrança ativa.", 403);

    // Conta fictícia, sem lançamentos no financeiro e sem código transferível.
    // A marca vem do perfil e nunca da requisição do Muse.
    const demo = ex.muse_demonstracao === true;
    if (!demo) {
      const flag = await admin.from("app_settings").select("value").eq("key", "muse_api_real_enabled").maybeSingle();
      if (flag.error) throw flag.error;
      if (flag.data?.value !== true) return erro("Muse disponível somente na demonstração durante o piloto.", 403);
    }
    const resposta = (dados: object) => json({ ok: true, ...(demo ? { demonstracao: true, aviso: "Simulação sem pagamento real." } : {}), ...dados });
    const cfg = ex.muse_demo_config;
    if (demo && cfg && typeof cfg === "object" && !Array.isArray(cfg) && Object.keys(cfg).some(k => ["aluguel_semanal", "caucao_total", "caucao_paga", "veiculo_modelo"].includes(k)))
      return demoConfigurada(d, cfg, acao, q, resposta);
    if (demo) {
      d.pix_sent_at = d.created_at;
      d.pix_due_at = dia(Date.parse(d.created_at) + 86400000) + "T23:59:59-03:00";
      d.pix_description = "Aluguel de demonstração";
      d.pix_amount = 500;
    }
    const s = demo ? calcularSaldo(d, [
      { id: "teste", sent_at: d.pix_sent_at, due_at: d.pix_due_at, amount: 1500, description: d.pix_description },
    ], [{ created_at: d.created_at, confirmed_at: d.created_at, ai_result: { valor: 1000 } }], {})
      : await consultarSaldo(admin, d);
    if (demo) d.pix_amount = s.restanteTotal;
    const saldo = s.restanteTotal;
    const agora = Date.now();
    const abertas = s.charges.filter(c => c.remaining > 0.005 && c.h.due_at)
      .sort((a, b) => Date.parse(a.h.due_at) - Date.parse(b.h.due_at));
    const venc = abertas[0]?.h.due_at || (saldo > 0 ? d.pix_due_at : null);
    const dias = s.temAtraso && venc ? Math.max(1, Math.round((Date.parse(dia(agora)) - Date.parse(dia(Date.parse(venc)))) / 86400000)) : 0;
    const valor = Number(d.pix_amount);
    const parcial = Number(ex.parcial?.valor) === valor && valor <= saldo
      && !!ex.parcial?.qr && ex.parcial.qr === ex.asaas?.qr && !s.temReciboAtualDepoisDoQr;
    const atualizado = valor === saldo && ((ex.asaas?.qr && ex.asaas.qr_restante === ex.asaas.qr)
      || (ex.atraso_qr?.data === dia(agora) && Number(ex.atraso_qr.total) === valor));
    const expirou = d.pix_due_at && Date.parse(d.pix_due_at) < agora;
    const ativo = demo || !s.temReciboAtualDepoisDoQr && saldo > 0 && valor > 0 && (d.pix_code || d.pix_qr_path)
      && (parcial || atualizado || (!expirou && valor === saldo));

    if (acao === "pix_atual") {
      if (!ativo) return resposta({ ativo: false, mensagem: "Nenhum Pix ativo para pagamento." });
      const entrega = demo ? { copia_e_cola: null, qr_code_imagem: null, qr_code_expira_em: null } : await imagemPix(admin, d, valor);
      if (!demo) {
        const { data: atual, error } = await admin.from("profiles").select("pix_code,pix_qr_path,pix_amount,pix_sent_at,pix_extra,deleted_at")
          .eq("id", acesso.driver_id).eq("role", "driver").maybeSingle();
        if (error) throw error;
        if (!atual || atual.deleted_at || atual.pix_extra?.sem_cobranca || atual.pix_extra?.contrato_encerrado || atual.pix_extra?.arquivado
          || atual.pix_code !== d.pix_code || atual.pix_qr_path !== d.pix_qr_path || atual.pix_amount !== d.pix_amount
          || atual.pix_sent_at !== d.pix_sent_at || atual.pix_extra?.asaas?.qr !== ex.asaas?.qr)
          return erro("Pix em atualização. Consulte novamente.", 409);
      }
      return resposta({ ativo: true, valor: reais(valor), vencimento: data(d.pix_due_at),
        descricao: descricao(d.pix_description), ...entrega,
        mensagem: demo ? "Pix fictício, sem código pagável." : entrega.copia_e_cola ? undefined : "Consulte o QR Code na aba Pagamento do MOTORA." });
    }
    if (acao === "resumo") {
      let veiculo = demo ? { modelo: "Carro de teste", placa: "TESTE" } : null;
      if (!demo && d.vehicle_id) {
        const v = await admin.from("vehicles").select("model,plate").eq("id", d.vehicle_id).is("deleted_at", null).maybeSingle();
        if (v.error) throw v.error;
        if (v.data) veiculo = { modelo: v.data.model, placa: v.data.plate };
      }
      return resposta({ nome: d.name, veiculo, status_pagamento: s.temAtraso ? "Em atraso" : "Em dia",
        saldo: reais(saldo), proximo_vencimento: data(venc), em_atraso: s.temAtraso, dias_atraso: dias,
        multa: reais(s.multaTotal), juros: reais(s.jurosTotal), aguardando_conferencia: s.aguardandoConferencia });
    }
    if (acao === "lembretes") {
      const avisos: object[] = [];
      const aviso = (tipo: string, titulo: string, texto: string, extra = {}) => avisos.push({ tipo, titulo, texto, ...extra });
      if (ativo) aviso("pix_disponivel", "Pix disponível", `Pix de ${brl(valor)} na aba Pagamento.`,
        { valor: reais(valor), gerado_em: data(ex.asaas?.criada_em || d.pix_sent_at) });
      if (s.temAtraso) aviso("atraso", "Pagamento em atraso",
        `Saldo de ${brl(saldo)}, incluindo multa de ${brl(s.multaTotal)} e juros de ${brl(s.jurosTotal)}.`,
        { dias, multa: reais(s.multaTotal), juros: reais(s.jurosTotal) });
      for (const [tipo, quando, ms] of [["vence_hoje", "hoje", agora], ["vence_amanha", "amanhã", agora + 86400000]] as const) {
        const c = abertas.find(c => Date.parse(c.h.due_at) >= agora && dia(Date.parse(c.h.due_at)) === dia(ms));
        if (c) aviso(tipo, `Vence ${quando}`, `Sua cobrança vence ${quando}.`, { vencimento: data(c.h.due_at) });
      }
      if (s.temAbatimentoParcial && saldo > 0) aviso("parcial", "Pagamento parcial recebido", `Falta pagar ${brl(saldo)}.`, { saldo: reais(saldo) });
      if (s.aguardandoConferencia) aviso("comprovante", "Comprovante recebido", "Aguardando conferência da locadora.");
      return resposta({ avisos });
    }
    const limite = Math.min(30, Math.max(1, Math.trunc(Number(q.get("limite"))) || 10));
    const cobrancas = s.charges.filter(c => Number(c.h.amount) > 0).slice(-limite).reverse().map(c => ({
      data: data(c.h.sent_at), vencimento: data(c.h.due_at), valor: reais(Number(c.h.amount)),
      descricao: descricao(c.h.description), situacao: c.remaining <= 0.005 ? "Quitada" : c.paid > 0 ? "Parcial" : "Em aberto",
    }));
    const pagamentos = s.pays.filter(r => r.confirmed_at).sort((a,b) => Date.parse(b.confirmed_at) - Date.parse(a.confirmed_at))
      .slice(0, limite).map(r => ({ data: data(r.confirmed_at), valor: reais(Number(r.paid_amount ?? r.ai_result?.valor ?? NaN)),
        descricao: r.ai_result?.origem === "asaas" ? "Pix confirmado pelo Asaas" : "Pagamento da locação", situacao: "Confirmado" }));
    return resposta({ cobrancas, pagamentos });
  } catch {
    return erro("Consulta indisponível no momento.", 503);
  }
}

const chaves = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || chaves.default || Object.values(chaves)[0] as string,
  { auth: { persistSession: false, autoRefreshToken: false } });

// Lista por função. Chamadas servidor a servidor continuam exigindo autenticação.
const origens = Deno.env.get("MOTORISTA_ORIGENS")?.split(",").map(s => s.trim()).filter(Boolean);
Deno.serve(async (req: Request) => {
  const origem = req.headers.get("origin");
  if (origens?.length && origem !== null && !origens.includes(origem)) {
    return new Response(null, { status: 403, headers: { "Cache-Control": "no-store", Vary: "Origin" } });
  }
  const resposta = await atender(req, admin);
  resposta.headers.set("Cache-Control", "no-store");
  resposta.headers.set("X-Content-Type-Options", "nosniff");
  if (origens?.length) {
    resposta.headers.append("Vary", "Origin");
    resposta.headers.delete("Access-Control-Allow-Origin");
    if (origem) resposta.headers.set("Access-Control-Allow-Origin", origem);
  }
  if ([401, 403, 429].includes(resposta.status)) console.warn("motorista.acesso", resposta.status);
  return resposta;
});
