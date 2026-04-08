"use client";

export function SpiralBar() {
  return (
    <div className="flex items-center justify-center gap-[13px] h-6 bg-gray-50 border-b border-gray-100 px-4">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 bg-white flex-shrink-0"
          style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.08)" }}
        />
      ))}
    </div>
  );
}
