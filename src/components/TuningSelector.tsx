"use client";

import { TUNINGS } from "@/lib/data/tunings";

interface TuningSelectorProps {
  value: string;
  onChange: (tuning: string) => void;
}

export default function TuningSelector({ value, onChange }: TuningSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-zinc-600 dark:text-zinc-400 whitespace-nowrap">Tuning:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-lg px-3 py-1.5 text-sm min-w-0 flex-1"
      >
        {TUNINGS.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}
