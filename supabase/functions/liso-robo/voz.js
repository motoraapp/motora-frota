// Voz do robÃ´ (pedido da Dara, 07/12/2026): tenta todas as vozes do Gemini, em rodadas, enquanto houver tempo.
// Se todas baterem no limite (429) ou o tempo acabar, usa a voz gratuita do Google Tradutor (sem chave).
// SÃ³ sem nenhum som a resposta vai apenas por escrito. Teste: .github/scripts/teste-voz.mjs
// HÃ¡ uma cÃ³pia igual em liso-robo/voz.js: os dois robÃ´s sÃ£o separados.

// usadas quando a lista do Google nÃ£o vem (conferidas em 07/12/2026; a "pro" nÃ£o tem cota gratuita)
export const VOZES_RESERVA = ['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-pro-preview-tts'];

// nomes da lista de modelos do Google -> sÃ³ vozes (tts), a "pro" por Ãºltimo
export function vozesDaLista(nomes) {
  const vozes = (nomes || []).map((n) => String(n).replace(/^models\//, '')).filter((n) => /tts/i.test(n) && !/native-audio|live/i.test(n));
  if (!vozes.length) return [...VOZES_RESERVA];
  return [...vozes.filter((n) => !/pro/i.test(n)), ...vozes.filter((n) => /pro/i.test(n))];
}

// gemini(modelo, ms) -> { ok: true, pcm } | { status }; pode lanÃ§ar erro (demorou, sem internet)
// tradutor() -> mp3 em base64 ou null
export async function falarComReserva({ vozes, gemini, tradutor, agora = Date.now, prazoMs = 50000, log = () => {} }) {
  const fim = agora() + prazoMs;
  let restantes = [...vozes];
  while (restantes.length && fim - agora() >= 3000) {
    let limites = 0;
    const desta = restantes;
    for (const modelo of desta) {
      const sobra = fim - agora();
      if (sobra < 3000) break;
      try {
        const r = await gemini(modelo, Math.min(30000, sobra));
        if (r && r.ok && r.pcm) return { origem: 'gemini', modelo, pcm: r.pcm };
        log('voz falhou', modelo, r && r.status);
        if (r && (r.status === 404 || r.status === 400)) restantes = restantes.filter((m) => m !== modelo); // nÃ£o existe
        else if (r && r.status === 429) limites++;
      } catch (e) { log('voz sem resposta', modelo, String(e).slice(0, 100)); }
    }
    if (restantes.length && limites >= restantes.length) break; // todas no limite: vai para a voz gratuita
  }
  try {
    const mp3 = await tradutor();
    if (mp3) return { origem: 'tradutor', mp3 };
  } catch (e) { log('voz do tradutor falhou', String(e).slice(0, 100)); }
  return null;
}

// o Google Tradutor lÃª atÃ© ~200 letras por pedido: divide sem cortar palavras
export function pedacos(texto, max = 190) {
  const palavras = String(texto || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const out = [];
  let atual = '';
  for (let p of palavras) {
    while (p.length > max) { if (atual) { out.push(atual); atual = ''; } out.push(p.slice(0, max)); p = p.slice(max); }
    if (!p) continue;
    if (!atual) atual = p;
    else if (atual.length + 1 + p.length <= max) atual += ' ' + p;
    else { out.push(atual); atual = p; }
  }
  if (atual) out.push(atual);
  return out;
}

export function urlTradutor(pedaco) {
  const u = new URL('https://translate.google.com/translate_tts');
  u.searchParams.set('ie', 'UTF-8');
  u.searchParams.set('client', 'tw-ob');
  u.searchParams.set('tl', 'pt-BR');
  u.searchParams.set('q', pedaco);
  return u.toString();
}
