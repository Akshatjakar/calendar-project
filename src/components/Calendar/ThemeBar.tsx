"use client";

import { THEMES } from "@/utils/constants";
import type { Theme } from "@/types";
import clsx from "clsx";

interface ThemeBarProps {
  current: Theme;
  onChange: (theme: Theme) => void;
}

export function ThemeBar({ current, onChange }: ThemeBarProps) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2 border-b"
      style={{
        background: "var(--color-bg-secondary, #f9f9f8)",
        borderColor: "rgba(0,0,0,0.07)",
      }}
    >
      <span className="text-[10px] tracking-widest text-gray-400 mr-1 font-medium uppercase">
        Theme
      </span>
      {(Object.keys(THEMES) as Theme[]).map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          title={THEMES[t].label}
          aria-label={`Theme: ${THEMES[t].label}`}
          className={clsx(
            "w-4 h-4 rounded-full transition-all duration-200 focus:outline-none",
            current === t ? "scale-125 ring-2 ring-offset-1 ring-gray-400" : "hover:scale-110"
          )}
          style={{ background: THEMES[t].accent }}
        />
      ))}
    </div>
  );
}
