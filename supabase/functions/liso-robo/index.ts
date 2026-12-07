// LISO (07/12/2026, pedido da Dara): ponte entre o robô de WhatsApp do Cassio (robo-liso, no PC) e o banco.
// O robô se identifica pela chave (x-chave; no banco só o sha256, em liso_robo.chave_hash) e só mexe nos dados dessa pessoa.
// Ações: "ver" (número cadastrado e pedido de código), "situacao" (o robô conta como está), "mensagem" (texto -> resposta).
// Lançar ganho/despesa nunca grava direto: monta o resumo e só guarda com o SIM (igual ao do dono no MOTORA).
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { tentarGemini } from "./gemini.ts";
import { comSaudacao, hojeBR, lerSemIA, limpar, textoPendente, textoResumo, periodoDe, ehResumo, ehSim, ehNao, AJUDA, APPS, TIPOS, dataOk } from "./texto.js";

function serviceKey() {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try { const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); return keys.default || Object.values(keys)[0]; } catch { return ""; }
}
const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey() as string, { auth: { persistSession: false } });
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
// deno-lint-ignore no-explicit-any
type Any = any;
async function secret(key: string) {
  const { data } = await admin.from("app_secrets").select("value").eq("key", key).maybeSingle();
  return data?.value ?? null;
}
async function sha256(t: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const PENDENTE_MIN = 30; // lançamento sem SIM expira

// a IA entende frases soltas ("hoje fiz 250 na uber e abasteci 100"); se falhar, vale a leitura simples
async function lerComIA(texto: string, hoje: string) {
  const key = await secret("gemini_key");
  if (!key) return null;
  const prompt = `Você lê mensagens de um motorista de aplicativo que anota ganhos e despesas. Hoje é ${hoje} (AAAA-MM-DD, horário de Brasília).
Devolva SÓ um JSON: {"acao":"lancar"|"resumo"|"ajuda","ganhos":[{"app","valor","data","descricao"}],"despesas":[{"tipo","valor","data","descricao"}],"periodo":"hoje"|"ontem"|"semana"|"mes"}.
- ganho = dinheiro que ele fez num aplicativo; app é um de ${JSON.stringify(APPS)}.
- despesa = gasto; tipo de preferência um de ${JSON.stringify(TIPOS)}, ou um nome curto.
- valor em reais, número (ex.: 250.5). data AAAA-MM-DD (ontem, sexta passada etc. viram data; sem data = hoje; nunca depois de hoje).
- "resumo", "quanto fiz", "quanto gastei" = acao resumo com o período. Cumprimento, dúvida ou mensagem sem valores = acao ajuda.
Mensagem: ${JSON.stringify(texto.slice(0, 1500))}`;
  const corpo = JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: "application/json" } });
  const achou = await tentarGemini(key, (await secret("gemini_model")) || "gemini-flash-latest", corpo, (j: Any) => {
    try { const o = JSON.parse(j?.candidates?.[0]?.content?.parts?.map((p: Any) => p.text || "").join("") || ""); return o && typeof o === "object" && o.acao ? o : null; } catch { return null; }
  }, 30000, 12000);
  return achou?.valor ?? null;
}

async function resumo(user: string, texto: string, periodo: string | null, hoje: string) {
  const p = periodoDe(periodo === "mes" ? "mês" : periodo || texto, hoje);
  const [g, d] = await Promise.all([
    admin.from("liso_ganhos").select("app, amount").eq("user_id", user).gte("earning_date", p.inicio).lte("earning_date", p.fim),
    admin.from("liso_despesas").select("category, amount").eq("user_id", user).gte("expense_date", p.inicio).lte("expense_date", p.fim),
  ]);
  return textoResumo(p.nome, g.data || [], d.data || []);
}

