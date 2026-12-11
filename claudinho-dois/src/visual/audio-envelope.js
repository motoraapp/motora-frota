// Extrator de envelope de áudio real conectado à saída reproduzida (AnalyserNode),
// sem alocar arrays por frame e com fallback seguro para navegadores sem getFloatTimeDomainData.

export class AudioEnvelope {
  constructor(analyser = null) {
    this.analyser = analyser;
    this.buffer = analyser ? new Float32Array(analyser.fftSize) : null;
    this.byteBuffer = null;
    this.level = 0;
  }

  setAnalyser(analyser) {
    if (this.analyser === analyser) return;
    this.analyser = analyser;
    this.buffer = analyser ? new Float32Array(analyser.fftSize) : null;
    this.byteBuffer = null;
  }

  update(dt) {
    if (!this.analyser) {
      this.level = 0;
      return 0;
    }

    const fftSize = this.analyser.fftSize || 256;
    let sum = 0;

    if (typeof this.analyser.getFloatTimeDomainData === 'function') {
      if (!this.buffer || this.buffer.length !== fftSize) {
        this.buffer = new Float32Array(fftSize);
      }
      this.analyser.getFloatTimeDomainData(this.buffer);
      for (let i = 0; i < this.buffer.length; i++) {
        const s = this.buffer[i];
        sum += s * s;
      }
    } else if (typeof this.analyser.getByteTimeDomainData === 'function') {
      if (!this.byteBuffer || this.byteBuffer.length !== fftSize) {
        this.byteBuffer = new Uint8Array(fftSize);
      }
      this.analyser.getByteTimeDomainData(this.byteBuffer);
      for (let i = 0; i < this.byteBuffer.length; i++) {
        const s = (this.byteBuffer[i] - 128) / 128;
        sum += s * s;
      }
    } else {
      return this.level;
    }

    const rms = Math.sqrt(sum / fftSize);
    const target = Math.max(0, Math.min(1, (rms - 0.008) * 6));
    const speed = target > this.level ? 22 : 9;
    const safeDt = Math.max(0, Math.min(dt || 0.016, 0.15));

    this.level += (target - this.level) * (1 - Math.exp(-speed * safeDt));
    return this.level;
  }

  reset() {
    this.level = 0;
  }
}
