// MOTORA - cobrança automática e conferência de pagamento pelo ASAAS
// Só vale para motoristas com "Pagamento automático pelo Asaas" ligado na ficha (profiles.asaas_auto_charge_enabled).
//
// acao "cobrar" (cron "motora-asaas-cobrar", todo dia 08:00 de Brasília):
//   para cada motorista ligado, quando falta 1 dia (ou no próprio dia, se a véspera falhou) para o dia de pagamento dele,
//   cria no Asaas um QR CODE PIX ESTÁTICO com o valor da semana (aluguel do carro + parcela da caução + multas pendentes + acréscimo repetido),
//   coloca o Pix copia e cola e o QR code no app do motorista e avisa (notificação + WhatsApp pelo robô).
//   POR QUE QR ESTÁTICO: no Asaas os 100 primeiros Pix recebidos no mês por chave ou QR estático não pagam taxa;
//   a "cobrança" comum (QR dinâmico) paga taxa. Assim fica gratuito (até 100 pagamentos por mês).
// acao "webhook" (o Asaas chama quando o pagamento cai):
//   descobre de quem é o pagamento (pelo QR code da semana ou, se pagou direto na chave, pelo CPF de quem pagou),
//   registra o pagamento como comprovante JÁ CONFERIDO, o app abate a cobrança, o motorista volta para "Em dia"
//   e o recibo vai para a fila do WhatsApp (o robô envia sozinho).
//
// acao "preparar" (botão no Financeiro): confere a conta e cria o aviso de pagamento no Asaas, sem gastar nada.
// CUSTO MÍNIMO: nunca criar cliente, cobrança comum ou notificação do Asaas aqui; só QR estático, que é o que não tem tarifa.
// Chaves (tabela app_secrets): asaas_key (colocada pelo dono), asaas_chave_pix (colada pelo dono), asaas_webhook_token (gerada pelo banco),
// asaas_ambiente = 'sandbox' para testes (sem ela usa a conta de verdade).
import { origensMotora, protegerOrigem } from "../_shared/origens.ts";
import { carregarAtraso, consultarSaldo } from "../_shared/saldo.ts";
import { Aviso, controleQr, ErroAsaas } from "../_shared/qr.ts";
import { pixConfere } from "../_shared/pix.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { decodeBase64 } from "jsr:@std/encoding@1/base64";

function serviceKey() {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try { const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); return keys.default || Object.values(keys)[0]; } catch { return ""; }
}
const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey() as string, { auth: { persistSession: false } });
const getAtrasoConfig = () => carregarAtraso(admin);
const saldoAbertoMotorista = (d: Extra, cfg?: Extra) => consultarSaldo(admin, d, cfg);
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const LIMITE_GRATIS = 100; // Pix por chave ou QR estático sem tarifa por mês; passou disso, para e avisa o dono
const brl = (v: unknown) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const r2 = (v: number) => Math.round(v * 100) / 100;
const DIAS_ANTES = 1;
async function secret(key: string) {
  const { data } = await admin.from("app_secrets").select("value").eq("key", key).maybeSingle();
  return data?.value ?? null;
}

