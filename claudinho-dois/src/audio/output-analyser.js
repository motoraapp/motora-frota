// Analisador do áudio REPRODUZIDO (voz do Claudinho), para os olhinhos acompanharem a fala real.
//
// Cuidados:
// - Um único AudioContext e um único MediaElementAudioSourceNode para o mesmo <audio> (criar dois quebra).
// - Contexto próprio, separado do microfone: o microfone fecha o contexto dele ao parar, e isso
//   silenciaria a voz se ela passasse por lá.
// - Só liga o elemento ao grafo com o contexto RODANDO; ligado com contexto suspenso, a voz ficaria muda.
// - iPhone/iPad: não liga (o Safari pode silenciar o <audio> roteado pelo Web Audio). Os olhos usam o
//   movimento discreto de reserva.

export class OutputAnalyser {
  constructor({ audio, isIOS = false, log = () => {}, AudioCtx = null } = {}) {
    this.audio = audio || null;
    this.isIOS = isIOS;
    this.log = log;
    this.AudioCtx = AudioCtx || (typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null);
    this.ctx = null;
    this.source = null;
    this.analyser = null;
    this.disabled = !this.audio || this.isIOS || !this.AudioCtx;
  }

  // Chamar em gesto do usuário (toque/clique) e no início de cada fala.
  ensure() {
    if (this.disabled) return null;
    try {
      if (!this.ctx) this.ctx = new this.AudioCtx();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().then(() => this._connect()).catch(() => {});
      }
      this._connect();
    } catch (err) {
      this.disabled = true;
      this.log('ES8311', `Sincronia dos olhos com a voz indisponível (${err.message}).`, 'warn');
    }
    return this.analyser;
  }

  _connect() {
    if (this.source || !this.ctx || this.ctx.state !== 'running') return;
    const source = this.ctx.createMediaElementSource(this.audio);
    const analyser = this.ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.2;
    source.connect(analyser);
    analyser.connect(this.ctx.destination);
    this.source = source;
    this.analyser = analyser;
  }

  // Devolve o analisador só quando ele realmente está recebendo o áudio.
  get() {
    if (!this.analyser || !this.ctx) return null;
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
      return null;
    }
    return this.analyser;
  }
}
