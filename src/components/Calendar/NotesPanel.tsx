"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { formatDateRange } from "@/utils/calendar";
import type { ThemeConfig } from "@/types";

interface NotesPanelProps {
  startDate: Date | null;
  endDate: Date | null;
  noteKey: string;
  notes: Record<string, string>;
  theme: ThemeConfig;
  onNoteChange: (key: string, value: string) => void;
}

export function NotesPanel({
  startDate,
  endDate,
  noteKey,
  notes,
  theme,
  onNoteChange,
}: NotesPanelProps) {
  const value = notes[noteKey] ?? "";
  const rangeLabel = formatDateRange(startDate, endDate);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onNoteChange(noteKey, e.target.value);
    },
    [noteKey, onNoteChange]
  );

  return (
    <div
      className="flex flex-col gap-3 p-4 md:p-5 border-t md:border-t-0 md:border-l"
      style={{ borderColor: "rgba(0,0,0,0.07)", minWidth: 0 }}
    >
      <div className="flex items-center justify-between">
        <h3
          className="text-base"
          style={{ fontFamily: "var(--font-dm-serif)", color: "inherit" }}
        >
          Notes
        </h3>
        {value && (
          <button
            onClick={() => onNoteChange(noteKey, "")}
            className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded border border-gray-200 hover:bg-gray-50"
          >
            Clear
          </button>
        )}
      </div>

      {/* Date range label */}
      <motion.p
        key={rangeLabel}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-[11px] leading-relaxed min-h-[2.5rem]"
        style={{ color: startDate ? theme.accent : "rgba(0,0,0,0.35)" }}
      >
        {rangeLabel}
      </motion.p>

      {/* Lined textarea */}
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Add notes for this month or selected range…"
        className="flex-1 min-h-[140px] md:min-h-[160px] resize-none text-[13px] leading-[1.9em] rounded-lg p-3 focus:outline-none transition-colors"
        style={{
          fontFamily: "var(--font-dm-sans)",
          backgroundImage: `repeating-linear-gradient(
            transparent,
            transparent calc(1.9em - 1px),
            rgba(0,0,0,0.06) calc(1.9em - 1px),
            rgba(0,0,0,0.06) 1.9em
          )`,
          background: "rgba(0,0,0,0.02)",
          border: "0.5px solid rgba(0,0,0,0.08)",
          color: "inherit",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = theme.accent + "80";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "rgba(0,0,0,0.08)";
        }}
      />

      {/* Character count */}
      <p className="text-[10px] text-gray-300 text-right tabular-nums">
        {value.length} chars
      </p>
    </div>
  );
}
