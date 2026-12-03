// Tiny chiptune sound effects synthesised with the Web Audio API (no audio files).

type Sfx = "hover" | "select" | "key" | "unlock" | "coin" | "start" | "error" | "flip";

let ctx: AudioContext | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "square", vol = 0.06, slideTo?: number) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + start;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(start: number, dur: number, vol = 0.05) {
  const a = audio();
  if (!a) return;
  const len = Math.floor(a.sampleRate * dur);
  const buffer = a.createBuffer(1, len, a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource();
  src.buffer = buffer;
  const filter = a.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 2000;
  const gain = a.createGain();
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(a.destination);
  src.start(a.currentTime + start);
}

export function playSfx(name: Sfx) {
  switch (name) {
    case "hover":
      tone(1320, 0, 0.04, "square", 0.025);
      break;
    case "select":
      tone(660, 0, 0.06, "square", 0.05);
      tone(990, 0.06, 0.08, "square", 0.05);
      break;
    case "key":
      noise(0, 0.035, 0.08);
      tone(220, 0, 0.05, "triangle", 0.05);
      break;
    case "flip":
      tone(300, 0, 0.18, "triangle", 0.06, 900);
      break;
    case "coin":
      tone(988, 0, 0.07, "square", 0.05);
      tone(1319, 0.07, 0.2, "square", 0.05);
      break;
    case "unlock":
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.12, "square", 0.05));
      tone(1568, 0.3, 0.3, "triangle", 0.05);
      break;
    case "start":
      [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.06, 0.1, "square", 0.045));
      break;
    case "error":
      tone(200, 0, 0.18, "sawtooth", 0.05, 90);
      break;
  }
}