async function responder(robo: Any, texto: string) {
  const user = robo.user_id, hoje = hojeBR();
  const t = String(texto || "").trim();
  const pend = robo.pendente && robo.pendente_em && Date.now() - new Date(robo.pendente_em).getTime() < PENDENTE_MIN * 60000 ? robo.pendente : null;
  if (pend && ehSim(t)) {
    const g = (pend.ganhos || []).map((x: Any) => ({ user_id: user, app: x.app, amount: x.valor, earning_date: x.data, description: x.descricao, origem: "whatsapp" }));
    const d = (pend.despesas || []).map((x: Any) => ({ user_id: user, category: x.tipo, amount: x.valor, expense_date: x.data, description: x.descricao, origem: "whatsapp" }));
    if (g.length) { const { error } = await admin.from("liso_ganhos").insert(g); if (error) throw error; }
    if (d.length) { const { error } = await admin.from("liso_despesas").insert(d); if (error) throw error; }
    await admin.from("liso_robo").update({ pendente: null, pendente_em: null }).eq("user_id", user);
    return `Guardado ✅\n\n${await resumo(user, "hoje", "hoje", hoje)}`;
  }
  if (pend && ehNao(t)) {
    await admin.from("liso_robo").update({ pendente: null, pendente_em: null }).eq("user_id", user);
    return "Cancelado. Nada foi guardado.";
  }
  if (!t) return AJUDA;
  if (ehResumo(t)) return await resumo(user, t, null, hoje);

  let l = await lerComIA(t, hoje).catch(() => null);
  if (l?.acao === "resumo") return await resumo(user, t, l.periodo || null, hoje);
  let lanc = limpar(l, hoje);
  if (!lanc.ganhos.length && !lanc.despesas.length) lanc = limpar(lerSemIA(t, hoje), hoje); // IA fora do ar ou não achou
  if (!lanc.ganhos.length && !lanc.despesas.length) return (pend ? "Ainda espero o *SIM* ou *NÃO* do lançamento anterior.\n\n" : "Não entendi.\n\n") + AJUDA;
  await admin.from("liso_robo").update({ pendente: lanc, pendente_em: new Date().toISOString() }).eq("user_id", user);
  return textoPendente(lanc);
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ erro: "use POST" }, 405);
  const chave = req.headers.get("x-chave") || "";
  if (!/^[0-9a-f]{32,64}$/.test(chave)) return json({ erro: "chave" }, 401);
  const { data: robo } = await admin.from("liso_robo").select("*").eq("chave_hash", await sha256(chave)).maybeSingle();
  if (!robo) return json({ erro: "chave" }, 401);
  let b: Any = {};
  try { b = await req.json(); } catch { /* corpo vazio */ }
  try {
    if (b.acao === "ver") {
      const { data: p } = await admin.from("liso_perfil").select("whatsapp").eq("user_id", robo.user_id).maybeSingle();
      await admin.from("liso_robo").update({ visto_em: new Date().toISOString() }).eq("user_id", robo.user_id);
      return json({ whatsapp: p?.whatsapp || null, parear_em: robo.parear_em });
    }
    if (b.acao === "situacao") {
      const up: Any = { visto_em: new Date().toISOString(), situacao: String(b.situacao || "").slice(0, 80) };
      if ("codigo" in b) up.parear_codigo = b.codigo ? String(b.codigo).slice(0, 16) : null;
      if ("numero" in b) up.numero_conectado = b.numero ? String(b.numero).replace(/\D/g, "").slice(0, 15) : null;
      await admin.from("liso_robo").update(up).eq("user_id", robo.user_id);
      return json({ ok: true });
    }
    if (b.acao === "mensagem") {
      const corpo = await responder(robo, String(b.texto || "").slice(0, 2000));
      return json({ resposta: comSaudacao(corpo) });
    }
    return json({ erro: "ação desconhecida" }, 400);
  } catch (e) {
    console.log("liso-robo erro", String(e).slice(0, 300));
    return json({ resposta: comSaudacao("Deu um erro aqui e nada foi guardado. Tenta de novo daqui a pouco."), erro: true });
  }
});
