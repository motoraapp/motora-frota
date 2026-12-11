// Detecção adaptativa de atividade vocal (VAD) com piso de ruído dinâmico,
// pré-buffer (evita cortar início de palavras) e silêncio adaptativo (sem corte rígido em 12s).

export class AdaptiveVAD {
  constructor(options = {}) {
    this.noiseFloor = options.initialNoiseFloor ?? 0.005;
    this.minThreshold = options.minThreshold ?? 0.008;
    this.noiseMultiplier = options.noiseMultiplier ?? 3.0;
    this.minSpeechStartMs = options.minSpeechStartMs ?? 120;
    this.shortSilenceMs = options.shortSilenceMs ?? 900;
    this.mediumSilenceMs = options.mediumSilenceMs ?? 1300;
    this.longSilenceMs = options.longSilenceMs ?? 1600;
    this.maxUtteranceMs = options.maxUtteranceMs ?? 45000; // teto generoso de segurança (nunca 12s rígido)
    this.preBufferMaxMs = options.preBufferMaxMs ?? 320;
    this.tailKeepMs = options.tailKeepMs ?? 180;

    this.speech = false;
    this.silenceMs = 0;
    this.speechMs = 0;
    this.utteranceMs = 0;
    this.candidateFrames = [];
    this.preBuffer = [];
    this.preBufferMs = 0;
    this.speechChunks = [];
    this.trailingSilentFrames = 0;
  }

  getThreshold() {
    return Math.max(this.minThreshold, this.noiseFloor * this.noiseMultiplier);
  }

  analyze(samples, frameMs) {
    if (!samples?.length) {
      return { event: 'idle', rms: 0, threshold: this.getThreshold() };
    }

    let sum = 0;
    for (let i = 0; i < samples.length; i++) {
      const value = samples[i];
      sum += value * value;
    }
    const rms = Math.sqrt(sum / samples.length);
    const threshold = this.getThreshold();
    const voice = rms > threshold;

    // Atualiza piso de ruído ambiente apenas quando em silêncio real
    if (!voice && !this.speech) {
      this.noiseFloor = Math.min(0.08, Math.max(0.001, this.noiseFloor * 0.98 + rms * 0.02));
      this._pushPreBuffer(samples, frameMs);
    }

    if (voice) {
      this.silenceMs = 0;
      this.trailingSilentFrames = 0;
      this.speechMs += frameMs;

      if (!this.speech) {
        this.candidateFrames.push(new Float32Array(samples));
        if (this.speechMs >= this.minSpeechStartMs) {
          this.speech = true;
          this.utteranceMs = this.speechMs;
          // Inclui o pré-buffer antes dos quadros candidatos para não perder a primeira sílaba
          this.speechChunks = [
            ...this.preBuffer.map((item) => item.samples),
            ...this.candidateFrames,
          ];
          this.candidateFrames = [];
          this.preBuffer = [];
          this.preBufferMs = 0;
          return { event: 'speech-start', rms, threshold, noiseFloor: this.noiseFloor };
        }
        return { event: 'candidate', rms, threshold, noiseFloor: this.noiseFloor };
      }

      this.utteranceMs += frameMs;
      this.speechChunks.push(new Float32Array(samples));

      if (this.utteranceMs >= this.maxUtteranceMs) {
        const audio = this._flushCaptured(frameMs);
        this.reset();
        return { event: 'speech-end', rms, threshold, audio, reason: 'max-duration' };
      }

      return { event: 'speech', rms, threshold, noiseFloor: this.noiseFloor };
    }

    if (this.speech) {
      this.silenceMs += frameMs;
      this.utteranceMs += frameMs;
      this.trailingSilentFrames++;
      this.speechChunks.push(new Float32Array(samples));

      const endThreshold = this.speechMs > 10000
        ? this.longSilenceMs
        : this.speechMs > 4000
          ? this.mediumSilenceMs
          : this.shortSilenceMs;

      if (this.silenceMs >= endThreshold) {
        const audio = this._flushCaptured(frameMs);
        this.reset();
        return { event: 'speech-end', rms, threshold, audio, reason: 'silence' };
      }
      return { event: 'pause', rms, threshold, silenceMs: this.silenceMs, endThreshold };
    }

    // Falso alarme curto abaixo de minSpeechStartMs: descarta candidatos
    if (this.candidateFrames.length) {
      for (const f of this.candidateFrames) this._pushPreBuffer(f, frameMs);
      this.candidateFrames = [];
    }
    this.speechMs = 0;
    return { event: 'idle', rms, threshold, noiseFloor: this.noiseFloor };
  }

  _pushPreBuffer(samples, frameMs) {
    this.preBuffer.push({ samples: new Float32Array(samples), frameMs });
    this.preBufferMs += frameMs;
    while (this.preBuffer.length > 1 && this.preBufferMs > this.preBufferMaxMs) {
      const removed = this.preBuffer.shift();
      this.preBufferMs -= removed.frameMs;
    }
  }

  _flushCaptured(frameMs) {
    const keepSilent = Math.max(1, Math.ceil(this.tailKeepMs / Math.max(10, frameMs)));
    const trimCount = Math.max(0, this.trailingSilentFrames - keepSilent);
    const chunks = trimCount > 0
      ? this.speechChunks.slice(0, Math.max(1, this.speechChunks.length - trimCount))
      : this.speechChunks.slice();
    return chunks;
  }

  reset() {
    this.speech = false;
    this.silenceMs = 0;
    this.speechMs = 0;
    this.utteranceMs = 0;
    this.candidateFrames = [];
    this.speechChunks = [];
    this.trailingSilentFrames = 0;
  }

  clearAll() {
    this.reset();
    this.preBuffer = [];
    this.preBufferMs = 0;
  }
}

export function mergeFloat32Chunks(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const merged = new Float32Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.length;
  }
  return merged;
}

export function downsampleTo16k(float32Array, inputRate) {
  if (!inputRate || inputRate === 16000) return float32Array;
  const ratio = inputRate / 16000;
  const newLen = Math.max(1, Math.round(float32Array.length / ratio));
  const result = new Float32Array(newLen);
  for (let i = 0; i < newLen; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(float32Array.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let j = start; j < end; j++) sum += float32Array[j];
    result[i] = sum / Math.max(1, end - start);
  }
  return result;
}

export function encodeWav16kBytes(float32Samples) {
  const numSamples = float32Samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (off, s) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 16000, true);
  view.setUint32(28, 32000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, float32Samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }
  return new Uint8Array(buffer);
}

export function encodeWav16kBase64(float32Samples) {
  const bytes = encodeWav16kBytes(float32Samples);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
