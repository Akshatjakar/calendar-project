export type Theme = "sky" | "coral" | "teal" | "amber" | "plum";

export interface ThemeConfig {
  accent: string;
  light: string;
  range: string;
  label: string;
}

export interface CalendarDay {
  date: Date;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  holiday?: string;
  isWeekend: boolean;
}

export interface NotesStore {
  [monthKey: string]: string;
}
