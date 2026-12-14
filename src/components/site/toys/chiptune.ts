// Tiny Web Audio helpers for the homepage toys. Every sound is synthesised in the
// browser (square/triangle waves and noise), so there are no audio files to license.

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// C major pentatonic across two octaves: anything random still sounds like a tune.
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
const BASS = [130.81, 146.83, 164.81, 196.0, 220.0];

function blip(c: AudioContext, out: AudioNode, freq: number, t: number, len: number, type: OscillatorType, vol: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0008, t + len);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}

/** Starts a random little chiptune that loops until the returned stop() is called. */
export function playRandomTune(): () => void {
  const c = audio();
  if (!c) return () => {};
  const master = c.createGain();
  master.gain.value = 0.5;
  master.connect(c.destination);

  // A fresh 16-step melody every press, walking up and down the scale.
  let idx = Math.floor(Math.random() * 5) + 2;
  const melody: (number | null)[] = [];
  for (let i = 0; i < 16; i++) {
    if (i % 4 !== 0 && Math.random() < 0.2) {
      melody.push(null);
      continue;
    }
    idx = Math.max(0, Math.min(SCALE.length - 1, idx + Math.floor(Math.random() * 5) - 2));
    melody.push(SCALE[idx]);
  }
  const bass = Array.from({ length: 4 }, () => BASS[Math.floor(Math.random() * BASS.length)]);
  const step = 60 / (128 + Math.floor(Math.random() * 40)) / 2;

  let next = c.currentTime + 0.03;
  let n = 0;
  const timer = window.setInterval(() => {
    while (next < c.currentTime + 0.15) {
      const note = melody[n % 16];
      if (note) blip(c, master, note, next, step * 0.9, "square", 0.07);
      if (n % 4 === 0) blip(c, master, bass[(n / 4) % 4], next, step * 3.5, "triangle", 0.12);
      next += step;
      n++;
    }
  }, 40);

  return () => {
    window.clearInterval(timer);
    const t = c.currentTime;
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(0, t + 0.12);
    window.setTimeout(() => master.disconnect(), 300);
  };
}

/** A short burst of TV static with a power-on thunk. */
export function playStatic(seconds = 0.7) {
  const c = audio();
  if (!c) return;
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const g = c.createGain();
  g.gain.value = 0.05;
  src.connect(g).connect(c.destination);
  src.start();
  blip(c, c.destination, 70, c.currentTime, 0.25, "sine", 0.25);
}

/** A soft water-drop "plip" for the plant. */
export function playDrop() {
  const c = audio();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  const t = c.currentTime;
  o.type = "sine";
  o.frequency.setValueAtTime(900, t);
  o.frequency.exponentialRampToValueAtTime(350, t + 0.12);
  g.gain.setValueAtTime(0.12, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + 0.2);
}

/** A rising "level up" arpeggio. */
export function playLevelUp() {
  const c = audio();
  if (!c) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => blip(c, c.destination, f, c.currentTime + i * 0.07, 0.12, "square", 0.05));
}
