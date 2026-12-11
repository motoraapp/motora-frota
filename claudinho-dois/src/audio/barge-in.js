// Detecção honesta de interrupção por voz (barge-in) com validação real de AEC.
// Nunca promete full-duplex sem AEC confirmado; ignora a própria voz reproduzida pelo Claudinho.

const INTERRUPT_KEYWORDS = /\b(para|pare|calma|espera|espere|chega|sil[eê]ncio|silencio|claudinho\s+para|interrompe|interromper|cancela|cancelar|oi\s+claudinho)\b/i;

export class BargeInController {
  constructor(options = {}) {
    this.enabled = options.enabled ?? true;
    this.aecConfirmed = Boolean(options.aecConfirmed);
    this.isIOS = Boolean(options.isIOS);
    this.minSpeechMs = options.minSpeechMs ?? 280;
    this.echoSafetyMultiplier = options.echoSafetyMultiplier ?? 3.2;
    this.minRmsDuringPlayback = options.minRmsDuringPlayback ?? 0.045;
    this.graceMsAfterStart = options.graceMsAfterStart ?? 380;
    this.onInterrupt = options.onInterrupt || (() => {});

    this.speaking = false;
    this.speakingStartedAt = 0;
    this.sustainedMs = 0;
    this.echoBaseline = 0.012;
    this.triggered = false;
  }

  getCapability() {
    if (!this.enabled) return 'disabled';
    if (this.isIOS) return 'touch-only'; // iOS pausa o mic durante fala para evitar roteamento para auricular
    if (this.aecConfirmed) return 'aec-voice';
    return 'keyword-or-touch';
  }

  setAecConfirmed(confirmed) {
    this.aecConfirmed = Boolean(confirmed);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
  }

  onSpeechStart(noiseFloor = 0.006, now = Date.now()) {
    this.speaking = true;
    this.speakingStartedAt = now;
    this.sustainedMs = 0;
    this.triggered = false;
    this.echoBaseline = Math.max(0.008, noiseFloor);
  }

  onSpeechEnd() {
    this.speaking = false;
    this.sustainedMs = 0;
    this.triggered = false;
  }

  // Analisa quadros de áudio durante a reprodução SOMENTE quando AEC foi confirmado pelo navegador
  analyzeDuringPlayback(samples, frameMs, now = Date.now()) {
    if (!this.speaking || this.triggered || this.getCapability() !== 'aec-voice') {
      return { triggered: false };
    }
    if (!samples?.length) return { triggered: false };

    let sum = 0;
    for (let i = 0; i < samples.length; i++) {
      sum += samples[i] * samples[i];
    }
    const rms = Math.sqrt(sum / samples.length);

    // Janela inicial de acomodação do AEC (evita detectar o primeiro instante da própria voz)
    if (now - this.speakingStartedAt < this.graceMsAfterStart) {
      this.echoBaseline = this.echoBaseline * 0.75 + rms * 0.25;
      return { triggered: false, rms, calibrating: true };
    }

    const threshold = Math.max(this.minRmsDuringPlayback, this.echoBaseline * this.echoSafetyMultiplier);
    if (rms > threshold) {
      this.sustainedMs += frameMs;
      if (this.sustainedMs >= this.minSpeechMs) {
        this.triggered = true;
        this.onInterrupt({ reason: 'voice-aec', rms, threshold });
        return { triggered: true, rms, threshold };
      }
      return { triggered: false, rms, threshold, candidate: true };
    }

    // Atualiza baseline de eco residual suavemente quando abaixo do limiar de interrupção
    this.sustainedMs = Math.max(0, this.sustainedMs - frameMs * 1.5);
    this.echoBaseline = Math.min(0.05, this.echoBaseline * 0.96 + rms * 0.04);
    return { triggered: false, rms, threshold };
  }

  // Alternativa segura quando AEC não é confiável: palavra explícita de interrupção reconhecida localmente
  checkKeywordInterrupt(transcript) {
    if (!this.speaking || this.triggered || !this.enabled) return false;
    const text = String(transcript || '').trim();
    if (!text) return false;
    if (INTERRUPT_KEYWORDS.test(text)) {
      this.triggered = true;
      this.onInterrupt({ reason: 'keyword', text });
      return true;
    }
    return false;
  }
}
