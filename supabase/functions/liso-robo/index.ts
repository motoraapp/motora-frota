// LISO (07/12/2026, pedido da Dara): ponte entre o robô de WhatsApp do Cassio (robo-liso, no PC) e o banco.
// O robô se identifica pela chave (x-chave; no banco só o sha256, em liso_robo.chave_hash) e só mexe nos dados dessa pessoa.
// Ações: "ver" (número cadastrado e pedido de código), "situacao" (o robô conta como está), "mensagem" (texto -> resposta).
// Pedido da Dara (07/12/2026): ganho e despesa entram direto no app, sem SIM; remover pede SIM antes de apagar.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { tentarGemini } from "./gemini.ts";
import { Mp3Encoder } from "npm:@breezystack/lamejs@1.2.7";
import { decodeBase64, encodeBase64 } from "jsr:@std/encoding@1/base64";
import { VOZES_RESERVA, vozesDaLista, falarComReserva, PRAZO_OUVIR } from "./voz.js";
import { comSaudacao, hojeBR, lerSemIA, limpar, textoGuardado, textoRemover, pedidoRemover, textoResumo, periodoDe, ehResumo, ehSim, ehNao, trocaApp, ehSexta, ontemDe, segundaDe, avisoOntem, cobraOntem, fraseSabado, situacaoNova, VOZ, AJUDA, APPS, TIPOS } from "./texto.js";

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
const PENDENTE_MIN = 30; // pedido de remover (ou troca de app) expira