async function asaas(method: string, path: string, body?: unknown) {
  const key = await secret("asaas_key");
  if (!key) throw new Error("Chave do Asaas não cadastrada (app_secrets.asaas_key).");
  const base = (await secret("asaas_ambiente")) === "sandbox" ? "https://api-sandbox.asaas.com/v3" : "https://api.asaas.com/v3";
  const r = await fetch(base + path, {
    method, headers: { "Content-Type": "application/json", "access_token": key, "User-Agent": "MOTORA" },
    body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(15000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new ErroAsaas(r.status, `Asaas ${r.status}: ${(j?.errors || []).map((e: { description?: string }) => e.description).join("; ") || JSON.stringify(j).slice(0, 200)}`);
  return j;
}

const qrs = controleQr(admin, asaas);
const FALHA = "Não foi possível concluir a operação. Confira o status antes de tentar novamente.";
const semCobranca = (d: Extra) => !!(d.deleted_at || d.pix_extra?.contrato_encerrado || d.pix_extra?.sem_cobranca || d.pix_extra?.muse_demonstracao);

// Toda geração passa por aqui: trava única por motorista, leitura feita depois da trava e, no fim, cancelamento
// dos códigos substituídos. Um pagamento achado no caminho é registrado, nunca descartado.
async function gerarComTrava(id: string, gerar: (d: Extra, versao: string) => Promise<any>, espera = 30000) {
  const token = await qrs.travar(id, espera);
  const recebidos: Extra[] = [];
  let resposta;
  try {
    const versao = await qrs.rpc("motora_qr_versao", { p_driver: id });
    const { data: d, error } = await admin.from("profiles").select("*").eq("id", id).eq("role", "driver").single();
    if (error || !versao) throw new Error("banco: motorista");
    resposta = await gerar({ ...d, _recebidos: recebidos }, versao);
  } finally {
    await qrs.destravar(id, token);
    for (const r of recebidos) await atualizarPixRestante(id, null, r).catch(() => {});
    await limparQrs(id);
  }
  return resposta;
}

// Pagamento feito no código atual e ainda sem registro impede criar outro código do mesmo saldo.
async function conferirAntes(d: Extra) {
  const atual = await qrs.dono(d.pix_extra?.asaas?.qr);
  if (!atual || ["pago", "cancelado"].includes(atual.estado)) return;
  const p = await qrs.pagamentosDe(atual.qr);
  if (p.processando) throw new Aviso("Há um pagamento em processamento. Aguarde a confirmação antes de gerar outro Pix.");
  if (atual.origem === "legado") return;
  let novo = false;
  for (const id of p.recebidos) {
    const r = await registrarPagamento({ id, pixQrCodeId: atual.qr }, true);
    if (r.banco && !r.banco.repetido) { d._recebidos.push(r.banco); novo = true; }
  }
  if (novo) throw new Aviso("Recebemos um pagamento agora. Confira o novo saldo antes de gerar outro Pix.");
}

async function limparQrs(id: string | null = null): Promise<Extra> {
  try {
    const { achados, pendencias } = await qrs.limpar(id);
    for (const a of achados) {
      try {
        const r = await registrarPagamento({ id: a.id, pixQrCodeId: a.qr }, true);
        if (r.banco && !r.banco.repetido) await atualizarPixRestante(r.motorista, null, r.banco);
        await qrs.rpc("motora_qr_concluir", { p_qr: a.qr, p_estado: "pago", p_pagamento: a.id });
      } catch { console.error("asaas.qr.recuperacao_adiada"); }
    }
    // O pagamento achado pode ter quitado tudo: os códigos que sobraram são cancelados já.
    if (achados.length) return { ...await limparQrs(id), achados: achados.length };
    return { achados: achados.length, pendencias };
  } catch (_) { console.error("asaas.qr.limpeza_falha"); return { pendencias: -1 }; }
}

async function avisar(payload: Record<string, unknown>) {
  try {
    await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-push`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-cron-token": (await secret("cron_token")) || "" },
      body: JSON.stringify(payload),
    });
  } catch (_) { /* aviso nunca trava a cobrança */ }
}

// datas no horário de Brasília
const hojeBR = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
function proximoDia(dia: number) {
  const hoje = new Date(hojeBR() + "T12:00:00-03:00");
  const add = (dia - hoje.getUTCDay() + 7) % 7;
  const d = new Date(hoje.getTime() + add * 86400000);
  return { iso: d.toISOString().slice(0, 10), faltam: add };
}

function proximaParcela(desc: string) {
  const m = String(desc || "").match(/(\d+)\s*\/\s*(\d+)/);
  if (!m) return { desc, done: false };
  const k = Number(m[1]) + 1, n = Number(m[2]);
  return { desc: desc.replace(m[0], `${k}/${n}`), done: k > n };
}

type Extra = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

// Caução: todas as parcelas iguais (mínimo R$ 100, regra do app: cauPlano), menos a ÚLTIMA, que leva o que falta para fechar o total.
// Ex.: R$ 775 em 8x = 7x de R$ 100 + 1x de R$ 75. Mesma conta do app (cauParcela em index.html); o verificar.mjs confere.
const cauParcela = (c: Extra, k: number) => {
  const v = Number(c?.valor_parcela || 0), n = Number(c?.parcelas || 0);
  if (k < n || !(Number(c?.total) > 0)) return v;
  const resto = Math.round((Number(c.total) - Number(c.entrada || 0) - v * (n - 1)) * 100) / 100;
  return resto > 0.005 ? resto : v;
};

// Desconto/valor extra com "Cobrar a partir de" (a_partir = AAAA-MM-DD): só entra na cobrança que vence nessa data ou depois.
// Mesma regra do app (ajusteVale em index.html) e da outra função (motora-lembretes).
const ajusteVale = (a: Extra, vencIso?: string) => !a?.a_partir || !vencIso || vencIso >= String(a.a_partir);
const ajustesDoVenc = (ex: Extra, vencIso: string): Extra[] => (Array.isArray(ex.ajustes) ? ex.ajustes : []).filter((a: Extra) => ajusteVale(a, vencIso));
/** Tira da lista só os ajustes usados nesta cobrança; os que ainda não chegaram na data ficam. */
function tirarAjustes(ex: Extra, usados: Extra[]) {
  const ids = new Set(usados.map((a) => a.id));
  const resto = (Array.isArray(ex.ajustes) ? ex.ajustes : []).filter((a: Extra) => !ids.has(a.id));
  if (resto.length) ex.ajustes = resto; else delete ex.ajustes;
}

async function cobrarMotorista(d: Extra) {
  const dia = d.payment_day_of_week ?? 1;
  const venc = proximoDia(dia);
  const ex: Extra = { ...(d.pix_extra || {}) };
  const asx: Extra = ex.asaas || {};
  if (venc.faltam > DIAS_ANTES) return { motorista: d.name, pulou: `faltam ${venc.faltam} dias` };
  if ((d.pix_due_at && new Date(d.pix_due_at).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }) === venc.iso) || asx.vencimento === venc.iso || ex.picpay?.vencimento === venc.iso) return { motorista: d.name, pulou: "cobrança desta semana já criada" };

  // devolução informada: no máximo 2 cobranças depois do aviso; caução e multas não entram (multas saem da caução)
  if (ex.devolucao) {
    const { count } = await admin.from("pix_history").select("id", { count: "exact", head: true }).eq("driver_id", d.id).gte("due_at", ex.devolucao.informada_em);
    if ((count ?? 0) >= 2 || venc.iso > ex.devolucao.ate) return { motorista: d.name, pulou: "devolução: sem mais cobranças no prazo" };
  }
  // ----- valores (mesma regra do Novo Pix) -----
  const { data: v } = d.vehicle_id ? await admin.from("vehicles").select("model, rent_amount").eq("id", d.vehicle_id).maybeSingle() : { data: null };
  const linhas: string[] = [];
  let total = 0;
  if (v?.rent_amount != null) { total += Number(v.rent_amount); linhas.push(`Aluguel do ${v.model}: ${brl(v.rent_amount)}`); }
  const cau = ex.devolucao ? null : ex.caucao;
  let cauCobrada = false;
  if (cau?.forma === "parcelada" && Number(cau.cobradas || 0) < Number(cau.parcelas || 0) && Number(cau.valor_parcela) > 0) {
    const parcela = cauParcela(cau, Number(cau.cobradas || 0) + 1);
    total += parcela; cauCobrada = true;
    linhas.push(`+ Caução ${Number(cau.cobradas || 0) + 1}/${cau.parcelas}: ${brl(parcela)}`);
  }
  const multas = !ex.devolucao && ex.multas?.ativo ? (ex.multas.itens || []).filter((i: Extra) => !i.cobrada && !i.paga) : [];
  for (const i of multas) { total += Number(i.valor || 0); linhas.push(`+ ${i.desc}: ${brl(i.valor)}`); }
  let novoRepetir: Extra | null = null;
  if (ex.repetir && Number(ex.valor) > 0 && !(cau?.forma && /cau[çc][ãa]o/i.test(ex.descricao || ""))) {
    const np = ex.ultimo_enviado ? proximaParcela(ex.descricao) : { desc: ex.descricao, done: false };
    if (!np.done) { total += Number(ex.valor); linhas.push(`+ ${np.desc}: ${brl(ex.valor)}`); novoRepetir = { descricao: np.desc }; }
  }
  const ajustes = ajustesDoVenc(ex, venc.iso);
  for (const a of ajustes) { const desc = a.tipo === "desconto"; total += (desc ? -1 : 1) * Number(a.valor || 0); linhas.push(`${desc ? "−" : "+"} ${a.desc}: ${brl(a.valor)}`); }
  total = Math.round(total * 100) / 100;
  if (!(total > 0)) {
    await avisar({ type: "master_alert", title: `Asaas: ${d.name} sem valor`, body: "Não há valor a cobrar (aluguel vazio ou desconto maior que o total). A cobrança automática não foi criada.", url: "/" });
    return { motorista: d.name, erro: "sem valor de aluguel" };
  }
  linhas.push(`Total: ${brl(total)}`);

  // Dívida anterior em aberto: o código dela continua valendo, não é substituído pelo desta semana.
  const dividaAnterior = (await saldoAbertoMotorista(d)).restanteTotal > 0.005;
  // ----- QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês) -----
  const { qr, qrPath } = await criarQrAsaasEUpload(d, total, `MOTORA ${String(d.name).split(/\s+/)[0]} venc ${venc.iso.split("-").reverse().join("/")}`, "semana");

  // ----- atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho) -----
  tirarAjustes(ex, ajustes);
  delete ex.repetir; delete ex.descricao; delete ex.valor; delete ex.ultimo_enviado;
  delete ex.parcial; delete ex.parcial_pendente; delete ex.atraso_qr; delete ex.multa_apurada_em;
  if (novoRepetir) Object.assign(ex, { repetir: true, descricao: novoRepetir.descricao, valor: d.pix_extra.valor, ultimo_enviado: true });
  if (cauCobrada) ex.caucao = { ...cau, cobradas: Number(cau.cobradas || 0) + 1 };
  if (multas.length) { const ids = new Set(multas.map((i: Extra) => i.id)); ex.multas = { ...ex.multas, itens: ex.multas.itens.map((i: Extra) => ids.has(i.id) ? { ...i, cobrada: hojeBR() } : i) }; }
  // guarda os últimos QR codes: se o motorista pagar um QR antigo (atrasado), o app ainda sabe de quem é
  ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), vencimento: venc.iso, criada_em: new Date().toISOString() };
  const { error } = await admin.from("profiles").update({
    pix_code: qr?.payload || null, pix_qr_path: qrPath, pix_link: null, pix_amount: total,
    pix_description: linhas.join("\n"), pix_extra: ex, pix_next: { due: venc.iso },
  }).eq("id", d.id);
  if (error) { await qrs.rpc("motora_qr_descartar", { p_qr: qr.id }).catch(() => {}); throw new Error("salvar no app: " + error.message); }
  // Se esta marca falhar, a rotina de 5 minutos reconhece o código pelo perfil.
  await qrs.rpc("motora_qr_ativar", { p_driver: d.id, p_qr: qr.id, p_codigo: qr.payload || null, p_manter: dividaAnterior }).catch(() => {});

  const { data: atual } = await admin.from("profiles").select("pix_due_at").eq("id", d.id).maybeSingle();
  const prazo = atual?.pix_due_at ? new Date(atual.pix_due_at).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long", day: "2-digit", month: "2-digit" }) : venc.iso;
  await avisar({ type: "driver_alert", driver_id: d.id, title: "Novo Pix disponível", body: `Valor: ${brl(total)}. Pagamento até ${prazo}, 23:59. O pagamento é conferido sozinho: não precisa enviar comprovante.`, url: "/?aba=pagamento" });
  return { motorista: d.name, qr: qr.id, valor: total, vencimento: venc.iso };
}

async function criarQrAsaasEUpload(d: Extra, valor: number, desc: string, origem: string, expira: string | null = null) {
  let chave = await secret("asaas_chave_pix");
  if (!chave) {
    const ks = await asaas("GET", "/pix/addressKeys?status=ACTIVE&limit=10");
    chave = ks?.data?.[0]?.key;
    if (!chave) throw new Error("Sua conta do Asaas ainda não tem chave Pix. Crie uma chave (aleatória) no app do Asaas.");
    await admin.from("app_secrets").upsert({ key: "asaas_chave_pix", value: chave });
  }
  const qr = await asaas("POST", "/pix/qrCodes/static", {
    addressKey: chave, value: r2(valor), format: "ALL", allowsMultiplePayments: false,
    description: desc.slice(0, 37), ...(expira ? { expirationSeconds: Math.floor((Date.parse(expira) - Date.now()) / 1000) } : {}),
  });
  if (!qr?.id) throw new Error("O Asaas não devolveu o QR code.");
  await qrs.registrar(qr, d.id, r2(valor), origem, expira);

  let qrPath: string | null = null;
  if (qr?.encodedImage) {
    qrPath = `${d.id}/pix-qr-asaas-${Date.now()}.png`;
    const up = await admin.storage.from("docs").upload(qrPath, decodeBase64(qr.encodedImage), { contentType: "image/png", upsert: true });
    if (up.error) qrPath = null;
  }
  return { qr, qrPath };
}

// Falso quando saldo, cobrança ou código mudaram durante a geração. O código novo é descartado e cancelado.
async function salvarQrParcialNoPerfil(dId: string, versao: string, qr: Extra, qrPath: string | null, valor: number, por: Extra, tirar: string[]) {
  const ok = await qrs.rpc("motora_qr_trocar", {
    p_driver: dId, p_versao: versao, p_qr: qr.id, p_codigo: qr?.payload || null, p_path: qrPath, p_valor: r2(valor), p_por: por, p_tirar: tirar,
  });
  if (!ok) await qrs.rpc("motora_qr_descartar", { p_qr: qr.id });
  return ok === true;
}
const MUDOU = "O saldo ou o Pix mudou agora. Atualize a tela e tente de novo.";

const atualizarQrAtrasoMotorista = (id: string, cfg: Extra, forcar = false) => gerarComTrava(id, (d, versao) => qrAtraso(d, versao, cfg, forcar));
async function qrAtraso(d: Extra, versao: string, cfg: Extra, forcar: boolean) {
  if (cfg.ativo === false || d.pix_extra?.sem_cobranca || d.pix_extra?.contrato_encerrado) return null;
  const saldo = await saldoAbertoMotorista(d, { ...cfg, emitirPixAtraso: true });
  if ((!saldo.emitir.length && !(saldo.encargosTotal > 0.005)) || !(saldo.restanteTotal > 0.005)) return null;
  const vivo = await qrs.rpc("motora_qr_vivo", { p_qr: d.pix_extra?.asaas?.qr || "", p_codigo: d.pix_code || null });
  if (!forcar && (saldo.aguardandoConferencia || (d.pix_extra?.parcial && vivo))) return { motorista: d.name, pulou: "aguardando conferência ou parcial ativo" };
  if (!saldo.emitir.length && !forcar && vivo && d.pix_extra?.asaas?.qr && d.pix_extra.asaas.qr === d.pix_extra.asaas.qr_restante
      && Number(d.pix_amount) === saldo.restanteTotal && (d.pix_code || d.pix_qr_path)) return null;
  const hoje = hojeBR();
  const prev = d.pix_extra?.atraso_qr;
  if (!saldo.emitir.length && !forcar && vivo && prev?.data === hoje && Math.abs(Number(prev?.total || 0) - saldo.restanteTotal) <= 0.01) {
    return { motorista: d.name, pulou: "QR de atraso já atualizado hoje" };
  }
  await conferirAntes(d);
  const { qr, qrPath } = await criarQrAsaasEUpload(d, saldo.restanteTotal, `MOTORA ${String(d.name).split(/\s+/)[0]} atraso`, "atraso");
  const atraso_qr = {
    cobrancas: saldo.emitir,
    data: hoje,
    principal: saldo.principalTotal,
    multa: saldo.multaTotal,
    juros: saldo.jurosTotal,
    encargos: saldo.encargosTotal,
    dias: saldo.diasMax,
    total: saldo.restanteTotal,
  };
  if (!(await salvarQrParcialNoPerfil(d.id, versao, qr, qrPath, saldo.restanteTotal, { atraso_qr }, vivo ? [] : ["parcial"]))) return { motorista: d.name, pulou: "saldo mudou" };
  if (!prev || prev.principal !== saldo.principalTotal || forcar) {
    await avisar({
      type: "driver_alert", driver_id: d.id, url: "/?aba=pagamento",
      title: "Pix atualizado com multa e juros",
      body: `Valor atualizado para ${brl(saldo.restanteTotal)} (principal ${brl(saldo.principalTotal)} + multa ${brl(saldo.multaTotal)} + juros ${brl(saldo.jurosTotal)}). Pague pelo QR Code atualizado no app.`,
    });
  }
  return { motorista: d.name, qr_atraso: qr.id, principal: saldo.principalTotal, multa: saldo.multaTotal, juros: saldo.jurosTotal, total: saldo.restanteTotal };
}

async function cobrarTodos() {
  const { data: lista } = await admin.from("profiles").select("*").eq("role", "driver").eq("asaas_auto_charge_enabled", true);
  const ativos = (lista ?? []).filter((d) => !d.pix_extra?.sem_cobranca && !d.pix_extra?.contrato_encerrado);
  if (!ativos.length) return []; // ninguém ligado na ficha: nem fala com o Asaas
  const inicioMes = new Date(hojeBR().slice(0, 8) + "01T00:00:00-03:00").toISOString();
  const { count } = await admin.from("receipts").select("id", { count: "exact", head: true }).contains("ai_result", { origem: "asaas" }).gte("created_at", inicioMes);
  if ((count ?? 0) + ativos.length > LIMITE_GRATIS) {
    await avisar({ type: "master_alert", title: "Asaas: limite grátis do mês", body: `Já são ${count} Pix neste mês. Para não pagar tarifa, as cobranças automáticas pararam até o mês que vem. Use o Novo Pix.`, url: "/" });
    return [{ pulou: "limite de Pix sem tarifa do mês" }];
  }
  const atrasoCfg = await getAtrasoConfig();
  const out: unknown[] = [];
  for (const d of ativos) {
    try {
      const res = await gerarComTrava(d.id, cobrarMotorista);
      out.push(res);
      if (atrasoCfg.ativo !== false) {
        const atr = await atualizarQrAtrasoMotorista(d.id, atrasoCfg, false);
        if (atr) out.push(atr);
      }
    } catch (e) {
      if (e instanceof Aviso) { out.push({ motorista: d.name, pulou: "outra operação em andamento" }); continue; }
      out.push({ motorista: d.name, erro: FALHA });
      await avisar({ type: "master_alert", title: `Asaas: erro na cobrança de ${d.name}`, body: "Confira a cobrança no painel antes de tentar novamente.", url: "/" });
    }
  }
  return out;
}

// ----- pagamento recebido -----
async function quemPagou(p: Record<string, any>) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const campos = "id, name, cpf, vehicle_id, pix_extra, role, pix_description, pix_sent_at, pix_due_at, pix_amount";
  // 1) pelo QR code da semana
  const reg = await qrs.dono(p.pixQrCodeId);
  if (reg?.driver_id) {
    const { data, error } = await admin.from("profiles").select(campos).eq("role", "driver").eq("id", reg.driver_id).maybeSingle();
    if (error) throw new Error("banco: motorista do QR");
    if (data) return data;
  }
  if (p.pixQrCodeId) {
    const { data, error } = await admin.from("profiles").select(campos).eq("role", "driver").contains("pix_extra", { asaas: { qrs: [p.pixQrCodeId] } }).limit(1);
    if (error) throw new Error("banco: QR do motorista");
    if (data?.[0]) return data[0];
  }
  // 2) pagou direto na chave Pix: procura pelo CPF de quem pagou
  if (p.customer) {
    try {
      const c = await asaas("GET", `/customers/${encodeURIComponent(p.customer)}`);
      const cpf = String(c?.cpfCnpj || "").replace(/\D/g, "");
      if (cpf.length === 11) {
        const { data, error } = await admin.from("profiles").select(campos).eq("role", "driver");
        if (error) throw new Error("banco: CPF");
        const achou = (data ?? []).find((x) => String(x.cpf || "").replace(/\D/g, "") === cpf);
        if (achou) return achou;
      }
      return { semDono: true, pagador: c?.name || "" };
    } catch (e) {
      // Falha passageira: o Asaas reenvia o aviso. Só segue sem dono se ele disser que o cliente não existe.
      if (!(e instanceof ErroAsaas) || e.status !== 404) throw e;
    }
  }
  return null;
}

async function pagamentoRecebido(aviso: Extra) {
  const r = await registrarPagamento(aviso);
  if (!r.banco) return r;
  const out = await atualizarPixRestante(r.motorista, null, r.banco);
  await limparQrs(r.motorista);
  return out;
}

// Registra uma única vez. "recuperado": achado ao conferir um código, sem aviso do Asaas.
async function registrarPagamento(aviso: Extra, recuperado = false): Promise<Extra> {
  // não confia só no aviso: pergunta ao próprio Asaas se o Pix existe e caiu mesmo
  if (!/^[\w-]+$/.test(String(aviso.id || ""))) return { ignorado: "código de pagamento inválido" };
  let real: Extra;
  try { real = await asaas("GET", `/payments/${aviso.id}`); }
  catch (e) { if (e instanceof ErroAsaas && e.status === 404) return { ignorado: "pagamento inexistente" }; throw e; }
  if (real.billingType !== "PIX" || !["RECEIVED", "CONFIRMED"].includes(real.status) || !(Number(real.value) > 0)) return { ignorado: "o Asaas não confirma este Pix" };
  const p = { ...aviso, ...real, pixQrCodeId: real.pixQrCodeId || aviso.pixQrCodeId };
  const reg = await qrs.dono(p.pixQrCodeId);
  // Pix de validação: conta separada (esquema motora_teste). Nunca chega a motorista, recibo ou financeiro.
  if (reg?.teste) {
    const teste = await qrs.rpc("motora_teste_registrar", { p_qr: reg.qr, p_transacao: p.id, p_valor: Number(p.value) });
    await qrs.rpc("motora_qr_concluir", { p_qr: reg.qr, p_estado: "pago", p_pagamento: p.id });
    return { teste };
  }
  const quem = await quemPagou(p) as Record<string, any> | null; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!quem || quem.semDono) {
    await avisar({ type: "master_alert", title: `Pix de ${brl(p.value)} recebido no Asaas`, body: `Não consegui saber de qual motorista é${quem?.pagador ? " (pagou: " + quem.pagador + ")" : ""}. Confira no Asaas.`, url: "/" });
    return { ignorado: "pagamento sem motorista identificado" };
  }
  const d = quem;
  // não registra o mesmo pagamento duas vezes
  const quando = p.clientPaymentDate || p.paymentDate || hojeBR();
  const antigo = !!reg && (["cancelar", "cancelado"].includes(reg.estado) || (reg.estado === "pago" && reg.pagamento !== p.id));
  const banco = { transacao: p.id, valor: Number(p.value), quando, qrPago: p.pixQrCodeId, antigo };
  const { data: ja, error: erroJa } = await admin.from("receipts").select("id").contains("ai_result", { id_transacao: p.id }).not("confirmed_at", "is", null).limit(1);
  if (erroJa) throw new Error("banco: recibo");
  if (ja?.length) return { motorista: d.id, banco: { ...banco, repetido: true } };
  if (recuperado) {
    // O dono pode ter confirmado o comprovante deste mesmo Pix à mão. Na dúvida, avisa em vez de abater duas vezes.
    const { data: manuais, error } = await admin.from("receipts").select("id, ai_result").eq("driver_id", d.id)
      .gte("created_at", reg?.criado_em || new Date(0).toISOString()).not("confirmed_at", "is", null).is("rejected_at", null);
    if (error) throw new Error("banco: comprovantes");
    if ((manuais ?? []).some((m: Extra) => m.ai_result?.origem !== "asaas" && Number(m.ai_result?.valor) === Number(p.value))) {
      await avisar({ type: "master_alert", title: `Confira um Pix de ${brl(p.value)}`, body: `O Asaas recebeu um Pix de ${d.name} e já existe um comprovante manual de mesmo valor. Nada foi lançado. Confira se são dois pagamentos.`, url: "/" });
      return { ignorado: "possível comprovante manual do mesmo Pix" };
    }
  }

  // O banco registra os encargos uma única vez, junto com o abatimento dos três canais.
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pagamento confirmado</title></head><body style="font-family:sans-serif">
<h2>MOTORA – Pagamento confirmado pelo Asaas</h2>
<p><b>Motorista:</b> ${String(d.name).replace(/[<>&]/g, "")}<br><b>Valor:</b> ${brl(p.value)}<br><b>Data:</b> ${quando}<br><b>Código da cobrança:</b> ${p.id}</p>
<p>${String(d.pix_description || p.description || "").replace(/[<>&]/g, "").replace(/\n/g, "<br>")}</p></body></html>`;
  const path = `${d.id}/asaas-${p.id}.html`;
  await admin.storage.from("docs").upload(path, new TextEncoder().encode(html), { contentType: "text/html", upsert: true });

  const { data: registrado, error } = await admin.rpc("registrar_pix_asaas", {
    p_driver: d.id, p_arquivo: `Pagamento Asaas ${quando}.html`, p_path: path, p_encargos: [],
    p_result: { origem: "asaas", valor: Number(p.value), situacao: "realizado", id_transacao: p.id, data_hora: quando, pagador_nome: d.name, problemas: [] },
  });
  if (error) throw new Error("registrar pagamento: " + error.message);
  if (reg) await qrs.rpc("motora_qr_concluir", { p_qr: reg.qr, p_estado: "pago", p_pagamento: p.id }).catch(() => {});
  return { motorista: d.id, banco: { ...banco, repetido: !registrado } };
}

// Só lê pagamentos já registrados. Nunca lança o restante no histórico.
async function atualizarPixRestante(id: string, recibo: string | null, banco?: Extra) {
  let nome = id, restante = 0, token = "", novos: Extra[] = [];
  try {
    token = await qrs.travar(id);
    for (let vez = 1; ; vez++) {
      const versao = await qrs.rpc("motora_qr_versao", { p_driver: id });
      const { data: d, error } = await admin.from("profiles").select("*").eq("id", id).eq("role", "driver").single();
      if (error) throw error;
      nome = d.name;
      const saldo = await saldoAbertoMotorista(d);
      restante = saldo.restanteTotal;
      const reaberto = recibo === "reaberto";
      const pago = saldo.pays.find(r => banco ? r.ai_result?.id_transacao === banco.transacao : String(r.id) === recibo);
      const receipt_id = pago?.id;
      if (banco) banco.recibo = receipt_id;
      if (semCobranca(d)) return { ignorado: "contrato inativo" };
      // Aviso repetido do Asaas: só continua se a primeira vez parou no meio (sem recibo ou ainda com o código pago).
      // Vale também para o primeiro aviso: com dois simultâneos, o repetido pode ter terminado antes dele.
      if (banco) {
        const { data: naFila, error: erroFila } = await admin.from("whatsapp_queue").select("id").eq("recibo_id", receipt_id || id).limit(1);
        if (erroFila) throw new Error("banco: fila");
        const recente = !!pago && Date.now() - Date.parse(pago.created_at) < 86400000;
        const refazer = restante > 0.005 && d.pix_extra?.asaas?.qr === banco.qrPago;
        if ((banco.repetido && !recente) || (naFila?.length && !refazer)) return { ignorado: "pagamento já registrado" };
      }
      if (recibo && !reaberto && !pago) return { ignorado: "recibo recusado ou repetido" };
      const dispensa = !recibo && !banco;
      if (dispensa && !saldo.temAbatimentoParcial) return { ignorado: "sem pagamento parcial" };
      const valor = Number(banco?.valor ?? pago?.paid_amount ?? pago?.ai_result?.valor);
      const antigo = banco?.antigo ? " Atenção: foi usado um código já substituído. Confira se houve pagamento em dobro. O valor a mais fica como crédito." : "";
      if (restante <= 0.005) {
        await qrs.rpc("motora_qr_encerrar", { p_driver: id });
        if (banco) {
          await avisar({ type: "master_alert", title: `${nome} pagou ${brl(valor)}`, body: "Pagamento conferido pelo Asaas. O recibo vai para o WhatsApp dele." + antigo, url: "/" });
          await avisar({ type: "driver_alert", driver_id: id, receipt_id, title: "Recibo de pagamento", body: `Recebemos seu pagamento de ${brl(valor)} em ${banco.quando.split("-").reverse().join("/")}. Obrigado!${d.pix_description ? "\nReferente a: " + String(d.pix_description).replace(/\n/g, " · ") : ""}`, url: "/?aba=pagamento" });
        }
        if (!banco && receipt_id) await avisar({ type: "driver_alert", driver_id: id, receipt_id,
          title: "Pagamento confirmado", body: `Recebemos ${brl(valor)}. Seu pagamento está em dia.`, url: "/?aba=pagamento" });
        return { ok: true, restante };
      }

      const asx = d.pix_extra?.asaas || {};
      // QR estático de uso único: mesmo que tenha o valor certo, o QR pago, vencido ou cancelado não serve.
      const ativo = asx.qr && asx.qr !== banco?.qrPago && (d.pix_code || d.pix_qr_path) && r2(Number(d.pix_amount)) === restante
        && await qrs.rpc("motora_qr_vivo", { p_qr: asx.qr, p_codigo: d.pix_code || null });
      let qr: Extra = { id: asx.qr, payload: d.pix_code }, qrPath = d.pix_qr_path;
      if (!ativo) {
        if (asx.qr !== banco?.qrPago) {
          const antes = { ...d, _recebidos: novos };
          try { await conferirAntes(antes); }
          catch (e) {
            if (!(e instanceof Aviso)) throw e;
            // Outro pagamento no meio do caminho refaz o Pix. Este recibo sai mesmo assim (regra do dono).
            if (receipt_id) await avisar({ type: "driver_alert", driver_id: id, receipt_id, title: "Pagamento confirmado", body: `Recebemos ${brl(valor)}. O saldo será atualizado em instantes.`, url: "/?aba=pagamento" });
            return { ignorado: "outro pagamento em andamento" };
          }
        }
        ({ qr, qrPath } = await criarQrAsaasEUpload(d, restante, `MOTORA ${String(nome).split(/\s+/)[0]} restante`, "restante"));
        if (!qr.payload && !qrPath) throw new Error("Pix sem código e sem imagem");
      }
      // Uma dispensa ou outro pagamento pode ter chegado enquanto o Asaas respondia: refaz a conta, até três vezes.
      if (!(await salvarQrParcialNoPerfil(id, versao, qr, qrPath, restante, { asaas: { qr_restante: qr.id } }, ["parcial", "parcial_pendente", "atraso_qr"]))) {
        if (vez < 3) continue;
        throw new Error("saldo mudou durante a geração");
      }
      if (dispensa && ativo) return { ok: true, restante };
      if (reaberto) return { ok: true, restante };
      const body = dispensa ? `Multa e juros dispensados. O Pix de ${brl(restante)} está disponível na aba Pagamento.`
        : `Recebemos seu pagamento parcial${valor > 0 ? " de " + brl(valor) : ""}. Geramos um novo Pix de ${brl(restante)} com o valor restante, já disponível na aba Pagamento.`;
      await avisar({ type: "driver_alert", driver_id: id, receipt_id, title: dispensa ? "Pix atualizado" : "Pagamento parcial confirmado", body, url: "/?aba=pagamento" });
      if (banco) await avisar({ type: "master_alert", title: `${nome} pagou parte (${brl(valor)})`, body: `Falta ${brl(restante)}. Pix disponível no app.${antigo}`, url: "/" });
      return { ok: true, restante, novoQrCriado: !ativo };
    }
  } catch (e) {
    console.error("asaas.pix_restante.falha");
    if (banco?.recibo || (recibo && recibo !== "reaberto")) await avisar({ type:"driver_alert", driver_id:id, receipt_id:banco?.recibo || recibo, title:"Pagamento confirmado", body:"Recebemos o pagamento. Confira o saldo com a locadora.", url:"/?aba=pagamento" });
    await avisar({ type: "master_alert", title: `${nome}: erro ao atualizar Pix`, body: `Confira o saldo e gere manualmente o Pix do restante${restante ? " de " + brl(restante) : ""}. Os pagamentos foram mantidos.`, url: "/" });
    return { ok: false, restante };
  } finally {
    if (token) await qrs.destravar(id, token);
    for (const n of novos) await atualizarPixRestante(id, null, n);
  }
}

async function usuarioAuth(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return null;
  const { data } = await admin.auth.getUser(tok);
  if (!data?.user) return null;
  const { data: p } = await admin.from("profiles").select("*").eq("id", data.user.id).maybeSingle();
  return p || null;
}

async function ehMaster(req: Request) {
  const p = await usuarioAuth(req);
  return p?.role === "master";
}

async function pixParcialMotorista(req: Request, body: Extra) {
  const eu = await usuarioAuth(req);
  if (!eu || eu.role !== "driver") return json({ ok: false, error: "Acesso apenas para o motorista." }, 403);
  return gerarComTrava(eu.id, (d, versao) => gerarParcial(d, versao, body), 20000);
}

async function gerarParcial(d: Extra, versao: string, body: Extra) {
  if (d.deleted_at || d.pix_extra?.muse_demonstracao || d.pix_extra?.sem_cobranca || d.pix_extra?.contrato_encerrado) return json({ ok: false, error: "Contrato encerrado ou sem cobrança ativa." });

  const valor = r2(Number(body.valor));
  if (!Number.isFinite(valor) || valor < 1) return json({ ok: false, error: "Informe um valor válido de pelo menos R$ 1,00." });

  const { restanteTotal, curCharge, jaPagouParte, temAtraso, multaTotal } = await saldoAbertoMotorista(d);
  if (!(restanteTotal > 0.005)) return json({ ok: false, error: "Não há saldo em aberto para pagar." });
  if (valor > restanteTotal + 0.005) return json({ ok: false, error: `O valor não pode ser maior que o saldo em aberto (${brl(restanteTotal)}).` });

  const ex: Extra = { ...(d.pix_extra || {}) };
  const pagandoRestanteTotal = Math.abs(valor - restanteTotal) <= 0.005;
  const vencido = temAtraso || (!!d.pix_due_at && Date.now() > new Date(d.pix_due_at).getTime());
  // Depois do prazo até um novo pedido inferior ao saldo sai na hora.
  const precisaAutorizacao = !pagandoRestanteTotal && jaPagouParte && !vencido;

  if (precisaAutorizacao) {
    ex.parcial_pendente = {
      valor,
      restante: restanteTotal,
      solicitado_em: new Date().toISOString(),
      charge_sent_at: d.pix_sent_at || null,
      motivo: "apos_pagamento",
    };
    const { error } = await admin.from("profiles").update({ pix_extra: ex }).eq("id", d.id);
    if (error) throw new Error(error.message);
    await avisar({
      type: "master_alert",
      title: `Autorizar Pix inferior: ${d.name}`,
      body: `Pediu para pagar ${brl(valor)} (falta ${brl(restanteTotal)}). Confirme no card do motorista para liberar o QR code.`,
      url: "/",
    });
    return json({ ok: true, autorizado: false, pendente: true, valor, restante: restanteTotal });
  }

  // Toque duplo ou segunda aba: o mesmo pedido devolve o mesmo código em vez de criar outro.
  const atual = ex.asaas?.qr;
  if (atual && d.pix_code && r2(Number(d.pix_amount)) === valor
      && (pagandoRestanteTotal ? ex.asaas.qr_restante === atual && !ex.parcial : ex.parcial?.qr === atual && Number(ex.parcial.valor) === valor)
      && await qrs.rpc("motora_qr_vivo", { p_qr: atual, p_codigo: d.pix_code })) {
    await conferirAntes(d);
    return json({ ok: true, autorizado: true, valor, payload: d.pix_code, qr_path: d.pix_qr_path });
  }
  await conferirAntes(d);
  const { qr, qrPath } = await criarQrAsaasEUpload(d, valor, `MOTORA ${String(d.name).split(/\s+/)[0]} ${pagandoRestanteTotal ? "restante" : "parcial"}`, "aplicativo");
  const por: Extra = pagandoRestanteTotal ? { asaas: { qr_restante: qr.id } }
    : { parcial: { valor, total_cobranca: curCharge?.h?.amount ?? restanteTotal, qr: qr.id, criada_em: new Date().toISOString() } };
  if (ex.atraso_qr?.multa > 0 || (pagandoRestanteTotal && multaTotal > 0)) por.multa_apurada_em = d.pix_sent_at;
  if (!(await salvarQrParcialNoPerfil(d.id, versao, qr, qrPath, valor, por, ["parcial", "parcial_pendente", "atraso_qr"]))) return json({ ok: false, error: MUDOU });
  if (!pagandoRestanteTotal) {
    await avisar({
      type: "master_alert",
      title: `${d.name} gerou Pix parcial`,
      body: `Gerou QR Code de ${brl(valor)}. O saldo será atualizado depois da confirmação.`,
      url: "/",
    });
  }
  return json({ ok: true, autorizado: true, valor, payload: qr.payload, qr_path: qrPath });
}

async function autorizarParcial(req: Request, body: Extra) {
  if (!(await ehMaster(req))) return json({ ok: false, error: "Apenas o administrador pode autorizar." }, 403);
  const driverId = String(body.driver_id || "");
  if (!driverId) return json({ ok: false, error: "Motorista não informado." });
  const { data: existe } = await admin.from("profiles").select("id").eq("id", driverId).eq("role", "driver").maybeSingle();
  if (!existe) return json({ ok: false, error: "Motorista não encontrado." });
  return gerarComTrava(driverId, (d, versao) => responderParcial(d, versao, body), 20000);
}

async function responderParcial(d: Extra, versao: string, body: Extra) {
  const ex: Extra = { ...(d.pix_extra || {}) };
  const pend = ex.parcial_pendente;
  if (!pend || !(Number(pend.valor) > 0)) return json({ ok: false, error: "Este motorista não tem pedido de pagamento parcial pendente." });

  if (body.aprovar === false) {
    delete ex.parcial_pendente;
    const { error } = await admin.from("profiles").update({ pix_extra: ex }).eq("id", d.id);
    if (error) throw new Error(error.message);
    await avisar({
      type: "driver_alert", driver_id: d.id,
      title: "Pix parcial não autorizado",
      body: `O pedido para gerar Pix de ${brl(pend.valor)} não foi autorizado. Pague o valor normal no app ou fale com a locadora.`,
      url: "/?aba=pagamento",
    });
    return json({ ok: true, recusado: true });
  }

  const valor = r2(Number(pend.valor));
  const saldo = await saldoAbertoMotorista(d);
  if (d.deleted_at || ex.contrato_encerrado || ex.sem_cobranca || (pend.charge_sent_at || null) !== (d.pix_sent_at || null)
      || valor >= saldo.restanteTotal || Number(pend.restante) !== saldo.restanteTotal || saldo.temAtraso)
    return json({ ok: false, error: "O prazo ou saldo mudou. Peça ao motorista que gere outro Pix." });
  await conferirAntes(d);
  const { qr, qrPath } = await criarQrAsaasEUpload(d, valor, `MOTORA ${String(d.name).split(/\s+/)[0]} aut`, "autorizado");
  const agora = new Date().toISOString();
  if (!(await salvarQrParcialNoPerfil(d.id, versao, qr, qrPath, valor, { parcial: { valor, qr: qr.id, criada_em: agora, autorizado_em: agora } }, ["parcial_pendente", "atraso_qr"])))
    return json({ ok: false, error: MUDOU });
  await avisar({
    type: "driver_alert", driver_id: d.id,
    title: "Pix parcial liberado!",
    body: `Seu pedido foi aprovado. O QR Code de ${brl(valor)} já está disponível na aba Pagamento.`,
    url: "/?aba=pagamento",
  });
  return json({ ok: true, autorizado: true, valor, payload: qr.payload, qr_path: qrPath });
}

// Pedido vindo da função pública motora-link, que não tem acesso à chave do Asaas. A reserva já conferiu
// link, prazo, valor e saldo; motora_link_operar confere tudo de novo ao gravar.
async function pixDoLink(body: Extra) {
  const { hash, centavos, reserva, motorista, vencimento } = body;
  try {
    return await gerarComTrava(String(motorista), async (d) => {
      await conferirAntes(d);
      const expira = new Date(Date.parse(vencimento) - 2000).toISOString();
      if (!(Date.parse(expira) > Date.now() + 5000)) return null;
      const { qr, qrPath } = await criarQrAsaasEUpload(d, centavos / 100, "MOTORA aluguel semanal", "link", expira);
      if (!pixConfere(qr.payload, centavos / 100)) { await qrs.rpc("motora_qr_descartar", { p_qr: qr.id }); throw new Error("Pix inválido"); }
      const r = await qrs.rpc("motora_link_operar", { p_hash: hash, p_centavos: centavos, p_reserva: reserva, p_qr: qr.id, p_codigo: qr.payload, p_path: qrPath });
      if (!r?.codigo) {
        await qrs.rpc("motora_qr_descartar", { p_qr: qr.id });
        await qrs.rpc("motora_link_falhar", { p_hash: hash, p_reserva: reserva });
      }
      return r;
    }, 8000);
  } catch (e) {
    await qrs.rpc("motora_link_falhar", { p_hash: hash, p_reserva: reserva }).catch(() => {});
    return { erro: e instanceof Aviso ? "processando" : "indisponivel" };
  }
}

// Cron de 5 minutos: refaz cancelamentos que falharam e repõe o Pix de quem tem saldo e código que não vale mais.
async function conferirQrs() {
  const limpeza = await limparQrs();
  const cfg = await getAtrasoConfig();
  let renovados = 0;
  for (const id of (await qrs.rpc("motora_qr_vencidos", { p_reservar: true }) ?? []) as string[]) {
    try {
      const r = await atualizarQrAtrasoMotorista(id, cfg, false);
      if (!r?.qr_atraso) await atualizarPixRestante(id, "reaberto");
      renovados++;
    } catch { console.error("asaas.qr.renovacao_falha"); }
  }
  return { ok: true, limpeza, renovados };
}

// Pix real de R$ 1,00 para validação, sem motorista. O recebimento vai só para motora_teste.
async function pixDeTeste() {
  const chave = await secret("asaas_chave_pix");
  const expira = new Date(Date.now() + 7 * 86400000).toISOString();
  const qr = await asaas("POST", "/pix/qrCodes/static", { addressKey: chave, value: 1, format: "ALL", allowsMultiplePayments: false, expirationSeconds: 7 * 86400, description: "MOTORA teste" });
  if (!qr?.id) throw new Error("O Asaas não devolveu o QR code.");
  await qrs.registrar(qr, null, 1, "teste", expira, true);
  return { ok: true, qr: qr.id, copia_e_cola: qr.payload, confere: !!pixConfere(qr.payload, 1), expira };
}

// confere a conta e deixa o aviso de pagamento (webhook) configurado no Asaas. Não cria cobrança nem gasta nada.
async function preparar() {
  const limpa = (s: unknown) => String(s ?? "").replace(/[^a-z0-9]/gi, "").toLowerCase();
  const ks = await asaas("GET", "/pix/addressKeys?status=ACTIVE&limit=10");
  const chaves: string[] = (ks?.data ?? []).map((k: Extra) => limpa(k.key));
  const salva = await secret("asaas_chave_pix");
  const token = await secret("asaas_webhook_token");
  if (!token?.trim()) throw new Error("Falta o token do aviso de pagamento.");
  const url = `${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-asaas`;
  const conta = await asaas("GET", "/myAccount/commercialInfo"); // o Asaas exige um e-mail para avisar falhas na fila: usa o da própria conta
  const corpo = { name: "MOTORA", url, email: conta.email, enabled: true, interrupted: false, apiVersion: 3, authToken: token, sendType: "SEQUENTIALLY", events: ["PAYMENT_RECEIVED"] };
  const hs = await asaas("GET", "/webhooks?limit=100");
  const meu = (hs?.data ?? []).find((h: Extra) => h.url === url);
  if (meu) await asaas("PUT", `/webhooks/${meu.id}`, corpo); else await asaas("POST", "/webhooks", corpo);
  const chave = salva ? chaves.includes(limpa(salva)) : chaves.length > 0;
  const ambiente = (await secret("asaas_ambiente")) === "sandbox" ? "conta de testes" : "conta de verdade";
  const mensagem = chave ? `Asaas pronto (${ambiente}): conexão, aviso de pagamento e chave Pix certos.`
    : salva ? `Conectado (${ambiente}) e aviso de pagamento pronto, mas essa chave Pix não está cadastrada na sua conta do Asaas.`
    : `Conectado (${ambiente}) e aviso de pagamento pronto. Falta só a chave Pix.`;
  return { ok: true, chave_pix_ok: chave, webhook_ok: true, ambiente, mensagem };
}

async function processar(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Dados inválidos" }, 400);
    // 1) o Asaas avisando que o pagamento caiu
    const wTok = req.headers.get("asaas-access-token");
    if (wTok !== null) {
      if (!wTok.trim() || wTok !== (await secret("asaas_webhook_token"))) return json({ error: "proibido" }, 403);
      if (["PAYMENT_RECEIVED", "PAYMENT_CONFIRMED"].includes(body.event) && body.payment) {
        await pagamentoRecebido(body.payment);
      }
      return json({ received: true }); // o Asaas só precisa do "200"
    }
    // 2) ações do app (motorista ou administrador) e do banco (cron)
    if (body.acao === "pix_parcial") {
      try { return await pixParcialMotorista(req, body); } catch (e) { return json({ ok: false, error: e instanceof Aviso ? e.message : FALHA }); }
    }
    if (body.acao === "autorizar_parcial") {
      try { return await autorizarParcial(req, body); } catch (e) { return json({ ok: false, error: e instanceof Aviso ? e.message : FALHA }); }
    }
    const cronTok = req.headers.get("x-cron-token");
    const doBanco = !!cronTok && cronTok === (await secret("cron_token"));
    if (body.acao === "pix_restante" && doBanco) {
      const out = await atualizarPixRestante(body.driver_id, body.recibo);
      await limparQrs(body.driver_id);
      return json(out);
    }
    if (body.acao === "pix_link" && doBanco) return json({ resultado: await pixDoLink(body) });
    if (body.acao === "conferir_qrs" && doBanco) return json(await conferirQrs());
    if (body.acao === "teste_pix" && doBanco) return json(await pixDeTeste());
    if (body.acao === "preparar" && (doBanco || await ehMaster(req))) {
      try { return json(await preparar()); } catch (e) { return json({ ok: false, error: e instanceof Aviso ? e.message : FALHA }); }
    }
    if (body.acao === "regenerar_saldo" && body.driver_id && await ehMaster(req)) {
      const out = await atualizarPixRestante(body.driver_id, "reaberto");
      await limparQrs(body.driver_id);
      return json(out);
    }
    if (body.acao === "atualizar_atraso" && (doBanco || await ehMaster(req))) {
      try {
        const cfg = await getAtrasoConfig();
        const q = admin.from("profiles").select("*").eq("role", "driver");
        const { data: list } = body.driver_id ? await q.eq("id", String(body.driver_id)) : await q.eq("asaas_auto_charge_enabled", true);
        const out = [];
        for (const drv of (list ?? []).filter((x: Extra) => !semCobranca(x))) { const r = await atualizarQrAtrasoMotorista(drv.id, cfg, !body.automatico); if (r) out.push(r); }
        return json({ ok: true, out });
      } catch (e) { return json({ ok: false, error: e instanceof Aviso ? e.message : FALHA }); }
    }
    if (!doBanco) return json({ error: "proibido" }, 403);
    if (body.acao === "cobrar") { const out = await cobrarTodos(); return json({ ok: true, out }); }
    return json({ error: "ação desconhecida" }, 400);
  } catch (e) {
    console.error("asaas.operacao.falha");
    return json({ ok: false, error: "Serviço temporariamente indisponível." }, 500);
  }
}

// Origem padrão verificada do MOTORA e overrides HTTPS exatos; servidor-a-servidor continua autenticado.
const proteger = protegerOrigem(origensMotora(Deno.env.get("ASAAS_ORIGENS") || ""), req => processar(req));
Deno.serve(async (req: Request) => {
  const resposta = await proteger(req);
  if ([401, 403, 429].includes(resposta.status)) console.warn("asaas.acesso", resposta.status);
  return resposta;
});
