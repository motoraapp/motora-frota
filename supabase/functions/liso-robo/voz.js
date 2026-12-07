// Voz do robô (pedido da Dara, 07/12/2026): só as vozes do Gemini com cota gratuita, todas em rodadas enquanto houver tempo.
// Sem a voz do Google Tradutor e sem a "pro" (não tem cota gratuita). Sem nenhum som, a resposta vai só por escrito.
// Teste: .github/scripts/teste-voz.mjs. Há uma cópia igual em motora-dono/voz.js: os dois robôs são separados.

// prazo para a IA ouvir o áudio (total e por modelo). Teste: .github/scripts/teste-ouvir.mjs
// 8 s por modelo: com o Google sobrecarregado, um modelo pendurado não pode gastar o prazo todo (bug de 07/12/2026)
export const PRAZO_OUVIR = { total: 35000, porModelo: 8000 };

// usadas quando a lista do Google não vem (conferidas em 07/12/2026)
export const VOZES_RESERVA = ['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview'];

// nomes da lista de modelos do Google -> só vozes (tts) com cota gratuita
export function vozesDaLista(nomes) {
  const vozes = (nomes || []).map((n) => String(n).replace(/^models\//, '')).filter((n) => /tts/i.test(n) && !/native-audio|live|pro/i.test(n));
  return vozes.length ? vozes : [...VOZES_RESERVA];
}

// gemini(modelo, ms) -> { ok: true, pcm } | { status }; pode lançar erro (demorou, sem internet)
export async function falarComReserva({ vozes, gemini, agora = Date.now, prazoMs = 50000, log = () => {} }) {
  const fim = agora() + prazoMs;
  let restantes = [...vozes];
  while (restantes.length && fim - agora() >= 3000) {
    let limites = 0;
    for (const modelo of [...restantes]) {
      const sobra = fim - agora();
      if (sobra < 3000) break;
      try {
        const r = await gemini(modelo, Math.min(30000, sobra));
        if (r && r.ok && r.pcm) return { modelo, pcm: r.pcm };
        log('voz falhou', modelo, r && r.status);
        if (r && (r.status === 404 || r.status === 400)) restantes = restantes.filter((m) => m !== modelo); // não existe
        else if (r && r.status === 429) limites++;
      } catch (e) { log('voz sem resposta', modelo, String(e).slice(0, 100)); }
    }
    if (restantes.length && limites >= restantes.length) break; // todas no limite da cota gratuita
  }
  return null;
}
