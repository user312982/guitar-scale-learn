"use client";

import Link from "next/link";
import type { ScaleDefinition } from "@/lib/data/scales";

interface ScaleCardProps {
  scale: ScaleDefinition;
}

export default function ScaleCard({ scale }: ScaleCardProps) {
  return (
    <Link
      href={`/scale/${scale.category}/${scale.id}`}
      className="block bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-5 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-200 group"
    >
      <h3 className="font-bold text-lg text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {scale.name}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
        {scale.formula}
      </p>
      <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-2 line-clamp-2">
        {scale.description}
      </p>
    </Link>
  );
}