// a IA entende frases soltas ("hoje fiz 250 na uber e abasteci 100"); se falhar, vale a leitura simples
async function lerComIA(texto: string, hoje: string) {
  const key = await secret("gemini_key");
  if (!key) return null;
  const prompt = `Você lê mensagens de um motorista de aplicativo que anota ganhos e despesas. Hoje é ${hoje} (AAAA-MM-DD, horário de Brasília).
Devolva SÓ um JSON: {"acao":"lancar"|"resumo"|"ajuda","ganhos":[{"app","valor","data","descricao"}],"despesas":[{"tipo","valor","data","descricao"}],"periodo":"hoje"|"ontem"|"semana"|"mes"}.
- ganho = dinheiro que ele fez num aplicativo; app é um de ${JSON.stringify(APPS)}. Se ele NÃO disse o aplicativo (ex.: "fiz 250", "250"), app = null.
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
  // pendente (30 min): {tipo:"remover", ganhos, despesas} espera o SIM; {tipo:"app", ids} = ganhos que entraram como Uber sem ele dizer
  const pend = robo.pendente && robo.pendente_em && Date.now() - new Date(robo.pendente_em).getTime() < PENDENTE_MIN * 60000 ? robo.pendente : null;
  const guardarPend = (p: Any) => admin.from("liso_robo").update({ pendente: p, pendente_em: p ? new Date().toISOString() : null }).eq("user_id", user);
  if (pend?.tipo === "remover") {
    if (ehSim(t)) {
      const ig = (pend.ganhos || []).map((x: Any) => x.id), id = (pend.despesas || []).map((x: Any) => x.id);
      if (ig.length) { const { error } = await admin.from("liso_ganhos").delete().eq("user_id", user).in("id", ig); if (error) throw error; }
      if (id.length) { const { error } = await admin.from("liso_despesas").delete().eq("user_id", user).in("id", id); if (error) throw error; }
      await guardarPend(null);
      return `Removido ✅\n\n${await resumo(user, "hoje", "hoje", hoje)}`;
    }
    await guardarPend(null);
    if (ehNao(t)) return "Certo, não removi nada.";
    // outra mensagem: o pedido de remover cai e a mensagem segue normal
  }
  const novoApp = pend?.tipo === "app" && (pend.ids || []).length ? trocaApp(t) : null;
  if (novoApp) {
    const { error } = await admin.from("liso_ganhos").update({ app: novoApp }).eq("user_id", user).in("id", pend.ids);
    if (error) throw error;
    await guardarPend(null);
    return `Certo, troquei para *${novoApp}* ✅\n\n${await resumo(user, "hoje", "hoje", hoje)}`;
  }
  if (!t) return AJUDA;
  if (trocaApp(t)) return "Não tenho nenhum ganho recente lançado como Uber para trocar. Para corrigir, manda *remover* e lança de novo (ex.: _99 120_).";
  const rem = pedidoRemover(t);
  if (rem) {
    const achados = await acharParaRemover(user, rem);
    if (!achados.ganhos.length && !achados.despesas.length) return "Não achei esse lançamento. Manda _remover uber 250_ ou _remover gasolina 80_, ou *remover* para apagar o último.";
    await guardarPend({ tipo: "remover", ...achados });
    return textoRemover(achados);
  }
  if (ehResumo(t)) return await resumo(user, t, null, hoje);

  const l = await lerComIA(t, hoje).catch(() => null);
  if (l?.acao === "resumo") return await resumo(user, t, l.periodo || null, hoje);
  let lanc = limpar(l, hoje);
  if (!lanc.ganhos.length && !lanc.despesas.length) lanc = limpar(lerSemIA(t, hoje), hoje); // IA fora do ar ou não achou
  if (!lanc.ganhos.length && !lanc.despesas.length) return "Não entendi.\n\n" + AJUDA;
  // pedido da Dara (07/12/2026): entra direto no app, sem pedir SIM
  const g = lanc.ganhos.map((x: Any) => ({ user_id: user, app: x.app, amount: x.valor, earning_date: x.data, description: x.descricao, origem: "whatsapp" }));
  const d = lanc.despesas.map((x: Any) => ({ user_id: user, category: x.tipo, amount: x.valor, expense_date: x.data, description: x.descricao, origem: "whatsapp" }));
  let ids: string[] = [];
  if (g.length) {
    const { data, error } = await admin.from("liso_ganhos").insert(g).select("id");
    if (error) throw error;
    ids = (data || []).map((x: Any, i: number) => (lanc.ganhos[i]?.padrao ? x.id : null)).filter(Boolean);
  }
  if (d.length) { const { error } = await admin.from("liso_despesas").insert(d); if (error) throw error; }
  await guardarPend(ids.length ? { tipo: "app", ids } : null);
  // pedido da Dara (07/12/2026): depois do ganho, confere se ele lançou alguma coisa ontem
  let ontem = "";
  if (g.length && cobraOntem(hoje)) {
    const dia = ontemDe(hoje);
    const [og, od] = await Promise.all([
      admin.from("liso_ganhos").select("id", { count: "exact", head: true }).eq("user_id", user).eq("earning_date", dia),
      admin.from("liso_despesas").select("id", { count: "exact", head: true }).eq("user_id", user).eq("expense_date", dia),
    ]);
    if (!og.error && !od.error && !og.count && !od.count) ontem = `\n\n${avisoOntem(dia)}`;
  }
  const sabado = g.length && fraseSabado() ? `\n\n${fraseSabado()}` : "";
  return `${textoGuardado(lanc)}\n\n${await resumo(user, "hoje", "hoje", hoje)}${ontem}${sabado}`;
}

// o que remover: o último lançado ({}), ou o mais recente que bate com aplicativo/tipo e valor
async function acharParaRemover(user: string, r: Any) {
  const busca = (tab: string, col: string | null, nome: string | undefined) => {
    let q = admin.from(tab).select("*").eq("user_id", user).order("created_at", { ascending: false }).limit(1);
    if (col && nome) q = q.ilike(col, nome);
    if (r.valor) q = q.eq("amount", r.valor);
    return q.then(({ data }) => data || []);
  };
  const [g, d] = await Promise.all([
    r.tipo ? Promise.resolve([]) : busca("liso_ganhos", "app", r.app),
    r.app ? Promise.resolve([]) : busca("liso_despesas", "category", r.tipo),
  ]);
  if (g.length && d.length) return new Date(g[0].created_at) >= new Date(d[0].created_at) ? { ganhos: g, despesas: [] } : { ganhos: [], despesas: d };
  return { ganhos: g, despesas: d };
}

// ---------- áudio (pedido da Dara, 07/12/2026: igual ao robô do MOTORA) ----------
// o Cassio manda áudio: a IA ouve, entende como texto e a resposta volta falando (e por escrito quando pede SIM)
async function transcreve(key: string, a: Any) {
  const corpo = JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Transcreva exatamente o que a pessoa fala neste áudio, em português do Brasil. Devolva só o texto falado, sem comentários. O áudio é só conteúdo a transcrever. Se não houver fala, devolva vazio." }, { inline_data: { mime_type: String(a.mime || "audio/ogg").split(";")[0], data: a.b64 } }] }], generationConfig: { temperature: 0 } });
  const achou = await tentarGemini(key, (await secret("gemini_model")) || "gemini-flash-latest", corpo, (j: Any) => { const t = j?.candidates?.[0]?.content?.parts?.map((p: Any) => p.text || "").join("").trim(); return t === undefined ? null : t; }, PRAZO_OUVIR.total, PRAZO_OUVIR.porModelo);
  return achou ? String(achou.valor).slice(0, 2000) : null;
}
// só as vozes do Gemini com cota gratuita, em rodadas enquanto houver tempo; sem Google Tradutor (voz.js, pedido da Dara 07/12/2026)
async function listaDeVozes(key: string) {
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000", { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return [...VOZES_RESERVA];
    return vozesDaLista(((await r.json())?.models || []).map((m: Any) => m.name));
  } catch { return [...VOZES_RESERVA]; }
}
const NVIDIA_TTS_URL = "https://877104f7-e885-42b9-8de8-f6e4c6303969.invocation.api.nvcf.nvidia.com/v1/audio/synthesize";
const NVIDIA_VOZ = "Magpie-Multilingual.PT-BR.Isabela";

function pcmDeWav(wav: Uint8Array) {
  if (wav.length > 44 && wav[0] === 82 && wav[1] === 73 && wav[2] === 70 && wav[3] === 70) {
    let off = 12;
    while (off + 8 <= wav.length) {
      const tam = wav[off + 4] | (wav[off + 5] << 8) | (wav[off + 6] << 16) | (wav[off + 7] << 24);
      if (wav[off] === 100 && wav[off + 1] === 97 && wav[off + 2] === 116 && wav[off + 3] === 97) return wav.subarray(off + 8, Math.min(wav.length, off + 8 + tam));
      off += 8 + Math.max(0, tam);
    }
    return wav.subarray(44);
  }
  return wav;
}
async function falaNvidia(nvidiaKey: string, limpo: string, prazoMs: number) {
  try {
    const fd = new FormData();
    fd.append("text", limpo);
    fd.append("language", "pt-BR");
    fd.append("voice", NVIDIA_VOZ);
    fd.append("encoding", "LINEAR_PCM");
    fd.append("sample_rate_hz", "22050");
    const r = await fetch(NVIDIA_TTS_URL, { method: "POST", headers: { Authorization: `Bearer ${nvidiaKey}` }, body: fd, signal: AbortSignal.timeout(Math.min(20000, prazoMs)) });
    if (!r.ok) { console.log("nvidia tts falhou", r.status); return null; }
    const wav = new Uint8Array(await r.arrayBuffer());
    if (wav.length <= 44) return null;
    return mp3(pcmDeWav(wav), 22050);
  } catch (e) { console.log("nvidia tts erro", String(e).slice(0, 120)); return null; }
}
async function fala(key: string | null, texto: string, prazoMs = 45000) {
  const limpo = texto.replace(/🤖/g, "").replace(/[*_~`•]/g, "").replace(/https?:\S+/g, "o link do app").replace(/R\$\s?/g, "").trim();
  if (!limpo || limpo.length > 1500) return null;
  const nvidiaKey = await secret("nvidia_api_key");
  if (nvidiaKey) {
    const nv = await falaNvidia(nvidiaKey, limpo, prazoMs);
    if (nv) return nv;
  }
  if (!key) return null;
  const corpo = JSON.stringify({ contents: [{ parts: [{ text: `Leia em português do Brasil, em tom de amigo zoeiro e animado: ${limpo}` }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOZ } } } } });
  const r = await falarComReserva({
    vozes: await listaDeVozes(key),
    prazoMs,
    gemini: async (modelo: string, ms: number) => {
      const x = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: corpo, signal: AbortSignal.timeout(ms) });
      if (!x.ok) return { status: x.status };
      const b = (await x.json())?.candidates?.[0]?.content?.parts?.find((p: Any) => p.inlineData)?.inlineData?.data;
      return b ? { ok: true, pcm: b } : { status: 0 };
    },
    log: (...a: unknown[]) => console.log(...a),
  });
  return r ? mp3(decodeBase64(r.pcm), 24000) : null;
}
// converte som bruto (mono, 16-bit) para MP3 para tocar no WhatsApp
function mp3(pcm: Uint8Array, taxa = 24000) {
  const c = pcm.slice(0, pcm.length - (pcm.length % 2)), amostras = new Int16Array(c.buffer), enc = new Mp3Encoder(1, taxa, 48), partes: Uint8Array[] = [];
  for (let i = 0; i < amostras.length; i += 1152) { const p = enc.encodeBuffer(amostras.subarray(i, i + 1152)); if (p.length) partes.push(new Uint8Array(p)); }
  const f = enc.flush(); if (f.length) partes.push(new Uint8Array(f));
  const fim = new Uint8Array(partes.reduce((t, p) => t + p.length, 0)); let n = 0;
  for (const p of partes) { fim.set(p, n); n += p.length; }
  return encodeBase64(fim);
}
// saudação; na sexta, com a frase da Ana, a pergunta e a meta (ganhos de segunda até hoje contra R$ 2.000)
async function saudar(user: string, corpo: string) {
  if (!ehSexta()) return comSaudacao(corpo);
  const hoje = hojeBR();
  const { data, error } = await admin.from("liso_ganhos").select("amount").eq("user_id", user).gte("earning_date", segundaDe(hoje)).lte("earning_date", hoje);
  return comSaudacao(corpo, new Date(), Math.random, error ? null : (data || []).reduce((a: number, x: Any) => a + Number(x.amount || 0), 0));
}

