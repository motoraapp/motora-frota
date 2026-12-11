// Gerenciador exclusivo de transcrição (evita transcrições simultâneas e reconhecimentos duplicados),
// com suporte a Groq Whisper Large v3 Turbo, Web Speech API e fallback Whisper local com versão fixa.

import { fetchComTimeout } from '../core/network.js';
import { downsampleTo16k, encodeWav16kBase64, encodeWav16kBytes, mergeFloat32Chunks } from './vad.js';

const WHISPER_HALLUCINATIONS = /^(obrigado\.?|obrigada\.?|legendas.*|amara\.org.*|tchau\.?|inscreva-se.*|subtitles.*|\.+)$/i;
const BRACKET_NOISE = /^[\[\(].*[\]\)]$/;

export const PINNED_TRANSFORMERS_CDN = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.2';

export function limparTranscricao(texto) {
  const clean = String(texto ?? '').replace(/\s+/g, ' ').trim();
  if (!clean || clean.length < 2) return '';
  if (BRACKET_NOISE.test(clean)) return '';
  if (WHISPER_HALLUCINATIONS.test(clean)) return '';
  return clean;
}

export class TranscriptionManager {
  constructor(transcribe, options = {}) {
    this.transcribe = transcribe;
    this.busy = false;
    this.generation = 0;
    this.controller = null;
    this.dedupWindowMs = options.dedupWindowMs ?? 2500;
    this.lastText = '';
    this.lastTextAt = 0;
  }

  async process(audio, meta = {}) {
    if (this.busy || !audio || !audio.length) {
      return null;
    }
    this.busy = true;
    const id = ++this.generation;
    const controller = new AbortController();
    this.controller = controller;
    try {
      const result = await this.transcribe(audio, controller.signal, meta);
      if (id !== this.generation) {
        return null;
      }
      if (result === null || result === undefined) return null;
      const rawText = typeof result === 'string' ? result : result.text;
      const clean = limparTranscricao(rawText);
      if (!clean) return null;
      if (this.isDuplicate(clean)) return null;
      this.markDelivered(clean);
      return typeof result === 'string' ? clean : { ...result, text: clean };
    } finally {
      if (id === this.generation) {
        this.busy = false;
        this.controller = null;
      }
    }
  }

  isDuplicate(text, now = Date.now()) {
    const norm = String(text || '').toLowerCase().trim();
    if (!norm) return true;
    return norm === this.lastText && now - this.lastTextAt < this.dedupWindowMs;
  }

  markDelivered(text, now = Date.now()) {
    this.lastText = String(text || '').toLowerCase().trim();
    this.lastTextAt = now;
  }

  resetDedup() {
    this.lastText = '';
    this.lastTextAt = 0;
  }

  cancel() {
    this.generation++;
    try {
      this.controller?.abort();
    } catch (_) {}
    this.controller = null;
    this.busy = false;
  }
}

export async function transcreverComGroq(chunksOrSamples, {
  sampleRate = 16000,
  apiKey,
  isStaticHost = true,
  signal,
  timeoutMs = 15000,
  fetchImpl = fetch,
} = {}) {
  const merged = Array.isArray(chunksOrSamples) ? mergeFloat32Chunks(chunksOrSamples) : chunksOrSamples;
  if (!merged || merged.length < sampleRate * 0.3) return { text: '', latencyMs: 0 };

  const audio16k = downsampleTo16k(merged, sampleRate);
  const t0 = Date.now();

  if (isStaticHost) {
    const wavBytes = encodeWav16kBytes(audio16k);
    const form = new FormData();
    form.append('file', new Blob([wavBytes], { type: 'audio/wav' }), 'voz.wav');
    form.append('model', 'whisper-large-v3-turbo');
    form.append('language', 'pt');
    form.append('response_format', 'json');
    const json = await fetchComTimeout(
      'https://api.groq.com/openai/v1/audio/transcriptions',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
        signal,
      },
      timeoutMs,
      fetchImpl
    );
    return { text: String(json?.text || '').trim(), latencyMs: Date.now() - t0, engine: 'GROQ-STT' };
  }

  const audioBase64 = encodeWav16kBase64(audio16k);
  const json = await fetchComTimeout(
    '/api/transcribe',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64, apiKey }),
      signal,
    },
    timeoutMs,
    fetchImpl
  );
  return { text: String(json?.text || '').trim(), latencyMs: Date.now() - t0, engine: 'GROQ-STT' };
}

export function createLocalWhisperLoader(log = () => {}) {
  let pipelineInstance = null;
  let loadingPromise = null;

  return {
    isReady: () => Boolean(pipelineInstance),
    isLoading: () => Boolean(loadingPromise),
    async load() {
      if (pipelineInstance) return pipelineInstance;
      if (loadingPromise) return loadingPromise;
      loadingPromise = (async () => {
        try {
          const { pipeline, env } = await import(PINNED_TRANSFORMERS_CDN);
          env.allowLocalModels = false;
          pipelineInstance = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny', {
            dtype: 'q8',
          });
          log('WHISPER', 'Whisper-tiny PT-BR carregado (versão fixa 3.4.2).', 'info');
          return pipelineInstance;
        } finally {
          loadingPromise = null;
        }
      })();
      return loadingPromise;
    },
    async transcribe(chunksOrSamples, sampleRate = 16000) {
      if (!pipelineInstance) return { text: '', latencyMs: 0, engine: 'WHISPER' };
      const merged = Array.isArray(chunksOrSamples) ? mergeFloat32Chunks(chunksOrSamples) : chunksOrSamples;
      const audio16k = downsampleTo16k(merged, sampleRate);
      const t0 = Date.now();
      const out = await pipelineInstance(audio16k, {
        language: 'portuguese',
        task: 'transcribe',
      });
      return { text: String(out?.text || '').trim(), latencyMs: Date.now() - t0, engine: 'WHISPER' };
    },
  };
}
