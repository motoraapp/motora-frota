// Gerenciador de microfone com AudioWorklet (fallback ScriptProcessorNode), monitoramento real de saúde,
// reconexão progressiva com limites e gestão limpa de recursos/WakeLock para funcionamento 24h.

import { backoffComJitter } from '../core/network.js';
import { isIOSDevice } from '../core/config.js';

export class MicrophoneManager {
  constructor({
    workletUrl = './src/audio/vad-worklet.js',
    onFrame = null,
    onHealthChange = null,
    onError = null,
    log = () => {},
  } = {}) {
    this.workletUrl = workletUrl;
    this.onFrame = onFrame;
    this.onHealthChange = onHealthChange;
    this.onError = onError;
    this.log = log;

    this.audioCtx = null;
    this.stream = null;
    this.sourceNode = null;
    this.analyser = null;
    this.captureNode = null;
    this.silentGain = null;
    this.captureMode = 'none'; // 'worklet' | 'script-processor' | 'none'
    this.workletLoaded = false;

    this.healthy = false;
    this.aecEnabled = false;
    this.noiseSuppressionEnabled = false;
    this.sampleRate = 16000;
    this.lastFrameAt = 0;

    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 6;
    this.reconnectTimer = null;
    this.healthTimer = null;
    this.wantActive = false;
    this.pausedForIosSpeech = false;

    this.wakeLock = null;
    this.isIOS = isIOSDevice();
  }

  ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx || this.audioCtx.state === 'closed') {
      this.audioCtx = new AudioCtx();
      this.workletLoaded = false;
      this.audioCtx.onstatechange = () => {
        if (this.wantActive && this.audioCtx && this.audioCtx.state === 'suspended' && !this.pausedForIosSpeech) {
          this.audioCtx.resume().catch(() => {});
        }
      };
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  setAudioSession(type) {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== type) {
        navigator.audioSession.type = type;
      }
    } catch (_) {}
  }

  async requestWakeLock() {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return false;
    try {
      if (this.wakeLock && !this.wakeLock.released) return true;
      this.wakeLock = await navigator.wakeLock.request('screen');
      this.wakeLock.addEventListener('release', () => {
        this.wakeLock = null;
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  async releaseWakeLock() {
    try {
      if (this.wakeLock) {
        await this.wakeLock.release();
        this.wakeLock = null;
      }
    } catch (_) {
      this.wakeLock = null;
    }
  }

  async start() {
    this.wantActive = true;
    this.pausedForIosSpeech = false;
    this._clearReconnectTimer();

    if (this.isStreamAlive() && this.captureNode) {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume().catch(() => {});
      }
      this._setHealthy(true, 'ativo');
      return true;
    }

    this.setAudioSession('auto');
    const ctx = this.ensureAudioContext();
    if (!ctx) {
      this._setHealthy(false, 'AudioContext indisponível');
      return false;
    }

    if (!navigator?.mediaDevices?.getUserMedia) {
      this._setHealthy(false, 'Microfone indisponível neste navegador');
      return false;
    }

    // Solicita AEC + supressão de ruído + AGC; cai para { audio: true } em aparelhos antigos
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      });
    } catch (err) {
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        this.wantActive = false;
        this._setHealthy(false, 'Permissão de microfone negada');
        this.onError?.(err, { permanent: true });
        return false;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (err2) {
        this._setHealthy(false, `Falha ao abrir microfone: ${err2.message}`);
        this.onError?.(err2, { permanent: err2?.name === 'NotAllowedError' });
        return false;
      }
    }

    this._teardownGraphOnly();
    this.stream = stream;
    this.sampleRate = ctx.sampleRate || 16000;

    const track = stream.getAudioTracks()[0];
    if (track) {
      const settings = typeof track.getSettings === 'function' ? track.getSettings() : {};
      this.aecEnabled = settings.echoCancellation === true;
      this.noiseSuppressionEnabled = settings.noiseSuppression === true;
      track.onended = () => {
        if (!this.pausedForIosSpeech && this.wantActive) {
          this.log('ES7210', 'Conexão com microfone perdida (track ended); tentando reconectar...', 'warn');
          this._setHealthy(false, 'microfone desconectado');
          this.scheduleReconnect();
        }
      };
      track.onmute = () => {
        if (!this.pausedForIosSpeech && this.wantActive) {
          this.log('ES7210', 'Microfone silenciado pelo sistema.', 'warn');
          this._setHealthy(false, 'microfone mudo');
        }
      };
      track.onunmute = () => {
        if (this.wantActive && !this.pausedForIosSpeech) {
          this._setHealthy(true, 'microfone restaurado');
        }
      };
    }

    this.sourceNode = ctx.createMediaStreamSource(stream);
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 128;
    this.sourceNode.connect(this.analyser);

    await this._attachCaptureProcessor(ctx);

    this.reconnectAttempts = 0;
    this.lastFrameAt = Date.now();
    this._setHealthy(true, `captura ${this.captureMode} (AEC=${this.aecEnabled ? 'on' : 'off'})`);
    this._startHealthWatchdog();
    this.log(
      'ES7210',
      `Microfone ativo (${this.captureMode}, ${this.sampleRate}Hz, AEC=${this.aecEnabled ? 'sim' : 'não'})`,
      'info'
    );
    return true;
  }

  async _attachCaptureProcessor(ctx) {
    this.silentGain = ctx.createGain();
    this.silentGain.gain.value = 0;
    this.silentGain.connect(ctx.destination);

    // 1. Tenta AudioWorklet primeiro (moderno, fora da main thread)
    if (ctx.audioWorklet && typeof AudioWorkletNode !== 'undefined') {
      try {
        if (!this.workletLoaded) {
          await ctx.audioWorklet.addModule(this.workletUrl);
          this.workletLoaded = true;
        }
        const frameSize = 1024;
        const frameMs = (frameSize / this.sampleRate) * 1000;
        const workletNode = new AudioWorkletNode(ctx, 'claudinho-vad-processor', {
          numberOfInputs: 1,
          numberOfOutputs: 1,
          channelCount: 1,
          processorOptions: { frameSize },
        });
        workletNode.port.onmessage = (ev) => {
          this.lastFrameAt = Date.now();
          if (this.onFrame && ev.data) {
            this.onFrame(ev.data, frameMs, this.sampleRate);
          }
        };
        this.sourceNode.connect(workletNode);
        workletNode.connect(this.silentGain);
        this.captureNode = workletNode;
        this.captureMode = 'worklet';
        return;
      } catch (err) {
        this.log('ES7210', `AudioWorklet indisponível (${err.message}); usando ScriptProcessorNode.`, 'sys');
      }
    }

    // 2. Fallback compatível com navegadores antigos (Galaxy J7 Prime / Safari antigo)
    const bufferSize = 2048;
    const frameMs = (bufferSize / this.sampleRate) * 1000;
    const proc = ctx.createScriptProcessor(bufferSize, 1, 1);
    proc.onaudioprocess = (e) => {
      this.lastFrameAt = Date.now();
      if (this.onFrame) {
        const ch0 = e.inputBuffer.getChannelData(0);
        this.onFrame(ch0, frameMs, this.sampleRate);
      }
    };
    this.sourceNode.connect(proc);
    proc.connect(this.silentGain);
    this.captureNode = proc;
    this.captureMode = 'script-processor';
  }

  // No iPhone, pausamos a captura durante a fala para o iOS não rotear o áudio para o alto-falante de ligação
  pauseForIOSSpeech() {
    if (!this.isIOS || !this.stream) return false;
    this.pausedForIosSpeech = true;
    this._teardownGraphOnly();
    return true;
  }

  async resumeAfterIOSSpeech() {
    if (!this.pausedForIosSpeech) return true;
    this.pausedForIosSpeech = false;
    if (!this.wantActive) return false;
    this.setAudioSession('auto');
    return this.start();
  }

  isStreamAlive() {
    if (!this.stream) return false;
    const tracks = this.stream.getAudioTracks();
    return tracks.length > 0 && tracks[0].readyState === 'live' && !tracks[0].muted;
  }

  scheduleReconnect() {
    if (!this.wantActive || this.reconnectTimer) return;
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this._setHealthy(false, 'limite de reconexões atingido');
      this.log('ES7210', 'Limite de reconexões do microfone atingido. Toque para reativar.', 'err');
      this.onError?.(new Error('Limite de reconexões do microfone'), { permanent: false, maxReached: true });
      return;
    }
    this.reconnectAttempts++;
    const delay = backoffComJitter(this.reconnectAttempts, 1000, 20000);
    this.log('ES7210', `Reconectando microfone (tentativa ${this.reconnectAttempts}/${this.maxReconnectAttempts}) em ${Math.round(delay / 1000)}s...`, 'warn');
    this.reconnectTimer = setTimeout(async () => {
      this.reconnectTimer = null;
      if (!this.wantActive || this.pausedForIosSpeech) return;
      const ok = await this.start();
      if (!ok && this.wantActive) this.scheduleReconnect();
    }, delay);
  }

  _startHealthWatchdog() {
    this._stopHealthWatchdog();
    this.healthTimer = setInterval(() => {
      if (!this.wantActive || this.pausedForIosSpeech) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      const alive = this.isStreamAlive();
      const stale = this.lastFrameAt > 0 && Date.now() - this.lastFrameAt > 8000;
      if (!alive || stale) {
        this.log('ES7210', `Saúde do microfone degradada (alive=${alive}, stale=${stale}); reconectando...`, 'warn');
        this._setHealthy(false, 'stream inativo');
        this._teardownGraphOnly();
        this.scheduleReconnect();
      }
    }, 5000);
  }

  _stopHealthWatchdog() {
    if (this.healthTimer) {
      clearInterval(this.healthTimer);
      this.healthTimer = null;
    }
  }

  _clearReconnectTimer() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  _teardownGraphOnly() {
    if (this.captureNode) {
      try {
        if (this.captureNode.port) this.captureNode.port.onmessage = null;
        if ('onaudioprocess' in this.captureNode) this.captureNode.onaudioprocess = null;
        this.captureNode.disconnect();
      } catch (_) {}
      this.captureNode = null;
    }
    if (this.silentGain) {
      try { this.silentGain.disconnect(); } catch (_) {}
      this.silentGain = null;
    }
    if (this.sourceNode) {
      try { this.sourceNode.disconnect(); } catch (_) {}
      this.sourceNode = null;
    }
    if (this.stream) {
      try {
        this.stream.getTracks().forEach((t) => {
          t.onended = null;
          t.onmute = null;
          t.onunmute = null;
          t.stop();
        });
      } catch (_) {}
      this.stream = null;
    }
    this.captureMode = 'none';
  }

  _setHealthy(isOk, reason) {
    const changed = this.healthy !== isOk;
    this.healthy = isOk;
    if (changed || !isOk) {
      this.onHealthChange?.({ healthy: isOk, reason, aecEnabled: this.aecEnabled, captureMode: this.captureMode });
    }
  }

  stop() {
    this.wantActive = false;
    this.pausedForIosSpeech = false;
    this._clearReconnectTimer();
    this._stopHealthWatchdog();
    this._teardownGraphOnly();
    this._setHealthy(false, 'parado');
  }

  destroy() {
    this.stop();
    this.releaseWakeLock();
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      try { this.audioCtx.close(); } catch (_) {}
    }
    this.audioCtx = null;
    this.analyser = null;
  }
}
