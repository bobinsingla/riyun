import { wedding } from "./config";

// Soft generative instrumental (tanpura-style drone + pentatonic plucks) made with the
// Web Audio API, so no audio file is needed. Set wedding.music to use your own track.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let delayIn: GainNode | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let el: HTMLAudioElement | null = null;
let playing = false;
const listeners = new Set<() => void>();

// D major pentatonic (Bhoopali-like): D E F# A B D E F#
const SCALE = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];
let idx = 3;

const emit = () => listeners.forEach((fn) => fn());
export const isPlaying = () => playing;
export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function build(c: AudioContext) {
  const m = c.createGain();
  m.gain.value = 0;
  m.connect(c.destination);

  const delay = c.createDelay(1.0);
  delay.delayTime.value = 0.42;
  const feedback = c.createGain();
  feedback.gain.value = 0.38;
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(m);

  const din = c.createGain();
  din.connect(m);
  din.connect(delay);

  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 380;
  lp.connect(m);
  [73.42, 110.0, 146.83].forEach((f, i) => {
    const o = c.createOscillator();
    o.type = i === 2 ? "sine" : "sawtooth";
    o.frequency.value = f;
    o.detune.value = i * 3;
    const g = c.createGain();
    g.gain.value = i === 2 ? 0.05 : 0.035;
    o.connect(g);
    g.connect(lp);
    o.start();
  });

  master = m;
  delayIn = din;
}

function pluck(freq: number) {
  if (!ctx || !delayIn) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  o.type = "triangle";
  o.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  o.connect(g);
  g.connect(delayIn);
  o.start(t);
  o.stop(t + 2.4);
}

function schedule() {
  if (!playing) return;
  const steps = [-2, -1, -1, 1, 1, 2];
  idx = Math.max(0, Math.min(SCALE.length - 1, idx + steps[Math.floor(Math.random() * steps.length)]));
  pluck(SCALE[idx]);
  timer = setTimeout(schedule, 700 + Math.random() * 1400);
}

export async function startMusic() {
  if (playing) return;
  playing = true;
  emit();

  if (wedding.music) {
    if (!el) {
      el = new Audio(wedding.music);
      el.loop = true;
      el.volume = 0.5;
    }
    try {
      await el.play();
    } catch {
      playing = false;
      emit();
    }
    return;
  }

  const W = window as unknown as { webkitAudioContext?: typeof AudioContext };
  const AC = window.AudioContext || W.webkitAudioContext;
  if (!AC) return;
  const c = (ctx ??= new AC());
  if (!master) build(c);
  await c.resume();
  if (master) {
    master.gain.cancelScheduledValues(c.currentTime);
    master.gain.setValueAtTime(master.gain.value, c.currentTime);
    master.gain.linearRampToValueAtTime(0.7, c.currentTime + 3);
  }
  clearTimeout(timer);
  schedule();
}

export function stopMusic() {
  if (!playing) return;
  playing = false;
  emit();
  clearTimeout(timer);
  if (el) el.pause();
  if (ctx && master) {
    const c = ctx;
    master.gain.cancelScheduledValues(c.currentTime);
    master.gain.setValueAtTime(master.gain.value, c.currentTime);
    master.gain.linearRampToValueAtTime(0, c.currentTime + 0.8);
    setTimeout(() => {
      if (!playing) c.suspend();
    }, 900);
  }
}
