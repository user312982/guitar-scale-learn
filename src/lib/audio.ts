import { midiToFrequency } from "./data/notes";

let audioCtx: AudioContext | null = null;
let activeTimeouts: ReturnType<typeof setTimeout>[] = [];

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playNote(midi: number, duration: number = 0.5, velocity: number = 0.7): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const freq = midiToFrequency(midi);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3000, now);
    filter.Q.setValueAtTime(1, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(velocity * 0.3, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch {
    console.warn("Audio playback not supported");
  }
}

export function stopAllNotes(): void {
  activeTimeouts.forEach(clearTimeout);
  activeTimeouts = [];
  if (audioCtx) {
    try {
      audioCtx.suspend();
    } catch {
      console.warn("Could not suspend audio context");
    }
  }
}

export function playScale(
  notes: { midi: number }[],
  bpm: number = 120,
  direction: "up" | "down" | "updown" = "up"
): void {
  stopAllNotes();
  const noteDuration = 60 / bpm;
  const sequence: number[] = [];

  const midis = notes.map((n) => n.midi);

  if (direction === "up") {
    sequence.push(...midis);
  } else if (direction === "down") {
    sequence.push(...[...midis].reverse());
  } else {
    sequence.push(...midis, ...[...midis].reverse().slice(1, -1));
  }

  sequence.forEach((midi, i) => {
    const t = setTimeout(() => playNote(midi, noteDuration * 0.8), i * noteDuration * 1000);
    activeTimeouts.push(t);
  });
}

export async function initAudio(): Promise<void> {
  try {
    const ctx = getAudioContext();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
  } catch {
    console.warn("Audio initialization failed");
  }
}
