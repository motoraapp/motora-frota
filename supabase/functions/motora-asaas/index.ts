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
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { decodeBase64 } from "jsr:@std/encoding@1/base64";

function serviceKey() {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try { const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); return keys.default || Object.values(keys)[0]; } catch { return ""; }
}
const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey() as string, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const LIMITE_GRATIS = 100; // Pix por chave ou QR estático sem tarifa por mês; passou disso, para e avisa o dono
const brl = (v: unknown) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const r2 = (v: number) => Math.round(v * 100) / 100;
const DIAS_ANTES = 1;
const DEFAULT_ATRASO: Record<string, unknown> = { ativo: true, multa_pct: 10, juros_mes_pct: 2, vigencia_desde: "2026-11-12" };

async function secret(key: string) {
  const { data, error } = await admin.from("app_secrets").select("value").eq("key", key).maybeSingle();
  if (error) throw new Error("Falha ao consultar configuração: " + key);
  return data?.value ?? null;
}

async function asaas(method: string, path: string, body?: unknown) {
  const key = await secret("asaas_key");
  if (!key) throw new Error("Chave do Asaas não cadastrada (app_secrets.asaas_key).");
  const base = (await secret("asaas_ambiente")) === "sandbox" ? "https://api-sandbox.asaas.com/v3" : "https://api.asaas.com/v3";
  const r = await fetch(base + path, {
    method, headers: { "Content-Type": "application/json", "access_token": key, "User-Agent": "MOTORA" },
    body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(20000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Asaas ${r.status}: ${(j?.errors || []).map((e: { description?: string }) => e.description).join("; ") || JSON.stringify(j).slice(0, 200)}`);
  return j;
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

// Regra de multa e juros no atraso alinhada ao Asaas (mês comercial de 30 dias pro rata die + prorrogação de fim de semana para próximo dia útil;
// se passar do dia útil, conta desde o vencimento original). Padrão: 10% multa + 2% ao mês.
async function getAtrasoConfig(): Promise<Extra> {
  const { data, error } = await admin.from("app_settings").select("value").eq("key", "atraso_config").maybeSingle();
  if (error) throw new Error("Falha ao consultar configuração de atraso");
  return { ...DEFAULT_ATRASO, ...(data?.value || {}) };
}
function atrasoDataBR(v: unknown): string {
  if (!v) return "";
  const t = typeof v === "number" ? v : Date.parse(String(v));
  return Number.isNaN(t) ? "" : new Date(t - 3 * 3600000).toISOString().slice(0, 10);
}
function atrasoPrazoUtil(dueDateStr: string): string {
  const d = new Date(dueDateStr + "T12:00:00Z");
  const dow = d.getUTCDay();
  if (dow === 6) d.setUTCDate(d.getUTCDate() + 2);
  else if (dow === 0) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
function calcEncargosAtraso(principal: number, dueAtIso: unknown, nowMs?: number, cfg?: Extra) {
  const base = r2(Number(principal || 0));
  if (!(base > 0.005) || !dueAtIso || (cfg && cfg.ativo === false)) return { dias: 0, multa: 0, juros: 0, encargos: 0, total: base };
  const dueDate = atrasoDataBR(dueAtIso);
  if (!dueDate || (cfg && cfg.vigencia_desde && dueDate < String(cfg.vigencia_desde))) return { dias: 0, multa: 0, juros: 0, encargos: 0, total: base };
  const ref = nowMs != null ? Number(nowMs) : Date.now();
  const prazoUtil = atrasoPrazoUtil(dueDate);
  const limiteMs = Math.max(Date.parse(String(dueAtIso)), Date.parse(prazoUtil + "T23:59:59.999-03:00"));
  if (!(ref > limiteMs)) return { dias: 0, multa: 0, juros: 0, encargos: 0, total: base };
  const refDate = atrasoDataBR(ref);
  const dias = Math.max(1, Math.round((Date.parse(refDate + "T12:00:00Z") - Date.parse(dueDate + "T12:00:00Z")) / 86400000));
  const multaPct = Number(cfg && cfg.multa_pct != null ? cfg.multa_pct : 10);
  const jurosMesPct = Number(cfg && cfg.juros_mes_pct != null ? cfg.juros_mes_pct : 2);
  const multa = (cfg && cfg.sem_multa) ? 0 : r2(base * (multaPct / 100));
  const juros = r2(base * ((jurosMesPct / 100) / 30) * dias);
  const encargos = r2(multa + juros);
  return { dias, multa, juros, encargos, total: r2(base + encargos) };
}
const ehLinhaEncargo = (desc: unknown) => /^Multa\b/i.test(String(desc || "").trim()) || /\[atraso:/i.test(String(desc || ""));

async function cobrarMotorista(d: Record<string, any>) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const dia = d.payment_day_of_week ?? 1;
  const venc = proximoDia(dia);
  const ex: Extra = { ...(d.pix_extra || {}) };
  const asx: Extra = ex.asaas || {};
  if (venc.faltam > DIAS_ANTES) return { motorista: d.name, pulou: `faltam ${venc.faltam} dias` };
  if (asx.vencimento === venc.iso || ex.picpay?.vencimento === venc.iso) return { motorista: d.name, pulou: "cobrança desta semana já criada" };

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

  // ----- QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês) -----
  const { qr, qrPath } = await criarQrAsaasEUpload(d, total, `MOTORA ${String(d.name).split(/\s+/)[0]} venc ${venc.iso.split("-").reverse().join("/")}`);

  // ----- atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho) -----
  tirarAjustes(ex, ajustes);
  delete ex.repetir; delete ex.descricao; delete ex.valor; delete ex.ultimo_enviado;
  delete ex.parcial; delete ex.parcial_pendente; delete ex.atraso_qr;
  if (novoRepetir) Object.assign(ex, { repetir: true, descricao: novoRepetir.descricao, valor: d.pix_extra.valor, ultimo_enviado: true });
  if (cauCobrada) ex.caucao = { ...cau, cobradas: Number(cau.cobradas || 0) + 1 };
  if (multas.length) { const ids = new Set(multas.map((i: Extra) => i.id)); ex.multas = { ...ex.multas, itens: ex.multas.itens.map((i: Extra) => ids.has(i.id) ? { ...i, cobrada: hojeBR() } : i) }; }
  // guarda os últimos QR codes: se o motorista pagar um QR antigo (atrasado), o app ainda sabe de quem é
  ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), vencimento: venc.iso, criada_em: new Date().toISOString() };
  const { error } = await admin.from("profiles").update({
    pix_code: qr?.payload || null, pix_qr_path: qrPath, pix_link: null, pix_amount: total,
    pix_description: linhas.join("\n"), pix_extra: ex, pix_next: { due: venc.iso },
  }).eq("id", d.id);
  if (error) throw new Error("salvar no app: " + error.message);

  const { data: atual } = await admin.from("profiles").select("pix_due_at").eq("id", d.id).maybeSingle();
  const prazo = atual?.pix_due_at ? new Date(atual.pix_due_at).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long", day: "2-digit", month: "2-digit" }) : venc.iso;
  await avisar({ type: "driver_alert", driver_id: d.id, title: "Novo Pix disponível", body: `Valor: ${brl(total)}. Pagamento até ${prazo}, 23:59. O pagamento é conferido sozinho: não precisa enviar comprovante.`, url: "/?aba=pagamento" });
  return { motorista: d.name, qr: qr.id, valor: total, vencimento: venc.iso };
}

async function criarQrAsaasEUpload(d: Extra, valor: number, desc: string) {
  let chave = await secret("asaas_chave_pix");
  if (!chave) {
    const ks = await asaas("GET", "/pix/addressKeys?status=ACTIVE&limit=10");
    chave = ks?.data?.[0]?.key;
    if (!chave) throw new Error("Sua conta do Asaas ainda não tem chave Pix. Crie uma chave (aleatória) no app do Asaas.");
    await admin.from("app_secrets").upsert({ key: "asaas_chave_pix", value: chave });
  }
  const qr = await asaas("POST", "/pix/qrCodes/static", {
    addressKey: chave, value: r2(valor), format: "ALL", allowsMultiplePayments: false,
    description: desc.slice(0, 37),
  });
  if (!qr?.id) throw new Error("O Asaas não devolveu o QR code.");

  let qrPath: string | null = null;
  if (qr?.encodedImage) {
    qrPath = `${d.id}/pix-qr-asaas-${Date.now()}.png`;
    const up = await admin.storage.from("docs").upload(qrPath, decodeBase64(qr.encodedImage), { contentType: "image/png", upsert: true });
    if (up.error) qrPath = null;
  }
  return { qr, qrPath };
}

async function saldoAbertoMotorista(d: Extra, cfg?: Extra) {
  const atrasoCfg = cfg || await getAtrasoConfig();
  const [{ data: cobs, error: cobError }, { data: recs, error: recError }] = await Promise.all([
    admin.from("pix_history").select("id, amount, sent_at, due_at, description").eq("driver_id", d.id).order("sent_at"),
    admin.from("receipts").select("id, created_at, confirmed_at, rejected_at, ai_status, ai_result").eq("driver_id", d.id).order("created_at"),
  ]);
  if (cobError || recError) throw new Error("Falha ao consultar histórico financeiro");
  const vistos = new Set<string>();
  const pays: Extra[] = [];
  for (const r of recs ?? []) {
    if (r.rejected_at || (!r.confirmed_at && r.ai_status !== "ok")) continue;
    const tid = r.ai_result?.id_transacao;
    if (tid) { if (vistos.has(tid)) continue; vistos.add(tid); }
    pays.push(r);
  }
  const multaJaLancada = new Set<string>();
  for (const h of cobs ?? []) {
    const m = String(h.description || "").match(/\[atraso:([^\]]+)\]/i);
    if (m) multaJaLancada.add(m[1]);
  }
  const charges = (cobs ?? [])
    .filter((h) => h.amount != null)
    .map((h) => ({ h, remaining: Number(h.amount), paid: 0 }));
  for (const r of pays) {
    const lido = Number(r.ai_result?.valor);
    let left = lido > 0 ? lido : (charges.find((c) => c.remaining > 0.005)?.remaining ?? 0);
    for (const c of charges) {
      if (left <= 0.005) break;
      const take = Math.min(left, c.remaining);
      c.remaining = r2(c.remaining - take);
      c.paid = r2(c.paid + take);
      left = r2(left - take);
    }
  }
  const curCharge = d.pix_sent_at
    ? charges.find((c) => c.h.sent_at && Math.abs(new Date(c.h.sent_at).getTime() - new Date(d.pix_sent_at).getTime()) < 2000) || null
    : null;
  const principalTotal = r2(charges.reduce((t, c) => t + (c.remaining > 0.005 ? c.remaining : 0), 0));
  let multaTotal = 0, jurosTotal = 0, diasMax = 0;
  const atrasoCharges: Extra[] = [];
  const agora = Date.now();
  for (const c of charges) {
    if (!(c.remaining > 0.005) || !c.h.due_at || ehLinhaEncargo(c.h.description)) continue;
    const enc = calcEncargosAtraso(c.remaining, c.h.due_at, agora, { ...atrasoCfg, sem_multa: multaJaLancada.has(String(c.h.id)) });
    if (enc.encargos > 0.005) {
      multaTotal = r2(multaTotal + enc.multa);
      jurosTotal = r2(jurosTotal + enc.juros);
      if (enc.dias > diasMax) diasMax = enc.dias;
      atrasoCharges.push({ id: c.h.id, sent_at: c.h.sent_at, due_at: c.h.due_at, principal: c.remaining, ...enc });
    }
  }
  const encargosTotal = r2(multaTotal + jurosTotal);
  const restanteTotal = r2(principalTotal + encargosTotal);
  const temReciboAtual = d.pix_sent_at
    ? (recs ?? []).some((r) => !r.rejected_at && new Date(r.created_at).getTime() >= new Date(d.pix_sent_at).getTime())
    : false;
  const jaPagouParte = temReciboAtual || (!!curCharge && curCharge.paid > 0.005);
  const temAtraso = charges.some((c) => c.remaining > 0.005 && c.h.due_at && agora > new Date(c.h.due_at).getTime());
  return { restanteTotal, principalTotal, multaTotal, jurosTotal, encargosTotal, diasMax, atrasoCharges, curCharge, jaPagouParte, temAtraso, temReciboAtual, atrasoCfg };
}

async function salvarQrParcialNoPerfil(dId: string, qr: Extra, qrPath: string | null, valor: number, ex: Extra) {
  const { error } = await admin.rpc("asaas_set_partial_qr", {
    p_driver: dId,
    p_code: qr?.payload || null,
    p_qr_path: qrPath,
    p_amount: r2(valor),
    p_extra: ex,
  });
  if (error) throw new Error("salvar Pix parcial: " + error.message);
}

async function atualizarQrAtrasoMotorista(d: Extra, cfg: Extra, forcar = false) {
  if (cfg.ativo === false || d.pix_extra?.sem_cobranca || d.pix_extra?.contrato_encerrado) return null;
  const saldo = await saldoAbertoMotorista(d, cfg);
  if (!(saldo.encargosTotal > 0.005) || !(saldo.restanteTotal > 0.005)) return null;
  if (!forcar && (saldo.temReciboAtual || d.pix_extra?.parcial)) return { motorista: d.name, pulou: "aguardando conferência ou parcial ativo" };
  const hoje = hojeBR();
  const prev = d.pix_extra?.atraso_qr;
  if (!forcar && prev?.data === hoje && Math.abs(Number(prev?.total || 0) - saldo.restanteTotal) <= 0.01) {
    return { motorista: d.name, pulou: "QR de atraso já atualizado hoje" };
  }
  const { qr, qrPath } = await criarQrAsaasEUpload(d, saldo.restanteTotal, `MOTORA ${String(d.name).split(/\s+/)[0]} atraso`);
  const ex: Extra = { ...(d.pix_extra || {}) };
  const asx: Extra = ex.asaas || {};
  ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), criada_em: new Date().toISOString() };
  ex.atraso_qr = {
    data: hoje,
    principal: saldo.principalTotal,
    multa: saldo.multaTotal,
    juros: saldo.jurosTotal,
    encargos: saldo.encargosTotal,
    dias: saldo.diasMax,
    total: saldo.restanteTotal,
  };
  await salvarQrParcialNoPerfil(d.id, qr, qrPath, saldo.restanteTotal, ex);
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
      const res = await cobrarMotorista(d);
      out.push(res);
      if (atrasoCfg.ativo !== false) {
        const atual = await admin.from("profiles").select("*").eq("id", d.id).maybeSingle();
        if (atual.data) {
          const atr = await atualizarQrAtrasoMotorista(atual.data, atrasoCfg, false);
          if (atr) out.push(atr);
        }
      }
    } catch (e) {
      out.push({ motorista: d.name, erro: String((e as Error).message || e) });
      await avisar({ type: "master_alert", title: `Asaas: erro na cobrança de ${d.name}`, body: String((e as Error).message || e).slice(0, 180), url: "/" });
    }
  }
  return out;
}

// ----- pagamento recebido -----
async function quemPagou(p: Record<string, any>) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const campos = "id, name, cpf, vehicle_id, pix_extra, role, pix_description, pix_sent_at, pix_due_at, pix_amount";
  // 1) pelo QR code da semana
  if (p.pixQrCodeId) {
    const { data } = await admin.from("profiles").select(campos).eq("role", "driver").contains("pix_extra", { asaas: { qrs: [p.pixQrCodeId] } }).limit(1);
    if (data?.[0]) return data[0];
  }
  // 2) pagou direto na chave Pix: procura pelo CPF de quem pagou
  if (p.customer) {
    try {
      const c = await asaas("GET", `/customers/${p.customer}`);
      const cpf = String(c?.cpfCnpj || "").replace(/\D/g, "");
      if (cpf.length === 11) {
        const { data } = await admin.from("profiles").select(campos).eq("role", "driver");
        const achou = (data ?? []).find((x) => String(x.cpf || "").replace(/\D/g, "") === cpf);
        if (achou) return achou;
      }
      return { semDono: true, pagador: c?.name || "" };
    } catch (_) { /* segue */ }
  }
  return null;
}

async function pagamentoRecebido(aviso: Record<string, any>) { // eslint-disable-line @typescript-eslint/no-explicit-any
  // não confia só no aviso: pergunta ao próprio Asaas se o Pix existe e caiu mesmo
  if (!/^[\w-]+$/.test(String(aviso.id || ""))) return { ignorado: "código de pagamento inválido" };
  const real = await asaas("GET", `/payments/${aviso.id}`);
  if (real.billingType !== "PIX" || !["RECEIVED", "CONFIRMED"].includes(real.status) || !(Number(real.value) > 0)) return { ignorado: "o Asaas não confirma este Pix" };
  const p = { ...aviso, ...real, pixQrCodeId: real.pixQrCodeId || aviso.pixQrCodeId };
  const quem = await quemPagou(p) as Record<string, any> | null; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!quem || quem.semDono) {
    await avisar({ type: "master_alert", title: `Pix de ${brl(p.value)} recebido no Asaas`, body: `Não consegui saber de qual motorista é${quem?.pagador ? " (pagou: " + quem.pagador + ")" : ""}. Confira no Asaas.`, url: "/" });
    return { ignorado: "pagamento sem motorista identificado" };
  }
  const d = quem;
  // não registra o mesmo pagamento duas vezes
  const { data: ja, error: jaError } = await admin.from("receipts").select("id").eq("driver_id", d.id).contains("ai_result", { id_transacao: p.id }).maybeSingle();
  if (jaError) throw new Error("Falha ao verificar duplicidade do pagamento");
  if (ja) return { ignorado: "pagamento já registrado" };

  const quando = p.clientPaymentDate || p.paymentDate || hojeBR();
  // Se havia multa/juros em aberto antes deste pagamento, registra a cobrança dos encargos no histórico antes do recibo
  // para que o abatimento automático não transforme multa/juros pagos em crédito da próxima semana.
  const saldoAntes = await saldoAbertoMotorista(d);
  if (saldoAntes.encargosTotal > 0.005) {
    const mPct = Number(saldoAntes.atrasoCfg?.multa_pct ?? 10);
    const jPct = Number(saldoAntes.atrasoCfg?.juros_mes_pct ?? 2);
    for (const oc of saldoAntes.atrasoCharges) {
      const sentTs = new Date(oc.sent_at).getTime();
      const feeSentAt = new Date(Math.min(Date.now() - 3000, sentTs + 5000)).toISOString();
      const partes: string[] = [];
      if (oc.multa > 0.005) partes.push(`Multa (${mPct}%): ${brl(oc.multa)}`);
      if (oc.juros > 0.005) partes.push(`Juros (${jPct}% a.m. · ${oc.dias} dia${oc.dias > 1 ? "s" : ""}): ${brl(oc.juros)}`);
      const { error: feeError } = await admin.from("pix_history").insert({
        driver_id: d.id,
        vehicle_id: d.vehicle_id || null,
        sent_at: feeSentAt,
        due_at: oc.due_at,
        amount: oc.encargos,
        description: `${partes.join(" + ")} [atraso:${oc.id}]`,
      });
      if (feeError) throw new Error("Falha ao registrar encargos: " + feeError.message);
    }
  }

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pagamento confirmado</title></head><body style="font-family:sans-serif">
<h2>MOTORA – Pagamento confirmado pelo Asaas</h2>
<p><b>Motorista:</b> ${String(d.name).replace(/[<>&]/g, "")}<br><b>Valor:</b> ${brl(p.value)}<br><b>Data:</b> ${quando}<br><b>Código da cobrança:</b> ${p.id}</p>
<p>${String(d.pix_description || p.description || "").replace(/[<>&]/g, "").replace(/\n/g, "<br>")}</p></body></html>`;
  const path = `${d.id}/asaas-${p.id}.html`;
  const { error: uploadError } = await admin.storage.from("docs").upload(path, new TextEncoder().encode(html), { contentType: "text/html", upsert: true });
  if (uploadError) throw new Error("Falha ao salvar recibo Asaas: " + uploadError.message);

  // já entra como conferido (origem "asaas"): o banco não manda a IA conferir este arquivo
  const agora = new Date().toISOString();
  const { data: rec, error } = await admin.from("receipts").insert({
    driver_id: d.id, file_name: `Pagamento Asaas ${quando}.html`, file_path: path,
    ai_status: "ok", ai_checked_at: agora, confirmed_at: agora,
    ai_result: { origem: "asaas", valor: Number(p.value), situacao: "realizado", id_transacao: p.id, data_hora: quando, pagador_nome: d.name, problemas: [] },
  }).select("id").single();
  if (error) throw new Error("registrar pagamento: " + error.message);
  // abate a cobrança e volta para "Em dia" (mesma regra dos comprovantes)
  const { error: confirmError } = await admin.from("receipts").update({ confirmed_at: agora }).eq("id", rec.id); // dispara o gatilho de abatimento
  if (confirmError) throw new Error("Falha ao confirmar abatimento: " + confirmError.message);

  // Verifica se restou saldo devedor; se restou, gera automaticamente um novo Pix no Asaas para o restante
  const { restanteTotal } = await saldoAbertoMotorista(d);
  const ex: Extra = { ...(d.pix_extra || {}) };
  delete ex.parcial;
  delete ex.parcial_pendente;
  delete ex.atraso_qr;

  if (restanteTotal > 0.005) {
    let novoQrCriado = false;
    try {
      const { qr, qrPath } = await criarQrAsaasEUpload(d, restanteTotal, `MOTORA ${String(d.name).split(/\s+/)[0]} restante`);
      const asx: Extra = ex.asaas || {};
      ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), criada_em: new Date().toISOString() };
      await salvarQrParcialNoPerfil(d.id, qr, qrPath, restanteTotal, ex);
      novoQrCriado = true;
    } catch (e) {
      await admin.from("profiles").update({ pix_extra: ex }).eq("id", d.id);
      await avisar({ type: "master_alert", title: `${d.name}: erro ao gerar Pix do restante`, body: `Pagou ${brl(p.value)}, mas faltou gerar o Pix de ${brl(restanteTotal)}: ${String((e as Error).message || e).slice(0, 140)}`, url: "/" });
    }
    await avisar({ type: "master_alert", title: `${d.name} pagou parte (${brl(p.value)})`, body: `Falta ${brl(restanteTotal)}. ${novoQrCriado ? "Novo Pix do valor restante gerado pelo Asaas." : "Confira no app."}`, url: "/" });
    await avisar({ type: "driver_alert", driver_id: d.id, title: "Pagamento parcial confirmado", body: `Recebemos ${brl(p.value)}. Falta ${brl(restanteTotal)}.${novoQrCriado ? " Já geramos um novo Pix com o valor restante no app." : ""}`, url: "/?aba=pagamento" });
    return { ok: true, motorista: d.name, valor: p.value, restante: restanteTotal, novoQrCriado };
  }

  if (d.pix_extra?.parcial || d.pix_extra?.parcial_pendente || d.pix_extra?.atraso_qr) {
    await admin.from("profiles").update({ pix_extra: ex }).eq("id", d.id);
  }
  await avisar({ type: "master_alert", title: `${d.name} pagou ${brl(p.value)}`, body: "Pagamento conferido pelo Asaas. O recibo vai para o WhatsApp dele.", url: "/" });
  await avisar({ type: "driver_alert", driver_id: d.id, title: "Recibo de pagamento", body: `Recebemos seu pagamento de ${brl(p.value)} em ${quando.split("-").reverse().join("/")}. Obrigado!${d.pix_description ? "\nReferente a: " + String(d.pix_description).replace(/\n/g, " · ") : ""}`, url: "/?aba=pagamento" });
  return { ok: true, motorista: d.name, valor: p.value };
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
  const d = await usuarioAuth(req);
  if (!d || d.role !== "driver") return json({ ok: false, error: "Acesso apenas para o motorista." }, 403);
  if (d.pix_extra?.sem_cobranca || d.pix_extra?.contrato_encerrado) return json({ ok: false, error: "Contrato encerrado ou sem cobrança ativa." });

  const valor = r2(Number(body.valor));
  if (!Number.isFinite(valor) || valor < 1) return json({ ok: false, error: "Informe um valor válido de pelo menos R$ 1,00." });

  const { restanteTotal, curCharge, jaPagouParte, temAtraso } = await saldoAbertoMotorista(d);
  if (!(restanteTotal > 0.005)) return json({ ok: false, error: "Não há saldo em aberto para pagar." });
  if (valor > restanteTotal + 0.005) return json({ ok: false, error: `O valor não pode ser maior que o saldo em aberto (${brl(restanteTotal)}).` });

  const ex: Extra = { ...(d.pix_extra || {}) };
  const pagandoRestanteTotal = Math.abs(valor - restanteTotal) <= 0.005;
  const vencido = temAtraso || (!!d.pix_due_at && Date.now() > new Date(d.pix_due_at).getTime());
  // Regra: antes do pagamento (sem pagamento feito na semana e dentro do vencimento), ou se pediu para voltar ao total restante, gera o Pix na hora.
  // Após já ter pagamento ou após o vencimento, se pedir valor menor que o pagamento/restante da semana, exige autorização do master.
  const precisaAutorizacao = !pagandoRestanteTotal && (jaPagouParte || vencido);

  if (precisaAutorizacao) {
    ex.parcial_pendente = {
      valor,
      restante: restanteTotal,
      solicitado_em: new Date().toISOString(),
      charge_sent_at: d.pix_sent_at || null,
      motivo: jaPagouParte ? "apos_pagamento" : "apos_vencimento",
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

  const { qr, qrPath } = await criarQrAsaasEUpload(d, valor, `MOTORA ${String(d.name).split(/\s+/)[0]} ${pagandoRestanteTotal ? "restante" : "parcial"}`);
  const asx: Extra = ex.asaas || {};
  ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), criada_em: new Date().toISOString() };
  delete ex.parcial_pendente;
  if (pagandoRestanteTotal) {
    delete ex.parcial;
  } else {
    ex.parcial = { valor, total_cobranca: curCharge?.h?.amount ?? restanteTotal, qr: qr.id, criada_em: new Date().toISOString() };
  }
  await salvarQrParcialNoPerfil(d.id, qr, qrPath, valor, ex);
  if (!pagandoRestanteTotal) {
    await avisar({
      type: "master_alert",
      title: `${d.name} gerou Pix parcial`,
      body: `Gerou QR Code de ${brl(valor)} (restará ${brl(r2(restanteTotal - valor))}).`,
      url: "/",
    });
  }
  return json({ ok: true, autorizado: true, valor, payload: qr.payload, qr_path: qrPath });
}

async function autorizarParcial(req: Request, body: Extra) {
  if (!(await ehMaster(req))) return json({ ok: false, error: "Apenas o administrador pode autorizar." }, 403);
  const driverId = String(body.driver_id || "");
  if (!driverId) return json({ ok: false, error: "Motorista não informado." });
  const { data: d } = await admin.from("profiles").select("*").eq("id", driverId).eq("role", "driver").maybeSingle();
  if (!d) return json({ ok: false, error: "Motorista não encontrado." });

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
  const saldoAtual = await saldoAbertoMotorista(d);
  if (!Number.isFinite(valor) || valor < 1 || valor > saldoAtual.restanteTotal + 0.005 || d.pix_extra?.sem_cobranca || d.pix_extra?.contrato_encerrado || (pend.charge_sent_at ?? null) !== (d.pix_sent_at ?? null)) {
    return json({ ok: false, error: "Pedido parcial desatualizado. Solicite novamente." }, 409);
  }
  const { qr, qrPath } = await criarQrAsaasEUpload(d, valor, `MOTORA ${String(d.name).split(/\s+/)[0]} aut`);
  const asx: Extra = ex.asaas || {};
  ex.asaas = { ...asx, qr: qr.id, qrs: [qr.id, ...(asx.qrs || [])].slice(0, 12), criada_em: new Date().toISOString() };
  delete ex.parcial_pendente;
  ex.parcial = { valor, qr: qr.id, criada_em: new Date().toISOString(), autorizado_em: new Date().toISOString() };
  await salvarQrParcialNoPerfil(d.id, qr, qrPath, valor, ex);
  await avisar({
    type: "driver_alert", driver_id: d.id,
    title: "Pix parcial liberado!",
    body: `Seu pedido foi aprovado. O QR Code de ${brl(valor)} já está disponível na aba Pagamento.`,
    url: "/?aba=pagamento",
  });
  return json({ ok: true, autorizado: true, valor, payload: qr.payload, qr_path: qrPath });
}

// confere a conta e deixa o aviso de pagamento (webhook) configurado no Asaas. Não cria cobrança nem gasta nada.
async function preparar() {
  const limpa = (s: unknown) => String(s ?? "").replace(/[^a-z0-9]/gi, "").toLowerCase();
  const ks = await asaas("GET", "/pix/addressKeys?status=ACTIVE&limit=10");
  const chaves: string[] = (ks?.data ?? []).map((k: Extra) => limpa(k.key));
  const salva = await secret("asaas_chave_pix");
  const token = await secret("asaas_webhook_token");
  if (!token) throw new Error("Falta o token do aviso de pagamento.");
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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const body = await req.json().catch(() => ({}));
    // 1) o Asaas avisando que o pagamento caiu
    const wTok = req.headers.get("asaas-access-token");
    if (wTok !== null) {
      if (!wTok || wTok !== (await secret("asaas_webhook_token"))) return json({ error: "proibido" }, 403);
      if (["PAYMENT_RECEIVED", "PAYMENT_CONFIRMED"].includes(body.event) && body.payment) {
        const out = await pagamentoRecebido(body.payment);
        console.log("asaas webhook", JSON.stringify(out));
      }
      return json({ received: true }); // o Asaas só precisa do "200"
    }
    // 2) ações do app (motorista ou administrador) e do banco (cron)
    if (body.acao === "pix_parcial") {
      try { return await pixParcialMotorista(req, body); } catch (e) { return json({ ok: false, error: String((e as Error).message || e) }); }
    }
    if (body.acao === "autorizar_parcial") {
      try { return await autorizarParcial(req, body); } catch (e) { return json({ ok: false, error: String((e as Error).message || e) }); }
    }
    const cronTok = req.headers.get("x-cron-token");
    const doBanco = !!cronTok && cronTok === (await secret("cron_token"));
    if (body.acao === "preparar" && (doBanco || await ehMaster(req))) {
      try { return json(await preparar()); } catch (e) { return json({ ok: false, error: String((e as Error).message || e) }); }
    }
    if (body.acao === "atualizar_atraso" && (doBanco || await ehMaster(req))) {
      try {
        const cfg = await getAtrasoConfig();
        const q = admin.from("profiles").select("*").eq("role", "driver");
        const { data: list } = body.driver_id ? await q.eq("id", String(body.driver_id)) : await q.eq("asaas_auto_charge_enabled", true);
        const out = [];
        for (const drv of list ?? []) { const r = await atualizarQrAtrasoMotorista(drv, cfg, true); if (r) out.push(r); }
        return json({ ok: true, out });
      } catch (e) { return json({ ok: false, error: String((e as Error).message || e) }); }
    }
    if (!doBanco) return json({ error: "proibido" }, 403);
    if (body.acao === "cobrar") { const out = await cobrarTodos(); console.log("asaas cobrar", JSON.stringify(out)); return json({ ok: true, out }); }
    return json({ error: "ação desconhecida" }, 400);
  } catch (e) {
    console.error(e);
    return json({ ok: false, error: String(e) }, 500);
  }
});
