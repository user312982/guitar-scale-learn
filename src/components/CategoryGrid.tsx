"use client";

import Link from "next/link";
import type { ScaleCategory } from "@/lib/data/scales";

interface CategoryGridProps {
  categories: ScaleCategory[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/scale/${cat.id}`}
          className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-200 group text-center"
        >
          <span className="text-4xl mb-3">{cat.icon}</span>
          <h3 className="font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {cat.name}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {cat.description}
          </p>
        </Link>
      ))}
    </div>
  );
}
