"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { DAYS_SHORT } from "@/utils/constants";
import type { CalendarDay, ThemeConfig } from "@/types";

interface CalendarGridProps {
  days: CalendarDay[];
  monthKey: string;
  theme: ThemeConfig;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
}

export function CalendarGrid({
  days,
  monthKey,
  theme,
  onDayClick,
  onDayHover,
}: CalendarGridProps) {
  return (
    <div className="p-4 md:p-5 flex-1">
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS_SHORT.map((d, i) => (
          <div
            key={d}
            className="text-center text-[10px] font-semibold tracking-widest py-1"
            style={{ color: i >= 5 ? "#E24B4A" : "rgba(0,0,0,0.35)" }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={monthKey}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="grid grid-cols-7 gap-[2px]"
        >
          {days.map((day, idx) => {
            const isEndpoint = day.isRangeStart || day.isRangeEnd;

            return (
              <motion.button
                key={idx}
                whileTap={{ scale: day.isCurrentMonth ? 0.88 : 1 }}
                onClick={() => day.isCurrentMonth && onDayClick(day.date)}
                onMouseEnter={() => day.isCurrentMonth && onDayHover(day.date)}
                onMouseLeave={() => onDayHover(null)}
                disabled={!day.isCurrentMonth}
                className={clsx(
                  "relative flex flex-col items-center justify-center rounded-lg",
                  "min-h-[36px] md:min-h-[40px] text-xs md:text-sm font-normal",
                  "transition-colors duration-100 focus:outline-none group",
                  day.isCurrentMonth
                    ? day.isWeekend
                      ? "cursor-pointer"
                      : "cursor-pointer"
                    : "opacity-30 cursor-default"
                )}
                style={{
                  color: isEndpoint
                    ? "#fff"
                    : day.isWeekend && day.isCurrentMonth
                    ? "#E24B4A"
                    : day.isCurrentMonth
                    ? "inherit"
                    : undefined,
                  fontWeight: day.isToday ? 600 : undefined,
                }}
                aria-label={`${day.date.toDateString()}${day.holiday ? ` - ${day.holiday}` : ""}`}
                title={day.holiday}
              >
                {/* Background highlight */}
                <span
                  className="absolute inset-0 rounded-lg transition-all duration-100"
                  style={{
                    background: isEndpoint
                      ? theme.accent
                      : day.isInRange
                      ? theme.range
                      : undefined,
                    borderRadius: isEndpoint
                      ? "8px"
                      : day.isInRange
                      ? "0"
                      : "8px",
                    left: day.isInRange ? "-1px" : undefined,
                    right: day.isInRange ? "-1px" : undefined,
                  }}
                />

                {/* Hover bg for non-selected */}
                {!isEndpoint && !day.isInRange && day.isCurrentMonth && (
                  <span
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-100"
                    style={{ background: "rgba(0,0,0,0.05)" }}
                  />
                )}

                {/* Day number */}
                <span className="relative z-10 leading-none">
                  {day.dayOfMonth}
                </span>

                {/* Today dot */}
                {day.isToday && !isEndpoint && (
                  <span
                    className="relative z-10 w-1 h-1 rounded-full mt-0.5"
                    style={{ background: theme.accent }}
                  />
                )}

                {/* Holiday dot */}
                {day.holiday && !isEndpoint && (
                  <span className="relative z-10 w-1 h-1 rounded-full mt-0.5 bg-red-500" />
                )}

                {/* Holiday dot on endpoint */}
                {day.holiday && isEndpoint && (
                  <span className="relative z-10 w-1 h-1 rounded-full mt-0.5 bg-white/60" />
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
          <span className="text-[10px] text-gray-400">Holiday</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{ background: theme.accent }}
          />
          <span className="text-[10px] text-gray-400">Today / Selected</span>
        </div>
      </div>
    </div>
  );
}
