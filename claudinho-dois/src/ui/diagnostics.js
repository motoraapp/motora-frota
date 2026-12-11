// Logger serial UART0 com redação automática de segredos, limite de linhas no DOM (zero vazamento 24h)
// e painel de diagnóstico de latência / saúde do microfone.

import { redactSecrets } from '../core/config.js';

const MAX_LOG_LINES = 250;

export class DiagnosticsManager {
  constructor({ serialOutput, statusSummaryEl } = {}) {
    this.serialOutput = serialOutput || null;
    this.statusSummaryEl = statusSummaryEl || null;
    this.metrics = {
      sttMs: 0,
      firstTokenMs: 0,
      firstAudioMs: 0,
      micHealthy: false,
      captureMode: 'none',
      bargeInCapability: 'disabled',
      voiceEngine: 'pt-BR-AntonioNeural',
      memVersion: 0,
    };
  }

  log(tag, msg, level = 'info') {
    const safeMsg = redactSecrets(msg);
    const t = typeof performance !== 'undefined' ? Math.floor(performance.now()) : Date.now();
    const prefix = level === 'err' ? 'E' : level === 'warn' ? 'W' : 'I';

    if (this.serialOutput) {
      const line = document.createElement('div');
      line.className = `log-${level}`;
      line.textContent = `${prefix} (${t}) ${tag}: ${safeMsg}`;
      this.serialOutput.appendChild(line);

      // Mantém limite fixo de nós no DOM para funcionamento contínuo 24h sem vazamento de memória
      while (this.serialOutput.childElementCount > MAX_LOG_LINES) {
        this.serialOutput.removeChild(this.serialOutput.firstElementChild);
      }
      this.serialOutput.scrollTop = this.serialOutput.scrollHeight;
    }
  }

  clear() {
    if (this.serialOutput) {
      this.serialOutput.innerHTML = '';
    }
  }

  updateMetrics(partial) {
    Object.assign(this.metrics, partial || {});
    if (this.statusSummaryEl) {
      const m = this.metrics;
      const parts = [
        `Mic: ${m.micHealthy ? m.captureMode : 'inativo'}`,
        `Barge-in: ${m.bargeInCapability}`,
        m.sttMs ? `STT ${m.sttMs}ms` : null,
        m.firstTokenMs ? `IA 1ºtok ${m.firstTokenMs}ms` : null,
        m.firstAudioMs ? `Voz ${m.firstAudioMs}ms` : null,
        m.memVersion ? `Mem v${m.memVersion}` : null,
      ].filter(Boolean);
      this.statusSummaryEl.textContent = parts.join(' • ');
    }
  }

  bootSequence() {
    const steps = [
      [0, 'BOOT', 'ESP-ROM:esp32s3-20210327 | Build: Claudinho-v2 (Hardened)', 'sys'],
      [120, 'MEM', 'Octal PSRAM 8MB detected (ESP32-S3R8 @ 240MHz)', 'info'],
      [260, 'AMOLED', 'CO5300 1.75" 466x466 QSPI initialized | CST9217 Touch OK', 'info'],
      [420, 'AUDIO', 'ES7210 Dual-Mic ADC + Adaptive VAD | ES8311 Neural DAC ready', 'info'],
      [580, 'ESP-SR', 'WakeNet9 loaded -> Palavra-chave: "CLAUDINHO"', 'sys'],
      [740, 'SECURITY', 'Autorização determinística e validação estrita de comandos ativos.', 'info'],
      [900, 'CLAUDINHO', 'Claudinho pronto! Pode falar comigo.', 'ai'],
    ];
    steps.forEach(([delay, tag, msg, lvl]) => {
      setTimeout(() => this.log(tag, msg, lvl), delay);
    });
  }
}
