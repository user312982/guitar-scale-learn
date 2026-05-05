"use client";

import { useState, useRef, useCallback } from "react";
import { playScale, stopAllNotes, initAudio } from "@/lib/audio";
import type { ScaleDefinition } from "@/lib/data/scales";
import { getNotesOnFretboard } from "@/lib/fretboard";
import { getTuningById } from "@/lib/data/tunings";

interface AudioPlayerProps {
  scale: ScaleDefinition;
  rootNote: string;
  tuning?: string;
}

export default function AudioPlayer({ scale, rootNote, tuning = "standard" }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(100);
  const [direction, setDirection] = useState<"up" | "down" | "updown">("up");
  const [audioReady, setAudioReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notes = getNotesOnFretboard(
    getTuningById(tuning),
    scale.intervals,
    rootNote,
    12
  ).sort((a, b) => a.midi - b.midi);

  const uniqueNotes = notes.filter(
    (n, i, arr) => arr.findIndex((x) => x.midi === n.midi) === i
  );

  const calcDuration = useCallback(() => {
    const totalNotes = uniqueNotes.length;
    return (60 / bpm) * (
      direction === "updown"
        ? totalNotes * 2 - 2
        : totalNotes
    ) * 1000 + 500;
  }, [uniqueNotes.length, bpm, direction]);

  const handlePlay = async () => {
    try {
      await initAudio();
      setAudioReady(true);
      setError(null);
    } catch {
      setError("Tidak dapat menginisialisasi audio. Pastikan browser mendukung Web Audio API.");
      return;
    }

    if (isPlaying) {
      stopAllNotes();
      if (stopTimeoutRef.current) {
        clearTimeout(stopTimeoutRef.current);
        stopTimeoutRef.current = null;
      }
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    playScale(uniqueNotes, bpm, direction);

    const duration = calcDuration();
    stopTimeoutRef.current = setTimeout(() => {
      setIsPlaying(false);
      stopTimeoutRef.current = null;
    }, duration);
  };

  return (
    <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 space-y-4">
      <h3 className="font-semibold text-zinc-700 dark:text-zinc-300">Audio Playback</h3>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm p-2 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={handlePlay}
          className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
            isPlaying
              ? "bg-red-500 hover:bg-red-600 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isPlaying ? "■ Stop" : "▶ Play Scale"}
        </button>

        <div className="flex items-center gap-2">
          <label className="text-sm text-zinc-600 dark:text-zinc-400">Arah:</label>
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value as "up" | "down" | "updown")}
            className="bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="up">Naik ↑</option>
            <option value="down">Turun ↓</option>
            <option value="updown">Naik-Turun ↕</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-zinc-600 dark:text-zinc-400">BPM:</label>
          <input
            type="range"
            min={40}
            max={200}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-24"
          />
          <span className="text-sm font-mono text-zinc-700 dark:text-zinc-300 w-8">{bpm}</span>
        </div>
      </div>

      <div className="text-xs text-zinc-500 dark:text-zinc-400">
        Not: {uniqueNotes.map((n) => n.note).join(" → ")}
        {direction === "updown" && ` → ${[...uniqueNotes].reverse().slice(1, -1).map((n) => n.note).join(" → ")}`}
      </div>
    </div>
  );
}
