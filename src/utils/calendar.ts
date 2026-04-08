import { HOLIDAYS } from "./constants";
import type { CalendarDay } from "@/types";

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function toMonthKey(year: number, month: number): string {
  return `${year}-${month}`;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isDateInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const lo = start < end ? start : end;
  const hi = start < end ? end : start;
  return date > lo && date < hi;
}

export function getHoliday(date: Date): string | undefined {
  const key = `${date.getMonth() + 1}-${date.getDate()}`;
  return HOLIDAYS[key];
}

export function formatDateRange(start: Date | null, end: Date | null): string {
  if (!start) return "Select a start date";
  if (!end) return `From ${formatDate(start)} — select end date`;
  const days = Math.round(Math.abs(end.getTime() - start.getTime()) / 86400000) + 1;
  return `${formatDate(start)} → ${formatDate(end)} · ${days} day${days > 1 ? "s" : ""}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function buildCalendarDays(
  year: number,
  month: number,
  startDate: Date | null,
  endDate: Date | null,
  hoverDate: Date | null
): CalendarDay[] {
  const today = new Date();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();

  let startDow = firstDay.getDay();
  startDow = startDow === 0 ? 6 : startDow - 1; // Monday-first

  const effectiveEnd = endDate || hoverDate;

  const days: CalendarDay[] = [];
  const totalCells = Math.ceil((startDow + daysInMonth) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    let date: Date;
    let isCurrentMonth = true;

    if (i < startDow) {
      date = new Date(year, month - 1, prevDays - startDow + i + 1);
      isCurrentMonth = false;
    } else if (i >= startDow + daysInMonth) {
      date = new Date(year, month + 1, i - startDow - daysInMonth + 1);
      isCurrentMonth = false;
    } else {
      date = new Date(year, month, i - startDow + 1);
    }

    const dow = date.getDay(); // 0 = Sun, 6 = Sat
    const isWeekend = dow === 0 || dow === 6;

    days.push({
      date,
      dayOfMonth: date.getDate(),
      isCurrentMonth,
      isToday: isSameDay(date, today),
      isSelected: (startDate ? isSameDay(date, startDate) : false) || (endDate ? isSameDay(date, endDate) : false),
      isRangeStart: startDate ? isSameDay(date, startDate) : false,
      isRangeEnd: endDate ? isSameDay(date, endDate) : false,
      isInRange: isCurrentMonth ? isDateInRange(date, startDate, effectiveEnd) : false,
      holiday: isCurrentMonth ? getHoliday(date) : undefined,
      isWeekend,
    });
  }

  return days;
}
