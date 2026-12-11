// Fila de reprodução de voz com pré-carregamento do próximo segmento, watchdog de reprodução,
// compatibilidade com desbloqueio de áudio do iPhone e cancelamento imediato (barge-in).

import { isIOSDevice } from '../core/config.js';
import { limparTextoParaFala, selecionarMelhorVozSistemaPtBR } from './tts.js';

function criarWavSilenciosoUrl() {
  const n = 800;
  const buf = new ArrayBuffer(44 + n * 2);
  const d = new DataView(buf);
  const w = (o, t) => {
    for (let i = 0; i < t.length; i++) d.setUint8(o + i, t.charCodeAt(i));
  };
  w(0, 'RIFF');
  d.setUint32(4, 36 + n * 2, true);
  w(8, 'WAVE');
  w(12, 'fmt ');
  d.setUint32(16, 16, true);
  d.setUint16(20, 1, true);
  d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true);
  d.setUint32(28, 16000, true);
  d.setUint16(32, 2, true);
  d.setUint16(34, 16, true);
  w(36, 'data');
  d.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}

export class SpeechQueue {
  constructor(synthesize, options = {}) {
    this.synthesize = synthesize;
    this.queue = [];
    this.running = false;
    this.generation = 0;
    this.controllers = new Set();
    this.finishPlayback = null;
    this.watchdogTimer = null;

    this.onStart = options.onStart || (() => {});
    this.onEnd = options.onEnd || (() => {});
    this.onFirstAudio = options.onFirstAudio || (() => {});
    this.onFallbackNotice = options.onFallbackNotice || (() => {});
    this.log = options.log || (() => {});
    this.allowSystemFallback = options.allowSystemFallback ?? true;
    this.isIOS = options.isIOS ?? isIOSDevice();

    this.audio = options.audioElement || (typeof Audio !== 'undefined' ? new Audio() : null);
    if (this.audio) {
      this.audio.preload = 'auto';
      if (typeof this.audio.setAttribute === 'function') {
        this.audio.setAttribute('playsinline', '');
      }
    }
    this.iosUnlocked = false;
    this.firstAudioReported = false;
    this.drainWaiters = [];
  }

  unlockMobileAudio() {
    if (!this.audio || this.iosUnlocked) return;
    try {
      const url = criarWavSilenciosoUrl();
      this.audio.src = url;
      const p = this.audio.play();
      const done = () => {
        this.iosUnlocked = true;
        try { URL.revokeObjectURL(url); } catch (_) {}
      };
      if (p && typeof p.then === 'function') {
        p.then(done).catch(() => { try { URL.revokeObjectURL(url); } catch (_) {} });
      } else {
        done();
      }
    } catch (_) {}
  }

  enqueue(text) {
    const clean = limparTextoParaFala(text);
    if (!clean) return;
    const id = this.generation;
    const item = { text: clean, prefetch: null, controller: null };
    this.queue.push(item);
    // Inicia pré-carregamento imediato se houver até 2 itens na fila
    if (this.queue.length <= 2) {
      this._startPrefetch(item, id);
    }
    if (!this.running) {
      this.run();
    }
  }

  whenIdle() {
    if (!this.running && this.queue.length === 0) return Promise.resolve();
    return new Promise((resolve) => this.drainWaiters.push(resolve));
  }

  _resolveDrainWaiters() {
    const list = this.drainWaiters.splice(0, this.drainWaiters.length);
    for (const r of list) {
      try { r(); } catch (_) {}
    }
  }

  _startPrefetch(item, id) {
    if (item.prefetch || id !== this.generation) return;
    const controller = new AbortController();
    item.controller = controller;
    this.controllers.add(controller);
    item.prefetch = Promise.resolve()
      .then(() => this.synthesize(item.text, controller.signal))
      .catch((err) => ({ __error: err }))
      .finally(() => {
        this.controllers.delete(controller);
      });
  }

