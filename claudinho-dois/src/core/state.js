// Máquina de estados centralizada com controle de geração, cancelamento e observadores.

export const ESTADOS = Object.freeze({
  IDLE: 'idle',
  SLEEPING: 'sleeping',
  LISTENING: 'listening',
  RECORDING: 'recording',
  TRANSCRIBING: 'transcribing',
  THINKING: 'thinking',
  SPEAKING: 'speaking',
  INTERRUPTED: 'interrupted',
  RECONNECTING: 'reconnecting',
  ERROR: 'error',
});

const VALID_STATES = new Set(Object.values(ESTADOS));

export class ConversationState {
  constructor(initialState = ESTADOS.IDLE) {
    if (!VALID_STATES.has(initialState)) {
      throw new Error('Estado inválido');
    }
    this.state = initialState;
    this.previousState = initialState;
    this.generation = 0;
    this.controller = null;
    this.listeners = new Set();
    this.changedAt = Date.now();
    this.lastError = null;
  }

  get() {
    return this.state;
  }

  set(next, meta = null) {
    if (!VALID_STATES.has(next)) {
      throw new Error('Estado inválido');
    }
    const prev = this.state;
    this.previousState = prev;
    this.state = next;
    this.changedAt = Date.now();
    if (next === ESTADOS.ERROR && meta) {
      this.lastError = meta;
    } else if (next !== ESTADOS.ERROR) {
      this.lastError = null;
    }
    for (const listener of this.listeners) {
      try {
        listener(next, prev, meta);
      } catch (_) {}
    }
    return next;
  }

  subscribe(listener) {
    if (typeof listener !== 'function') return () => {};
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  startOperation() {
    this.cancelOperation();
    this.controller = new AbortController();
    return {
      id: this.generation,
      signal: this.controller.signal,
    };
  }

  cancelOperation() {
    this.generation++;
    if (this.controller) {
      try {
        this.controller.abort();
      } catch (_) {}
    }
    this.controller = null;
    return this.generation;
  }

  isCurrent(id) {
    return id === this.generation;
  }

  isBusyForReload() {
    return (
      this.state === ESTADOS.RECORDING ||
      this.state === ESTADOS.TRANSCRIBING ||
      this.state === ESTADOS.THINKING ||
      this.state === ESTADOS.SPEAKING
    );
  }
}
