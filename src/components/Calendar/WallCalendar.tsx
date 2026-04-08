"use client";

import { useState } from "react";
import { useCalendarStore } from "@/hooks/useCalendarStore";
import { buildCalendarDays, toMonthKey } from "@/utils/calendar";
import { THEMES } from "@/utils/constants";
import { SpiralBar } from "./SpiralBar";
import { HeroImage } from "./HeroImage";
import { ThemeBar } from "./ThemeBar";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";

export function WallCalendar() {
  const {
    year, month, startDate, endDate, hoverDate,
    theme, notes,
    navigate, selectDay, setHoverDate, setTheme, setNote,
  } = useCalendarStore();

  const [direction, setDirection] = useState(0);

  const handleNav = (dir: 1 | -1) => {
    setDirection(dir);
    navigate(dir);
  };

  const days = buildCalendarDays(year, month, startDate, endDate, hoverDate);
  const themeConfig = THEMES[theme];
  const monthKey = toMonthKey(year, month);

  return (
    <div
      className="w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl border"
      style={{
        borderColor: "rgba(0,0,0,0.07)",
        background: "#fff",
        "--accent": themeConfig.accent,
        "--accent-light": themeConfig.light,
        "--accent-range": themeConfig.range,
      } as React.CSSProperties}
    >
      {/* Spiral binding */}
      <SpiralBar />

      {/* Hero photo + month name */}
      <HeroImage
        month={month}
        year={year}
        onPrev={() => handleNav(-1)}
        onNext={() => handleNav(1)}
        direction={direction}
      />

      {/* Theme selector */}
      <ThemeBar current={theme} onChange={setTheme} />

      {/* Calendar body: grid + notes */}
      <div className="flex flex-col md:flex-row">
        <CalendarGrid
          days={days}
          monthKey={monthKey}
          theme={themeConfig}
          onDayClick={selectDay}
          onDayHover={setHoverDate}
        />
        <div className="md:w-56 md:flex-shrink-0">
          <NotesPanel
            startDate={startDate}
            endDate={endDate}
            noteKey={monthKey}
            notes={notes}
            theme={themeConfig}
            onNoteChange={setNote}
          />
        </div>
      </div>
    </div>
  );
}
