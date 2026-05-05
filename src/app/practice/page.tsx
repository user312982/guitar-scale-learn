"use client";

import PracticeGame from "@/components/PracticeGame";

export default function PracticePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-zinc-800 dark:text-zinc-100 mb-2 text-center">
        Latihan Fretboard
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 text-center mb-10">
        Asah kemampuanmu mengenali not pada fretboard gitar
      </p>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
        <PracticeGame />
      </div>

      {/* Tips */}
      <div className="mt-12 bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="font-bold text-lg text-blue-800 dark:text-blue-300 mb-3">
          💡 Tips Belajar Scale
        </h3>
        <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
          <li>• Mulailah dengan scale Pentatonik Minor — paling sering digunakan dalam solo gitar.</li>
          <li>• Hafalkan pola interval, bukan posisi fret — ini membantu di semua kunci.</li>
          <li>• Latih dengan metronom untuk meningkatkan timing dan kecepatan.</li>
          <li>• Pelajari hubungan antara scale mayor dan minor relatif (C Mayor = A Minor).</li>
          <li>• Gunakan backing track untuk melatih improvisasi dengan scale yang sudah dipelajari.</li>
        </ul>
      </div>
    </div>
  );
}
