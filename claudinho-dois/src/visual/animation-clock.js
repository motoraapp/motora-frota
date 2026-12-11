// Loop central de renderização baseado em tempo real decorrido (deltaTime) e FPS adaptativo.
// Nunca depende da taxa de atualização fixa da tela (30 / 60 / 120 Hz) e suspende em segundo plano.

export class AnimationClock {
  constructor(render, getFPS) {
    this.render = render;
    this.getFPS = getFPS;
    this.running = false;
    this.enabled = false;
    this.frame = null;
    this.lastRender = null;
    this.elapsed = 0;
    this.measuredFps = 0;
    this.tick = this.tick.bind(this);
    this.onVisibility = this.onVisibility.bind(this);

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', this.onVisibility);
    }
  }

  start() {
    this.enabled = true;
    this.resume();
  }

  resume() {
    if (
      this.running ||
      !this.enabled ||
      (typeof document !== 'undefined' && document.hidden)
    ) {
      return;
    }

    this.running = true;
    this.lastRender = null;
    this.frame = requestAnimationFrame(this.tick);
  }

  tick(now) {
    if (!this.running) return;

    this.frame = requestAnimationFrame(this.tick);

    if (typeof document !== 'undefined' && document.hidden) return;

    const requested = Number(this.getFPS ? this.getFPS() : 30);
    const fps = Number.isFinite(requested)
      ? Math.max(10, Math.min(60, requested))
      : 30;

    const interval = 1000 / fps;

    if (this.lastRender === null) {
      this.lastRender = now;
      this.render({
        time: this.elapsed,
        dt: 0,
        fps,
        measuredFps: this.measuredFps || fps,
      });
      return;
    }

    const passed = now - this.lastRender;
    if (passed < interval - 1) return;

    // Limita deltaTime após voltar de segundo plano ou travamento momentâneo
    const dt = Math.min(Math.max(0, passed / 1000), 0.15);
    const instantFps = passed > 0 ? 1000 / passed : fps;
    this.measuredFps = this.measuredFps > 0
      ? this.measuredFps * 0.85 + instantFps * 0.15
      : instantFps;

    this.lastRender = now;
    this.elapsed += dt;

    this.render({
      time: this.elapsed,
      dt,
      fps,
      measuredFps: this.measuredFps,
    });
  }

  onVisibility() {
    if (typeof document !== 'undefined' && document.hidden) {
      this.pause();
    } else if (this.enabled) {
      this.resume();
    }
  }

  pause() {
    this.running = false;
    this.lastRender = null;

    if (this.frame !== null) {
      cancelAnimationFrame(this.frame);
    }
    this.frame = null;
  }

  stop() {
    this.enabled = false;
    this.pause();
  }

  destroy() {
    this.stop();
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', this.onVisibility);
    }
  }
}

export function smooth(current, target, speed, dt) {
  if (!Number.isFinite(dt) || dt <= 0) return current;
  return current + (target - current) * (1 - Math.exp(-speed * dt));
}

export function easeInOut(t) {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}
