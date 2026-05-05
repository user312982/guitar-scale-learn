import type { NoteName } from "./notes";

export interface GuitarTuning {
  id: string;
  name: string;
  strings: { note: NoteName; octave: number }[];
}

export const TUNINGS: GuitarTuning[] = [
  {
    id: "standard",
    name: "Standard (EADGBE)",
    strings: [
      { note: "E", octave: 2 },
      { note: "A", octave: 2 },
      { note: "D", octave: 3 },
      { note: "G", octave: 3 },
      { note: "B", octave: 3 },
      { note: "E", octave: 4 },
    ],
  },
];

export function getTuningById(id: string): GuitarTuning {
  return TUNINGS.find((t) => t.id === id) ?? TUNINGS[0];
}

export function getStringNames(tuning: GuitarTuning): string[] {
  return tuning.strings.map((s) => `${s.note}${s.octave}`);
}
