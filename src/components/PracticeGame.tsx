"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Fretboard from "./Fretboard";
import { CHROMATIC, type NoteName } from "@/lib/data/notes";
import { getScaleById, SCALES } from "@/lib/data/scales";
import { addQuizScore } from "@/lib/storage";

export default function PracticeGame() {
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<{ note: NoteName; scaleId: string; rootNote: NoteName } | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [totalRounds] = useState(10);
  const [finished, setFinished] = useState(false);
  const scoreRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const generateQuestion = useCallback(() => {
    const scale = SCALES[Math.floor(Math.random() * SCALES.length)];
    const rootNote = CHROMATIC[Math.floor(Math.random() * CHROMATIC.length)];
    const scaleIntervals = scale.intervals;
    const rootIndex = CHROMATIC.indexOf(rootNote);
    const noteIndex = (rootIndex + scaleIntervals[Math.floor(Math.random() * scaleIntervals.length)]) % 12;
    const note = CHROMATIC[noteIndex];

    setQuestion({ note, scaleId: scale.id, rootNote });
    setFeedback(null);
  }, []);

  const startGame = () => {
    setStarted(true);
    setScore(0);
    scoreRef.current = 0;
    setRound(0);
    setFinished(false);
    generateQuestion();
  };

  const handleNoteClick = useCallback(
    (_note: string, _midi: number, isCorrect: boolean) => {
      if (!question || finished) return;

      if (isCorrect) {
        setFeedback("✅ Benar!");
        const newScore = scoreRef.current + 10;
        scoreRef.current = newScore;
        setScore(newScore);
      } else {
        setFeedback("❌ Coba lagi!");
      }

      const nextRound = round + 1;
      if (nextRound >= totalRounds) {
        setFinished(true);
        if (question) {
          addQuizScore(question.scaleId, scoreRef.current);
        }
      } else {
        timeoutRef.current = setTimeout(() => {
          setRound(nextRound);
          generateQuestion();
        }, 1200);
      }
    },
    [question, round, totalRounds, finished, generateQuestion]
  );

  const currentScale = question ? getScaleById(question.scaleId) : null;

  if (finished) {
    return (
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">Latihan Selesai!</h2>
        <p className="text-6xl font-bold text-blue-600 mb-6">{score}/{totalRounds * 10}</p>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8">
          {score >= totalRounds * 8 ? "🎉 Luar biasa! Kamu menguasai fretboard!" :
           score >= totalRounds * 5 ? "👍 Bagus! Terus berlatih!" :
           "📚 Tetap semangat, latihan membuat sempurna!"}
        </p>
        <button
          onClick={startGame}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">
          Kuis Fretboard
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          Klik not yang benar pada fretboard! Kamu akan ditampilkan nama not dan harus menemukannya.
        </p>
        <button
          onClick={startGame}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-colors"
        >
          Mulai Latihan
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Ronde {round + 1} / {totalRounds}
          </p>
          <p className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
            Skor: {score}
          </p>
        </div>
        {question && currentScale && (
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl px-6 py-4 text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Cari not pada fretboard untuk:
            </p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {question.note}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Scale: {currentScale.name} | Root: {question.rootNote}
            </p>
          </div>
        )}
      </div>

      {feedback && (
        <div className={`text-center text-lg font-bold py-2 rounded-lg ${
          feedback.includes("Benar") ? "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300" :
          "bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300"
        }`}>
          {feedback}
        </div>
      )}

      {currentScale && question && (
        <Fretboard
          scale={currentScale}
          rootNote={question.rootNote}
          interactive
          hideNotes
          onNoteClick={handleNoteClick}
        />
      )}
    </div>
  );
}
