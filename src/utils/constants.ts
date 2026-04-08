import type { Theme, ThemeConfig } from "@/types";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAYS_SHORT = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const MONTH_PHOTOS: string[] = [
  "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=1200&q=85", // Jan - winter forest
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85", // Feb - snowy peaks
  "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=1200&q=85", // Mar - mountain lake
  "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200&q=85", // Apr - sunrise
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85", // May - green forest
  "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&q=85", // Jun - meadow
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85", // Jul - aerial green
  "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=1200&q=85", // Aug - coast
  "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=85", // Sep - turtle ocean
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=85", // Oct - foggy mountains
  "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=85", // Nov - autumn
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85", // Dec - alpine climber
];

export const THEMES: Record<Theme, ThemeConfig> = {
  sky: {
    accent: "#378ADD",
    light: "#E6F1FB",
    range: "rgba(55,138,221,0.12)",
    label: "Sky",
  },
  coral: {
    accent: "#D85A30",
    light: "#FAECE7",
    range: "rgba(216,90,48,0.12)",
    label: "Coral",
  },
  teal: {
    accent: "#1D9E75",
    light: "#E1F5EE",
    range: "rgba(29,158,117,0.12)",
    label: "Teal",
  },
  amber: {
    accent: "#BA7517",
    light: "#FAEEDA",
    range: "rgba(186,117,23,0.12)",
    label: "Amber",
  },
  plum: {
    accent: "#7F77DD",
    light: "#EEEDFE",
    range: "rgba(127,119,221,0.12)",
    label: "Plum",
  },
};

// Month-day keyed holidays (month is 1-based)
export const HOLIDAYS: Record<string, string> = {
  "1-1": "New Year's Day",
  "1-26": "Republic Day",
  "3-25": "Holi",
  "4-14": "Baisakhi",
  "5-1": "Labour Day",
  "8-15": "Independence Day",
  "10-2": "Gandhi Jayanti",
  "10-24": "Dussehra",
  "11-1": "Diwali",
  "12-25": "Christmas Day",
};