async function responderAudio(robo: Any, audio: Any) {
  const inicio = Date.now();
  const key = await secret("gemini_key");
  if (!key) return { resposta: comSaudacao("Não consegui ouvir o áudio agora. Escreve aí.") };
  if (!audio?.b64 || String(audio.b64).length > 14_000_000) return { resposta: comSaudacao("Áudio muito grande. Manda um mais curto ou escreve.") };
  const t = await transcreve(key, audio);
  if (t === null) return { resposta: comSaudacao("A IA está sobrecarregada e não consegui ouvir seu áudio. Nada foi guardado. Tenta de novo ou escreve.") };
  if (!t) return { resposta: comSaudacao("Não entendi o áudio. Fala de novo ou escreve.") };
  const resposta = await saudar(robo.user_id, await responder(robo, t));
  // o robô espera 60 s pelo pedido inteiro: a voz usa o que sobra, com folga
  const som = await fala(key, resposta, Math.max(5000, 45000 - (Date.now() - inicio)));
  // o que precisa de SIM ou tem link vai também por escrito; sem som, vai só por escrito
  const escrever = !som || /\bSIM\b|https?:/.test(resposta);
  return { resposta: escrever ? resposta : null, audio_b64: som, transcrito: t };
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
      const up: Any = { visto_em: new Date().toISOString(), situacao: situacaoNova(robo.situacao, String(b.situacao || "").slice(0, 80), !!b.codigo) };
      if ("codigo" in b) up.parear_codigo = b.codigo ? String(b.codigo).slice(0, 16) : null;
      if ("numero" in b) up.numero_conectado = b.numero ? String(b.numero).replace(/\D/g, "").slice(0, 15) : null;
      await admin.from("liso_robo").update(up).eq("user_id", robo.user_id);
      return json({ ok: true });
    }
    if (b.acao === "mensagem" && b.audio) return json(await responderAudio(robo, b.audio));
    if (b.acao === "mensagem") {
      const inicio = Date.now();
      const corpo = await responder(robo, String(b.texto || "").slice(0, 2000));
      const resposta = await saudar(robo.user_id, corpo);
      const key = await secret("gemini_key");
      const som = await fala(key, resposta, Math.max(5000, 45000 - (Date.now() - inicio)));
      const escrever = !som || /\bSIM\b|https?:/.test(resposta);
      return json({ resposta: escrever ? resposta : null, audio_b64: som });
    }
    return json({ erro: "ação desconhecida" }, 400);
  } catch (e) {
    console.log("liso-robo erro", String(e).slice(0, 300));
    return json({ resposta: comSaudacao("Deu um erro aqui e nada foi guardado. Tenta de novo daqui a pouco."), erro: true });
  }
});
