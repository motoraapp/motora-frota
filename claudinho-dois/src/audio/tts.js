// Segmentação natural para streaming de voz e cliente TTS neural (pt-BR-AntonioNeural padrão).
// Nunca substitui silenciosamente a voz neural por voz robótica: qualquer reserva é explícita e registrada.

import { DEFAULT_VOICE } from '../core/config.js';
import { fetchBlobComTimeout } from '../core/network.js';

export function limparTextoParaFala(texto) {
  return String(texto ?? '')
    .replace(/\[\[CMD:[\s\S]*?\]\]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/[*_#`~>]+/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// Divide resposta completa em segmentos naturais respeitando pontuação
export function dividirEmSegmentosFala(texto, maxLen = 190) {
  const limpo = limparTextoParaFala(texto);
  if (!limpo) return [];

  const segmentos = [];
  let resto = limpo;

  while (resto.length > maxLen) {
    let corte = Math.max(
      resto.lastIndexOf('. ', maxLen),
      resto.lastIndexOf('! ', maxLen),
      resto.lastIndexOf('? ', maxLen),
      resto.lastIndexOf('; ', maxLen)
    );
    if (corte < 30) corte = resto.lastIndexOf(', ', maxLen);
    if (corte < 30) corte = resto.lastIndexOf(' ', maxLen);
    if (corte < 1) corte = maxLen;
    segmentos.push(resto.slice(0, corte + 1).trim());
    resto = resto.slice(corte + 1).trim();
  }
  if (resto) segmentos.push(resto);
  return segmentos;
}

// Abreviações comuns em pt-BR que terminam com ponto mas não encerram a frase.
const ABREVIACOES = /(?:^|[\s(])(?:sr|sra|srta|dr|dra|prof|profa|eng|av|r|n|nº|no|pág|pag|cap|etc|ex|obs|tel|cel|aprox|min|máx|max|qtd|vol|jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez|s\.a|ltda|vs)\.$/i;

// Primeiro fim de frase real (pontuação seguida de espaço/fim), pulando abreviações.
function acharFimDeFrase(texto) {
  const re = /[.!?…]+(?:\s+|$)/g;
  let m;
  while ((m = re.exec(texto))) {
    const ate = m.index + m[0].length;
    const antes = texto.slice(0, m.index + m[0].trimEnd().length);
    if (m[0][0] === '.' && m[0].trimEnd() === '.' && ABREVIACOES.test(antes)) continue;
    return [texto.slice(0, ate), texto.slice(0, ate)];
  }
  return null;
}

// Extrator incremental de frases para streaming de texto da IA
export class StreamingSentenceChunker {
  constructor({ minSentenceChars = 24, maxBufferChars = 175 } = {}) {
    this.minSentenceChars = minSentenceChars;
    this.maxBufferChars = maxBufferChars;
    this.buffer = '';
    this.insideCmd = false;
  }

  push(delta) {
    const out = [];
    this.buffer += String(delta ?? '');

    // Remove qualquer bloco [[CMD:...]] completo já recebido
    this.buffer = this.buffer.replace(/\[\[CMD:\{[\s\S]*?\}\]\]/g, '');

    // Se começou um bloco [[CMD:, segura o sufixo até fechar
    const cmdStart = this.buffer.indexOf('[[CMD:');
    const speakable = cmdStart >= 0 ? this.buffer.slice(0, cmdStart) : this.buffer;
    const held = cmdStart >= 0 ? this.buffer.slice(cmdStart) : '';

    let working = speakable;
    while (working.length >= this.minSentenceChars) {
      const m = acharFimDeFrase(working);
      if (m && m[1].trim().length >= this.minSentenceChars) {
        const clean = limparTextoParaFala(m[1]);
        if (clean) out.push(clean);
        working = working.slice(m[1].length);
        continue;
      }
      if (working.length >= this.maxBufferChars) {
        let cut = Math.max(
          working.lastIndexOf(', ', this.maxBufferChars),
          working.lastIndexOf('; ', this.maxBufferChars),
          working.lastIndexOf(' ', this.maxBufferChars)
        );
        if (cut < this.minSentenceChars) cut = this.maxBufferChars;
        const clean = limparTextoParaFala(working.slice(0, cut + 1));
        if (clean) out.push(clean);
        working = working.slice(cut + 1).trimStart();
        continue;
      }
      break;
    }

    this.buffer = working + held;
    return out;
  }

  flush() {
    const clean = limparTextoParaFala(this.buffer.replace(/\[\[CMD:[\s\S]*$/g, ''));
    this.buffer = '';
    return clean ? [clean] : [];
  }

  reset() {
    this.buffer = '';
  }
}

export async function sintetizarVozNeural(texto, {
  voice = DEFAULT_VOICE,
  isStaticHost = true,
  hubUrl = '',
  hubToken = '',
  signal,
  timeoutMs = 12000,
  fetchImpl = fetch,
} = {}) {
  const clean = limparTextoParaFala(texto);
  if (!clean) return null;

  const voz = voice || DEFAULT_VOICE;

  if (!isStaticHost) {
    const blob = await fetchBlobComTimeout(
      '/api/tts',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, voice: voz }),
        signal,
      },
      timeoutMs,
      fetchImpl
    );
    return { blob, voice: voz, engine: 'local-neural' };
  }

  if (hubUrl && hubToken) {
    const base = hubUrl.replace(/\/+$/, '');
    const blob = await fetchBlobComTimeout(
      `${base}/api/tts`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Token': hubToken },
        body: JSON.stringify({ text: clean, voice: voz }),
        signal,
      },
      timeoutMs,
      fetchImpl
    );
    return { blob, voice: voz, engine: 'hub-neural' };
  }

  return null;
}

export function selecionarMelhorVozSistemaPtBR(speechSynth) {
  const synth = speechSynth || (typeof window !== 'undefined' ? window.speechSynthesis : null);
  if (!synth || typeof synth.getVoices !== 'function') return null;
  const vozes = synth.getVoices().filter((v) => /^pt[-_]?br/i.test(v.lang) || /^pt/i.test(v.lang));
  const nota = (v) =>
    (/premium|enhanced|aprimorad|neural|natural/i.test(v.name) ? 10 : 0) +
    (/pt[-_]br/i.test(v.lang) ? 5 : 0) +
    (/antonio|luciana|felipe|francisca|google/i.test(v.name) ? 3 : 0) +
    (v.localService ? 1 : 0);
  return vozes.sort((a, b) => nota(b) - nota(a))[0] || null;
}
