import { getMuted, stopWelcome } from "@/lib/sound";

/** Robot self-introduction: public/intro.wav + captions timed to each sentence. */
export const INTRO_LINES: { at: number; text: string }[] = [
  { at: 0, text: "Hello. I am the robot core of Srishty's portfolio." },
  { at: 3.6, text: "Srishty is a full stack developer from Jamshedpur." },
  { at: 6.34, text: "Currently at Techcoder Software, building iSkoolMate, an ERP system for schools." },
  { at: 11.7, text: "The stack is MERN. BCA student, graduating in 2027." },
  { at: 17.17, text: "Scroll down to explore the projects. Thanks for visiting." },
];
const TOTAL = 20.95;

type State = { speaking: boolean; line: number };
let state: State = { speaking: false, line: -1 };
const listeners = new Set<() => void>();
const set = (s: State) => {
  state = s;
  listeners.forEach((l) => l());
};
export const getIntro = () => state;
export const subscribeIntro = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

let audio: HTMLAudioElement | null = null;
let timers: ReturnType<typeof setTimeout>[] = [];

export function stopIntro() {
  timers.forEach(clearTimeout);
  timers = [];
  audio?.pause();
  set({ speaking: false, line: -1 });
}

export function startIntro() {
  if (typeof window === "undefined") return;
  stopIntro();
  stopWelcome();
  if (!getMuted()) {
    audio ??= new Audio("/intro.wav");
    audio.volume = 0.8;
    audio.currentTime = 0;
    void audio.play().catch(() => {});
  }
  set({ speaking: true, line: 0 });
  INTRO_LINES.forEach((l, i) => i > 0 && timers.push(setTimeout(() => set({ speaking: true, line: i }), l.at * 1000)));
  timers.push(setTimeout(stopIntro, (TOTAL + 0.4) * 1000));
}
