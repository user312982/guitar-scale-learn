import { CHROMATIC, NOTE_TO_MIDI_BASE, noteToMidi, midiToNoteName } from "./data/notes";
import type { GuitarTuning } from "./data/tunings";

export interface FretNote {
  string: number;
  fret: number;
  note: string;
  midi: number;
  isRoot: boolean;
}

export function getNotesOnFretboard(
  tuning: GuitarTuning,
  scaleIntervals: number[],
  rootNote: string,
  maxFrets: number = 15
): FretNote[] {
  const rootMidiBase = NOTE_TO_MIDI_BASE[rootNote as keyof typeof NOTE_TO_MIDI_BASE];
  const scaleMidiSet = new Set<number>();

  for (let octave = 0; octave <= 6; octave++) {
    for (const interval of scaleIntervals) {
      const midi = rootMidiBase + interval + octave * 12;
      if (midi >= 28 && midi <= 88) {
        scaleMidiSet.add(midi);
      }
    }
  }

  const notes: FretNote[] = [];

  for (let s = 0; s < tuning.strings.length; s++) {
    const openNote = tuning.strings[s];
    const openMidi = noteToMidi(openNote.note, openNote.octave);

    for (let f = 0; f <= maxFrets; f++) {
      const midi = openMidi + f;
      if (scaleMidiSet.has(midi)) {
        const noteName = midiToNoteName(midi);
        const isRoot = midi % 12 === rootMidiBase;
        notes.push({
          string: s,
          fret: f,
          note: noteName,
          midi,
          isRoot,
        });
      }
    }
  }

  return notes;
}

export function getAllNotesOnFretboard(
  tuning: GuitarTuning,
  maxFrets: number = 15
): { string: number; fret: number; note: string; midi: number }[] {
  const notes: { string: number; fret: number; note: string; midi: number }[] = [];

  for (let s = 0; s < tuning.strings.length; s++) {
    const openNote = tuning.strings[s];
    const openMidi = noteToMidi(openNote.note, openNote.octave);

    for (let f = 0; f <= maxFrets; f++) {
      const midi = openMidi + f;
      notes.push({
        string: s,
        fret: f,
        note: midiToNoteName(midi),
        midi,
      });
    }
  }

  return notes;
}

export function getOpenStringNotes(tuning: GuitarTuning): { string: number; note: string; octave: number }[] {
  return tuning.strings.map((s, i) => ({
    string: i,
    note: s.note,
    octave: s.octave,
  }));
}

export function isNoteInScale(midi: number, scaleIntervals: number[], rootNote: string): boolean {
  const rootMidiBase = NOTE_TO_MIDI_BASE[rootNote as keyof typeof NOTE_TO_MIDI_BASE];
  const noteInOctave = midi % 12;
  return scaleIntervals.some((interval) => (rootMidiBase + interval) % 12 === noteInOctave);
}
