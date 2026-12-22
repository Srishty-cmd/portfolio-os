/** Tiny Web Audio synth — no audio files, zero network cost. */
let ctx: AudioContext | null = null;
let muted = false;
const listeners = new Set<() => void>();

type WinAudio = typeof window & { webkitAudioContext?: typeof AudioContext };

export function initAudio() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    const AC = window.AudioContext || (window as WinAudio).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
}

export function loadMuted() {
  muted = localStorage.getItem("sr-muted") === "1";
  listeners.forEach((l) => l());
}
export function setMuted(m: boolean) {
  muted = m;
  localStorage.setItem("sr-muted", m ? "1" : "0");
  listeners.forEach((l) => l());
}
export const getMuted = () => muted;
export const subscribeMuted = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function tone(
  freq: number,
  dur: number,
  type: OscillatorType = "square",
  vol = 0.05,
  delay = 0,
  slideTo?: number,
) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  /** key-click while typing */
  tick: () => tone(1400 + Math.random() * 500, 0.03, "square", 0.025),
  /** hover blip */
  blip: () => tone(880, 0.05, "square", 0.03),
  /** click / confirm */
  beep: () => {
    tone(660, 0.07, "square", 0.05);
    tone(990, 0.09, "square", 0.05, 0.07);
  },
  /** power-on: low hum + rising sweep */
  boot: () => {
    tone(55, 1.6, "sawtooth", 0.05);
    tone(110, 1.6, "triangle", 0.04);
    tone(180, 1.2, "square", 0.03, 0.1, 1400);
  },
  /** step complete */
  ok: () => tone(1200, 0.06, "square", 0.04),
  /** access granted arpeggio */
  granted: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, "square", 0.05, i * 0.09));
  },
  error: () => tone(220, 0.25, "sawtooth", 0.05, 0, 90),
  /** scanner sweep (photo reveal) */
  scan: () => {
    tone(260, 1.1, "sawtooth", 0.02, 0, 1500);
    tone(130, 1.1, "triangle", 0.03, 0, 750);
  },
  /** new live data arrived */
  ping: () => {
    tone(1568, 0.08, "sine", 0.05);
    tone(2093, 0.12, "sine", 0.04, 0.08);
  },
};

/* Robot voice line: "Welcome to Srishty's portfolio." (pre-rendered, public/welcome.wav) */
let voiceEl: HTMLAudioElement | null = null;
export function playWelcome(delay = 0.45) {
  if (typeof window === "undefined" || muted) return;
  if (!voiceEl) {
    voiceEl = new Audio("/welcome.wav");
    voiceEl.volume = 0.8;
  }
  const el = voiceEl;
  setTimeout(() => {
    if (muted) return;
    el.currentTime = 0;
    void el.play().catch(() => {});
  }, delay * 1000);
}
export function stopWelcome() {
  voiceEl?.pause();
}
