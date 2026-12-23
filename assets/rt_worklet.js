/* RealTake: ดูดเสียงไมค์แบบไม่บีบอัด ส่งเป็นก้อน 2048 ตัวอย่าง */
class RtCap extends AudioWorkletProcessor { constructor() { super(); this.b = new Float32Array(2048); this.n = 0; this.t = 0; } process(i) { const x = i[0] && i[0][0]; if (x) for (let k = 0; k < x.length; k++) { if (!this.n) this.t = currentTime + k / sampleRate; this.b[this.n++] = x[k]; if (this.n === 2048) { this.port.postMessage([this.t, this.b]); this.b = new Float32Array(2048); this.n = 0; } } return true; } }
registerProcessor('rt-cap', RtCap);
