"use client";

import { useCallback, useMemo } from "react";
import { getNotesOnFretboard } from "@/lib/fretboard";
import { getTuningById } from "@/lib/data/tunings";
import { playNote } from "@/lib/audio";
import { noteToMidi, midiToNoteName } from "@/lib/data/notes";
import type { ScaleDefinition } from "@/lib/data/scales";

interface FretboardProps {
  scale: ScaleDefinition;
  rootNote: string;
  tuning?: string;
  maxFrets?: number;
  hideNotes?: boolean;
  interactive?: boolean;
  onNoteClick?: (note: string, midi: number, correct: boolean) => void;
}

const FRET_MARKERS = [3, 5, 7, 9, 12, 15];

export default function Fretboard({
  scale,
  rootNote,
  tuning = "standard",
  maxFrets = 15,
  hideNotes = false,
  interactive = true,
  onNoteClick,
}: FretboardProps) {
  const guitarTuning = useMemo(() => getTuningById(tuning), [tuning]);
  const notes = useMemo(
    () => getNotesOnFretboard(guitarTuning, scale.intervals, rootNote, maxFrets),
    [guitarTuning, scale.intervals, rootNote, maxFrets]
  );

  const numStrings = guitarTuning.strings.length;
  const totalFrets = maxFrets;

  // Layout dimensions
  const padding = { top: 30, bottom: 10, left: 30, right: 10 };
  const fretWidth = 55;
  const stringSpacing = 38;
  const width = padding.left + totalFrets * fretWidth + padding.right;
  const height = padding.top + (numStrings - 1) * stringSpacing + padding.bottom;

  const handleClick = useCallback(
    (midi: number, note: string) => {
      if (!interactive) return;
      playNote(midi, 0.6);
      if (onNoteClick) {
        const noteInScale = notes.some((n) => n.midi === midi);
        onNoteClick(note, midi, noteInScale);
      }
    },
    [interactive, onNoteClick, notes]
  );

  const fullFretboard = useMemo(() => {
    const board: { string: number; fret: number; midi: number; noteName: string }[] = [];
    for (let s = 0; s < numStrings; s++) {
      const openNote = guitarTuning.strings[s];
      const openMidi = noteToMidi(openNote.note, openNote.octave);
      for (let f = 0; f <= totalFrets; f++) {
        board.push({
          string: s,
          fret: f,
          midi: openMidi + f,
          noteName: midiToNoteName(openMidi + f),
        });
      }
    }
    return board;
  }, [guitarTuning, numStrings, totalFrets]);

  const stringLabels = useMemo(
    () => guitarTuning.strings.map((s) => s.note),
    [guitarTuning]
  );

  return (
    <div className="overflow-x-auto -mx-2 px-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[600px]"
        style={{ maxWidth: "100%" }}
      >
        {/* Fret lines */}
        {Array.from({ length: totalFrets + 1 }, (_, f) => {
          const x = padding.left + f * fretWidth;
          return (
            <line
              key={`fret-${f}`}
              x1={x}
              y1={padding.top}
              x2={x}
              y2={padding.top + (numStrings - 1) * stringSpacing}
              stroke={f === 0 ? "#555" : "#888"}
              strokeWidth={f === 0 ? 3 : 1.5}
            />
          );
        })}

        {/* Fret markers */}
        {FRET_MARKERS.filter((f) => f <= totalFrets).map((f) => {
          const x = padding.left + (f - 0.5) * fretWidth;
          const y = padding.top + ((numStrings - 1) * stringSpacing) / 2;
          return (
            <circle
              key={`marker-${f}`}
              cx={x}
              cy={y}
              r={f === 12 ? 5 : 3.5}
              fill={f === 12 ? "#eab308" : "#ccc"}
              opacity={0.7}
            />
          );
        })}

        {/* Strings */}
        {Array.from({ length: numStrings }, (_, s) => {
          const y = padding.top + s * stringSpacing;
          const thick = s >= 4 ? 1.0 : 1.3 + s * 0.3;
          return (
            <line
              key={`string-${s}`}
              x1={padding.left}
              y1={y}
              x2={padding.left + totalFrets * fretWidth}
              y2={y}
              stroke="#666"
              strokeWidth={thick}
            />
          );
        })}

        {/* String labels at nut */}
        {stringLabels.map((label, s) => (
          <text
            key={`label-${s}`}
            x={padding.left - 12}
            y={padding.top + s * stringSpacing + 4}
            textAnchor="middle"
            fontSize={12}
            fill="#999"
            fontWeight="bold"
          >
            {label}
          </text>
        ))}

        {/* Note dots on fretboard */}
        {!hideNotes &&
          notes.map((n, i) => {
            const x = padding.left + (n.fret + 0.5) * fretWidth;
            const y = padding.top + n.string * stringSpacing;
            const r = n.isRoot ? 11 : 9;

            return (
              <g
                key={`note-${i}`}
                className="cursor-pointer transition-transform hover:scale-110"
                onClick={() => handleClick(n.midi, n.note)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill={n.isRoot ? "#eab308" : "#3b82f6"}
                  stroke={n.isRoot ? "#ca8a04" : "#2563eb"}
                  strokeWidth={1.5}
                  opacity={0.9}
                />
                <text
                  x={x}
                  y={y + 4.5}
                  textAnchor="middle"
                  fontSize={n.isRoot ? 12 : 10}
                  fontWeight="bold"
                  fill="white"
                  pointerEvents="none"
                >
                  {n.note}
                </text>
              </g>
            );
          })}

        {/* Click targets for all frets (for practice mode) */}
        {interactive &&
          hideNotes &&
          fullFretboard.map((pos) => {
            const x = padding.left + pos.fret * fretWidth;
            const y = padding.top + pos.string * stringSpacing - stringSpacing / 2;
            const fullH = stringSpacing;
            return (
              <rect
                key={`hit-${pos.string}-${pos.fret}`}
                x={x + 2}
                y={y}
                width={fretWidth - 4}
                height={fullH}
                fill="transparent"
                className="cursor-pointer hover:fill-blue-500/20 focus:fill-blue-500/30"
                tabIndex={0}
                role="button"
                aria-label={`String ${pos.string + 1}, Fret ${pos.fret}: ${pos.noteName}`}
                onClick={() => handleClick(pos.midi, pos.noteName)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClick(pos.midi, pos.noteName);
                  }
                }}
              />
            );
          })}
      </svg>
    </div>
  );
}
