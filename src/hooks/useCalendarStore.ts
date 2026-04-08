"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Theme } from "@/types";

interface CalendarState {
  year: number;
  month: number;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  theme: Theme;
  notes: Record<string, string>;
  // Actions
  navigate: (dir: 1 | -1) => void;
  selectDay: (date: Date) => void;
  setHoverDate: (date: Date | null) => void;
  setTheme: (theme: Theme) => void;
  setNote: (key: string, text: string) => void;
  clearSelection: () => void;
}

const today = new Date();

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set, get) => ({
      year: today.getFullYear(),
      month: today.getMonth(),
      startDate: null,
      endDate: null,
      hoverDate: null,
      theme: "sky",
      notes: {},

      navigate: (dir) => {
        let { year, month } = get();
        month += dir;
        if (month > 11) { month = 0; year++; }
        if (month < 0) { month = 11; year--; }
        set({ year, month, startDate: null, endDate: null, hoverDate: null });
      },

      selectDay: (date) => {
        const { startDate, endDate } = get();
        if (!startDate || endDate) {
          set({ startDate: date, endDate: null, hoverDate: null });
        } else {
          if (date.getTime() === startDate.getTime()) {
            set({ startDate: null, endDate: null });
          } else {
            const [lo, hi] = date < startDate
              ? [date, startDate]
              : [startDate, date];
            set({ endDate: hi, startDate: lo, hoverDate: null });
          }
        }
      },

      setHoverDate: (date) => set({ hoverDate: date }),

      setTheme: (theme) => set({ theme }),

      setNote: (key, text) =>
        set((state) => ({ notes: { ...state.notes, [key]: text } })),

      clearSelection: () =>
        set({ startDate: null, endDate: null, hoverDate: null }),
    }),
    {
      name: "wall-calendar-store",
      // Only persist theme and notes; reset navigation state per session
      partialize: (state) => ({
        theme: state.theme,
        notes: state.notes,
      }),
    }
  )
);
