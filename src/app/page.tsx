import Link from "next/link";
import { SCALE_CATEGORIES, SCALES } from "@/lib/data/scales";
import CategoryGrid from "@/components/CategoryGrid";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
              Kuasai Scale Gitar dengan Mudah
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Platform interaktif untuk belajar, menghafal, dan melatih tangga nada gitar.
              Visualisasi fretboard, audio playback, dan kuis interaktif — semua gratis.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/practice"
                className="px-8 py-3 bg-white text-blue-700 rounded-full font-bold hover:bg-blue-50 transition-colors"
              >
                Mulai Latihan
              </Link>
              <Link
                href="#scales"
                className="px-8 py-3 border-2 border-white/40 text-white rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                Jelajahi Scale
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="scales" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 dark:text-zinc-100 mb-8 text-center">
          Kategori Scale
        </h2>
        <CategoryGrid categories={SCALE_CATEGORIES} />
      </section>

      {/* All Scales Quick Access */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 dark:text-zinc-100 mb-8 text-center">
          Semua Scale
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCALES.map((scale) => (
            <Link
              key={scale.id}
              href={`/scale/${scale.category}/${scale.id}`}
              className="block bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-5 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all group"
            >
              <h3 className="font-bold text-lg text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {scale.name}
              </h3>
              <span className="inline-block text-xs font-medium uppercase bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full px-2.5 py-0.5 mt-2">
                {scale.category}
              </span>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 font-mono">
                {scale.formula}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1 line-clamp-2">
                {scale.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
