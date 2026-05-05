"use client";

import { useState, use } from "react";
import Link from "next/link";
import { getScaleById, getCategoryById } from "@/lib/data/scales";
import { CHROMATIC } from "@/lib/data/notes";
import Fretboard from "@/components/Fretboard";
import AudioPlayer from "@/components/AudioPlayer";
import RootKeySelector from "@/components/RootKeySelector";
import { toggleFavorite, isFavorite } from "@/lib/storage";
import { notFound } from "next/navigation";

export default function ScaleDetailPage({
  params,
}: {
  params: Promise<{ category: string; scale: string }>;
}) {
  const resolvedParams = use(params);
  const scale = getScaleById(resolvedParams.scale);
  const category = getCategoryById(resolvedParams.category);

  if (!scale || !category) {
    notFound();
  }

  return <ScaleDetailContent scale={scale} category={category} />;
}

function ScaleDetailContent({
  scale,
  category,
}: {
  scale: ReturnType<typeof getScaleById> & {};
  category: ReturnType<typeof getCategoryById> & {};
}) {
  const [rootNote, setRootNote] = useState("C");
  const [favorite, setFavorite] = useState(isFavorite(scale.id));

  const handleToggleFavorite = () => {
    const isFav = toggleFavorite(scale.id);
    setFavorite(isFav);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6 text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Beranda
        </Link>
        <span>/</span>
        <Link
          href={`/scale/${category.id}`}
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          {category.name}
        </Link>
        <span>/</span>
        <span className="text-zinc-800 dark:text-zinc-200 font-medium">{scale.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-800 dark:text-zinc-100">
            {rootNote} {scale.name}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            {scale.description}
          </p>
        </div>
        <button
          onClick={handleToggleFavorite}
          className={`px-4 py-2 rounded-full font-medium text-sm border-2 transition-all ${
            favorite
              ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-400 text-yellow-700 dark:text-yellow-300"
              : "border-zinc-300 dark:border-zinc-600 text-zinc-600 dark:text-zinc-400 hover:border-yellow-400"
          }`}
        >
          {favorite ? "★ Bookmarks" : "☆ Bookmark"}
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fretboard - Takes 2 columns */}
        <div className="lg:col-span-2">
          <RootKeySelector value={rootNote} onChange={setRootNote} />

          <div className="mt-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
            <Fretboard scale={scale} rootNote={rootNote} />
          </div>

          <div className="mt-6">
            <AudioPlayer scale={scale} rootNote={rootNote} />
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          {/* Scale Info Card */}
          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-5">
            <h3 className="font-bold text-lg text-zinc-800 dark:text-zinc-100 mb-3">
              Info Scale
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Kategori</dt>
                <dd className="font-medium text-zinc-800 dark:text-zinc-200 capitalize">{scale.category}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Rumus Interval</dt>
                <dd className="font-mono font-medium text-blue-600 dark:text-blue-400">{scale.formula}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Jumlah Not</dt>
                <dd className="font-medium text-zinc-800 dark:text-zinc-200">{scale.intervals.length}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Root Key</dt>
                <dd className="font-medium text-zinc-800 dark:text-zinc-200">{rootNote}</dd>
              </div>
            </dl>
          </div>

          {/* Notes in Scale */}
          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-5">
            <h3 className="font-bold text-lg text-zinc-800 dark:text-zinc-100 mb-3">
              Not dalam {rootNote} {scale.name}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {scale.intervals.map((interval, i) => {
                const rootIdx = CHROMATIC.indexOf(rootNote as typeof CHROMATIC[number]);
                const noteIdx = (rootIdx + interval) % 12;
                const note = CHROMATIC[noteIdx];
                return (
                  <span
                    key={i}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
                      i === 0
                        ? "bg-yellow-400 text-yellow-900 ring-2 ring-yellow-500"
                        : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                    }`}
                  >
                    {note}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Quick Practice Link */}
          <Link
            href={`/practice`}
            className="block w-full text-center py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors"
          >
            🎯 Latihan dengan Scale Ini
          </Link>
        </div>
      </div>
    </div>
  );
}
