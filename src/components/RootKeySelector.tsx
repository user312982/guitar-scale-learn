"use client";

import { CHROMATIC, type NoteName } from "@/lib/data/notes";

interface RootKeySelectorProps {
  value: NoteName;
  onChange: (note: NoteName) => void;
}

export default function RootKeySelector({ value, onChange }: RootKeySelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Root Key:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as NoteName)}
        className="bg-white dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-600 rounded-lg px-3 py-2 text-sm font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-colors"
      >
        {CHROMATIC.map((note) => (
          <option key={note} value={note}>
            {note}
          </option>
        ))}
      </select>
    </div>
  );
}
