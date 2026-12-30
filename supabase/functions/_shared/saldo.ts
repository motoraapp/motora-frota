// Cálculo único do Asaas e da API de consulta. Nenhuma escrita no banco.
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
type Extra = Record<string, any>;
const r2 = (v: number) => Math.round(v * 100) / 100;
const DEFAULT_ATRASO: Record<string, unknown> = { ativo: true, multa_pct: 10, juros_mes_pct: 2, vigencia_desde: "2026-11-12" };

// Regra de multa e juros no atraso alinhada ao Asaas (mês comercial de 30 dias pro rata die + prorrogação de fim de semana para próximo dia útil;
// se passar do dia útil, conta desde o vencimento original). Padrão: 10% multa + 2% ao mês.
export async function carregarAtraso(admin: SupabaseClient): Promise<Extra> {
  const { data, error } = await admin.from("app_settings").select("value").eq("key", "atraso_config").maybeSingle();
  if (error) throw error;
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
  const inicio = cfg?.emissao ? atrasoDataBR(cfg.emissao) : "";
  const dias = inicio ? Math.max(1, 1 + Math.round((Date.parse(refDate) - Date.parse(inicio)) / 86400000))
    : Math.max(1, Math.round((Date.parse(refDate + "T12:00:00Z") - Date.parse(dueDate + "T12:00:00Z")) / 86400000));
  const multaPct = Number(cfg && cfg.multa_pct != null ? cfg.multa_pct : 10);
  const jurosMesPct = Number(cfg && cfg.juros_mes_pct != null ? cfg.juros_mes_pct : 2);
  const multa = (cfg && cfg.sem_multa) ? 0 : r2(base * (multaPct / 100));
  const juros = r2(base * ((jurosMesPct / 100) / 30) * dias);
  const encargos = r2(multa + juros);
  return { dias, multa, juros, encargos, total: r2(base + encargos) };
}
const ehLinhaEncargo = (desc: unknown) => /^Multa\b/i.test(String(desc || "").trim()) || /\[atraso:/i.test(String(desc || ""));

export async function consultarSaldo(admin: SupabaseClient, d: Extra, cfg?: Extra) {
  const atrasoCfg = cfg || await carregarAtraso(admin);
  const [{ data: cobs, error: erroCob }, { data: recs, error: erroRec }] = await Promise.all([
    admin.from("pix_history").select("id, amount, sent_at, due_at, description, paid_at, receipt_id, encargo_de, multa_fixa, juros_fixos, juros_ate, aguarda_pix_atraso, pix_atraso_em").eq("driver_id", d.id).order("sent_at"),
    admin.from("receipts").select("id,created_at,confirmed_at,rejected_at,ai_status,ai_result").eq("driver_id", d.id).order("created_at"),
  ]);
  if (erroCob || erroRec) throw erroCob || erroRec;
  return calcularSaldo(d, cobs, recs, atrasoCfg);
}

// A demonstração usa as mesmas contas com lançamentos fictícios em memória.
export function calcularSaldo(d: Extra, cobs: Extra[], recs: Extra[], atrasoCfg: Extra) {
  const vistos = new Set<string>();
  const pays: Extra[] = [];
  for (const r of recs ?? []) {
    if (r.rejected_at || (!r.confirmed_at && r.ai_status !== "ok")) continue;
    const tid = r.ai_result?.id_transacao;
    if (tid) { if (vistos.has(tid)) continue; vistos.add(tid); }
    const informado = r.paid_amount ?? r.ai_result?.valor;
    const legado = informado == null && r.id && r.confirmed_at
      ? cobs.filter(h => h.receipt_id === r.id && h.paid_at).reduce((n,h) => n + Number(h.amount),0) : 0;
    if (!(Number(informado ?? legado) > 0)) continue;
    pays.push(legado ? { ...r, paid_amount: legado, valor_estimado: true } : r);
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
    const lido = Number(r.paid_amount ?? r.ai_result?.valor);
    let left = lido;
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
  const principalTotal = r2(charges.filter(c => !c.h.encargo_de).reduce((t, c) => t + (c.remaining > 0.005 ? c.remaining : 0), 0));
  let multaTotal = 0, jurosTotal = 0, diasMax = 0;
  const atrasoCharges: Extra[] = [];
  const ate = new Map<string,string>();
  for (const c of charges) {
    if (!c.h.encargo_de) continue;
    ate.set(c.h.encargo_de, c.h.juros_ate);
    const j = Math.min(c.remaining, Number(c.h.juros_fixos || 0));
    jurosTotal = r2(jurosTotal + j);
    multaTotal = r2(multaTotal + c.remaining - j);
  }
  let acumulado = 0;
  const agora = Date.now();
  const emitir: string[] = [];
  for (const c of charges) {
    acumulado = r2(acumulado + Math.max(0, c.remaining));
    if (!(c.remaining > 0.005) || !c.h.due_at || ehLinhaEncargo(c.h.description)) continue;
    // Somente a geração do Pix de atraso calcula o valor candidato. Os demais
    // canais continuam sem encargos até a troca atômica no banco.
    if (c.h.aguarda_pix_atraso) {
      if (!atrasoCfg.emitirPixAtraso) continue;
      const util = atrasoPrazoUtil(atrasoDataBR(c.h.due_at));
      if (agora < Date.parse(util + "T04:00:00-03:00") + 86400000) continue;
    }
    const emissao = c.h.aguarda_pix_atraso ? agora : c.h.pix_atraso_em;
    const enc = calcEncargosAtraso(c.remaining, c.h.due_at, agora, { ...atrasoCfg, emissao, sem_multa: multaJaLancada.has(String(c.h.id)) });
    const ultimo = ate.get(c.h.id);
    if (ultimo && enc.dias > 0) {
      const dias = Math.max(0, Math.round((Date.parse(atrasoDataBR(agora)) - Date.parse(ultimo)) / 86400000));
      enc.juros = r2(c.remaining * (Number(atrasoCfg.juros_mes_pct ?? 2) / 100 / 30) * Math.min(dias, enc.dias));
      enc.encargos = r2(enc.multa + enc.juros);
      enc.total = r2(c.remaining + enc.encargos);
    }
    diasMax = Math.max(diasMax, enc.dias);
    if (c.h.aguarda_pix_atraso && enc.dias > 0) emitir.push(c.h.id);
    if (enc.encargos > 0.005) {
      multaTotal = r2(multaTotal + enc.multa);
      jurosTotal = r2(jurosTotal + enc.juros);
      atrasoCharges.push({ acumulado, id: c.h.id, sent_at: c.h.sent_at, due_at: c.h.due_at, principal: c.remaining, ...enc });
    }
  }
  const encargosTotal = r2(multaTotal + jurosTotal);
  const restanteTotal = r2(principalTotal + encargosTotal);
  const temReciboAtual = d.pix_sent_at
    ? (recs ?? []).some((r) => !r.rejected_at && new Date(r.created_at).getTime() >= new Date(d.pix_sent_at).getTime())
    : false;
  const aguardandoConferencia = !!d.pix_sent_at && (recs ?? []).some(r =>
    !r.rejected_at && !r.confirmed_at && r.ai_status !== "ok" && Date.parse(r.created_at) >= Date.parse(d.pix_sent_at));
  const jaPagouParte = temReciboAtual || (!!curCharge && curCharge.paid > 0.005);
  const temAtraso = charges.some((c) => !c.h.aguarda_pix_atraso && c.remaining > 0.005 && c.h.due_at && agora > new Date(c.h.due_at).getTime());
  const temAbatimentoParcial = charges.some(c => c.paid > 0 && c.remaining > 0)
    || (restanteTotal > 0 && !!d.pix_sent_at && pays.some(r => Date.parse(r.created_at) >= Date.parse(d.pix_sent_at)));
  const criado = d.pix_extra?.asaas?.criada_em || d.pix_sent_at;
  const temReciboAtualDepoisDoQr = !!criado && pays.some(r => Date.parse(r.confirmed_at || r.created_at) > Date.parse(criado));
  return { emitir, temReciboAtualDepoisDoQr, charges, pays, aguardandoConferencia, temAbatimentoParcial, restanteTotal, principalTotal, multaTotal, jurosTotal, encargosTotal, diasMax, atrasoCharges, curCharge, jaPagouParte, temAtraso, temReciboAtual, atrasoCfg };
}