  async run() {
    if (this.running) return;
    this.running = true;
    this.firstAudioReported = false;
    const id = this.generation;
    this.onStart();

    try {
      while (this.queue.length && id === this.generation) {
        const item = this.queue.shift();
        // Garante que o próximo segmento já está sendo sintetizado em paralelo
        if (this.queue.length > 0) {
          this._startPrefetch(this.queue[0], id);
        }
        if (!item.prefetch) {
          this._startPrefetch(item, id);
        }

        const result = await item.prefetch;
        if (id !== this.generation) break;

        if (result && !result.__error) {
          const blob = result instanceof Blob ? result : result.blob;
          if (blob) {
            if (!this.firstAudioReported) {
              this.firstAudioReported = true;
              this.onFirstAudio(result.engine || 'neural');
            }
            await this.play(blob, item.text, id);
            continue;
          }
        }

        const err = result?.__error;
        if (err && err.name === 'AbortError') break;

        // Não substitui silenciosamente por voz robótica: avisa de forma clara e transparente
        const motivo = err ? err.message : 'Voz neural do Hub não configurada';
        this.log('ES8311', `Voz neural indisponível (${motivo}).`, 'warn');
        this.onFallbackNotice(motivo);

        if (this.allowSystemFallback && typeof window !== 'undefined' && 'speechSynthesis' in window) {
          if (!this.firstAudioReported) {
            this.firstAudioReported = true;
            this.onFirstAudio('system-fallback');
          }
          await this._playSystemSpeech(item.text, id);
        }
      }
    } catch (error) {
      if (error?.name !== 'AbortError') {
        this.log('ES8311', `Falha na reprodução: ${error?.message || error}`, 'err');
      }
    } finally {
      this._clearWatchdog();
      if (id === this.generation) {
        this.running = false;
        this.onEnd();
        this._resolveDrainWaiters();
      }
    }
  }

  play(blob, text = '', expectedGen = this.generation) {
    if (!this.audio) return Promise.resolve();
    return new Promise((resolve, reject) => {
      if (expectedGen !== this.generation) return resolve();
      try {
        if (this.isIOS && typeof navigator !== 'undefined' && navigator.audioSession) {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {}

      const url = typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(blob) : '';
      let finalized = false;

      const finish = (error) => {
        if (finalized) return;
        finalized = true;
        this._clearWatchdog();
        try {
          this.audio.removeEventListener('ended', ended);
          this.audio.removeEventListener('error', failed);
        } catch (_) {}
        if (url) {
          try { URL.revokeObjectURL(url); } catch (_) {}
        }
        this.finishPlayback = null;
        if (error) reject(error);
        else resolve();
      };

      const ended = () => finish();
      const failed = () => finish(new Error('Falha no elemento de áudio'));

      this.finishPlayback = () => finish();

      // Watchdog por segmento: impede travamento definitivo se o evento ended nunca disparar
      const maxMs = Math.max(9000, Math.min(30000, String(text || '').length * 160 + 5000));
      this._clearWatchdog();
      this.watchdogTimer = setTimeout(() => {
        this.log('ES8311', 'Watchdog de reprodução acionado (áudio demorou demais).', 'warn');
        try { this.audio.pause(); } catch (_) {}
        finish();
      }, maxMs);

      this.audio.addEventListener('ended', ended);
      this.audio.addEventListener('error', failed);
      this.audio.volume = 1.0;
      this.audio.src = url;
      const playPromise = this.audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((e) => finish(e));
      }
    });
  }

  _playSystemSpeech(text, expectedGen) {
    return new Promise((resolve) => {
      if (expectedGen !== this.generation) return resolve();
      try {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) synth.cancel();
        if (typeof synth.resume === 'function') synth.resume();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'pt-BR';
        utter.volume = 1.0;
        utter.rate = 1.0;
        utter.pitch = 1.0;
        const voz = selecionarMelhorVozSistemaPtBR(synth);
        if (voz) utter.voice = voz;

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          this._clearWatchdog();
          this.finishPlayback = null;
          resolve();
        };
        this.finishPlayback = () => {
          try { synth.cancel(); } catch (_) {}
          finish();
        };

        const maxMs = Math.max(8000, Math.min(25000, text.length * 140 + 4000));
        this._clearWatchdog();
        this.watchdogTimer = setTimeout(() => {
          try { synth.cancel(); } catch (_) {}
          finish();
        }, maxMs);

        utter.onend = finish;
        utter.onerror = finish;
        synth.speak(utter);
      } catch (_) {
        resolve();
      }
    });
  }

  _clearWatchdog() {
    if (this.watchdogTimer) {
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
  }

  interrupt() {
    this.generation++;
    for (const ctrl of this.controllers) {
      try { ctrl.abort(); } catch (_) {}
    }
    this.controllers.clear();
    this.queue.length = 0;
    this._clearWatchdog();

    if (this.audio) {
      try { this.audio.pause(); } catch (_) {}
    }
    if (this.finishPlayback) {
      try { this.finishPlayback(); } catch (_) {}
      this.finishPlayback = null;
    }
    if (this.audio) {
      try {
        if (typeof this.audio.removeAttribute === 'function') this.audio.removeAttribute('src');
        if (typeof this.audio.load === 'function') this.audio.load();
      } catch (_) {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (_) {}
    }
    const wasRunning = this.running;
    this.running = false;
    if (wasRunning) {
      this.onEnd({ interrupted: true });
    }
    this._resolveDrainWaiters();
  }
}
