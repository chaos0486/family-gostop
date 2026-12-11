/* Web Audio 효과음 — 파일 없이 합성 */
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(v) { muted = !!v; }
export function isMuted() { return muted; }
export function unlock() { ac(); }

function noiseBuffer(audio, seconds = 0.12) {
  const len = Math.floor(audio.sampleRate * seconds);
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  return buf;
}

function tone(freq, dur, type = 'sine', gain = 0.16, delay = 0, slideTo = null) {
  const a = ac();
  if (!a || muted) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/* 패 내는 소리 — 짝! */
export function slap() {
  const a = ac();
  if (!a || muted) return;
  const src = a.createBufferSource();
  src.buffer = noiseBuffer(a, 0.09);
  const bp = a.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1650;
  bp.Q.value = 1.1;
  const g = a.createGain();
  g.gain.value = 0.5;
  src.connect(bp).connect(g).connect(a.destination);
  src.start();
  tone(150, 0.09, 'triangle', 0.16);
}

/* 패 먹는 소리 — 맑은 두 음 */
export function eat() {
  tone(880, 0.1, 'sine', 0.14);
  tone(1320, 0.14, 'sine', 0.1, 0.07);
}

export function bonus() {
  tone(660, 0.09, 'triangle', 0.12);
  tone(990, 0.09, 'triangle', 0.1, 0.06);
  tone(1320, 0.12, 'triangle', 0.09, 0.12);
}

export function go() {
  tone(440, 0.12, 'square', 0.1);
  tone(660, 0.16, 'square', 0.1, 0.1);
}

export function stop() {
  tone(520, 0.14, 'sine', 0.13);
  tone(392, 0.22, 'sine', 0.12, 0.12);
}

export function win() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'sine', 0.13, i * 0.11));
}

export function lose() {
  [392, 349, 294].forEach((f, i) => tone(f, 0.26, 'sine', 0.12, i * 0.13));
}

export function turn() {
  tone(740, 0.07, 'sine', 0.07);
}

export function nope() {
  tone(200, 0.14, 'sawtooth', 0.09);
}
