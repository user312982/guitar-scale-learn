export interface ScaleDefinition {
  id: string;
  name: string;
  category: string;
  intervals: number[];
  formula: string;
  description: string;
}

export interface ScaleCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const SCALE_CATEGORIES: ScaleCategory[] = [
  {
    id: "mayor",
    name: "Mayor",
    icon: "🎵",
    description: "Tangga nada mayor dan variasinya",
  },
  {
    id: "minor",
    name: "Minor",
    icon: "🎶",
    description: "Tangga nada minor natural, harmonik, dan melodik",
  },
  {
    id: "pentatonic",
    name: "Pentatonik",
    icon: "🎸",
    description: "Tangga nada 5 not untuk improvisasi",
  },
  {
    id: "blues",
    name: "Blues",
    icon: "🎷",
    description: "Tangga nada blues dan variasinya",
  },
];

export const SCALES: ScaleDefinition[] = [
  {
    id: "mayor",
    name: "Mayor (Ionian)",
    category: "mayor",
    intervals: [0, 2, 4, 5, 7, 9, 11],
    formula: "1-2-3-4-5-6-7",
    description:
      "Tangga nada mayor adalah tangga nada paling dasar dalam musik Barat. Memiliki karakter ceria dan terang.",
  },
  {
    id: "minor-natural",
    name: "Minor Natural (Aeolian)",
    category: "minor",
    intervals: [0, 2, 3, 5, 7, 8, 10],
    formula: "1-2-♭3-4-5-♭6-♭7",
    description:
      "Tangga nada minor natural memiliki karakter sedih dan melankolis. Relatif terhadap mayor.",
  },
  {
    id: "minor-harmonic",
    name: "Minor Harmonik",
    category: "minor",
    intervals: [0, 2, 3, 5, 7, 8, 11],
    formula: "1-2-♭3-4-5-♭6-7",
    description:
      "Tangga nada minor harmonik memiliki interval augmented 2nd antara ♭6 dan 7, memberi nuansa Timur Tengah.",
  },
  {
    id: "minor-melodic",
    name: "Minor Melodik",
    category: "minor",
    intervals: [0, 2, 3, 5, 7, 9, 11],
    formula: "1-2-♭3-4-5-6-7 (naik)",
    description:
      "Tangga nada minor melodik menaikkan derajat 6 dan 7 saat naik, digunakan dalam jazz dan musik klasik.",
  },
  {
    id: "pentatonic-mayor",
    name: "Pentatonik Mayor",
    category: "pentatonic",
    intervals: [0, 2, 4, 7, 9],
    formula: "1-2-3-5-6",
    description:
      "Tangga nada pentatonik mayor terdiri dari 5 not, sangat populer dalam musik pop, country, dan rock.",
  },
  {
    id: "pentatonic-minor",
    name: "Pentatonik Minor",
    category: "pentatonic",
    intervals: [0, 3, 5, 7, 10],
    formula: "1-♭3-4-5-♭7",
    description:
      "Tangga nada pentatonik minor adalah scale paling populer untuk solo gitar rock dan blues.",
  },
  {
    id: "blues",
    name: "Blues",
    category: "blues",
    intervals: [0, 3, 5, 6, 7, 10],
    formula: "1-♭3-4-♭5-5-♭7",
    description:
      "Tangga nada blues menambahkan blue note (♭5) ke pentatonik minor, memberikan karakter khas blues.",
  },
  {
    id: "blues-mayor",
    name: "Blues Mayor",
    category: "blues",
    intervals: [0, 2, 3, 4, 7, 9],
    formula: "1-2-♭3-3-5-6",
    description:
      "Tangga nada blues mayor menggabungkan elemen mayor dan minor, sering digunakan dalam country blues.",
  },
];

export function getScalesByCategory(categoryId: string): ScaleDefinition[] {
  return SCALES.filter((s) => s.category === categoryId);
}

export function getScaleById(id: string): ScaleDefinition | undefined {
  return SCALES.find((s) => s.id === id);
}

export function getCategoryById(id: string): ScaleCategory | undefined {
  return SCALE_CATEGORIES.find((c) => c.id === id);
}
