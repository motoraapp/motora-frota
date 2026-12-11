// AudioWorkletProcessor para captura PCM sem bloquear a thread principal (fallback automático para ScriptProcessorNode).

class ClaudinhoVadProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const targetSamples = (options && options.processorOptions && options.processorOptions.frameSize) || 1024;
    this.frameSize = Math.max(256, Math.min(4096, targetSamples));
    this.buffer = new Float32Array(this.frameSize);
    this.offset = 0;
  }

  process(inputs) {
    const input = inputs && inputs[0] && inputs[0][0];
    if (!input || !input.length) return true;

    let idx = 0;
    while (idx < input.length) {
      const space = this.frameSize - this.offset;
      const toCopy = Math.min(space, input.length - idx);
      this.buffer.set(input.subarray(idx, idx + toCopy), this.offset);
      this.offset += toCopy;
      idx += toCopy;

      if (this.offset >= this.frameSize) {
        const out = this.buffer;
        this.port.postMessage(out, [out.buffer]);
        this.buffer = new Float32Array(this.frameSize);
        this.offset = 0;
      }
    }
    return true;
  }
}

registerProcessor('claudinho-vad-processor', ClaudinhoVadProcessor);
