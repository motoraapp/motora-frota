// Controlador de piscadas simples e duplas independente da taxa de atualização (FPS).

export class BlinkController {
  constructor() {
    this.startedAt = null;
    this.nextBlink = 2.5 + Math.random() * 2;
    this.doubleBlink = false;
    this.duration = 0.18;
  }

  update(time, enabled = true) {
    if (!enabled) {
      this.startedAt = null;
      this.doubleBlink = false;
      this.nextBlink = time + 1.5;
      return 0;
    }

    if (this.startedAt === null && time >= this.nextBlink) {
      this.startedAt = time;
      this.duration = 0.14 + Math.random() * 0.08;
      this.doubleBlink = Math.random() < 0.15;
    }

    if (this.startedAt === null) return 0;

    const p = (time - this.startedAt) / this.duration;

    if (p >= 1) {
      this.startedAt = null;
      if (this.doubleBlink) {
        this.nextBlink = time + 0.12;
        this.doubleBlink = false;
      } else {
        this.nextBlink = time + 2.5 + Math.random() * 3.5;
      }
      return 0;
    }

    if (p < 0.38) {
      return Math.sin(((p / 0.38) * Math.PI) / 2);
    }

    const opening = (p - 0.38) / 0.62;
    return Math.cos((opening * Math.PI) / 2);
  }

  reset(time = 0) {
    this.startedAt = null;
    this.doubleBlink = false;
    this.nextBlink = time + 2;
  }
}
