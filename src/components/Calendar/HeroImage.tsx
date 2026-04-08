"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MONTH_PHOTOS, MONTHS } from "@/utils/constants";

interface HeroImageProps {
  month: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
  direction: number;
}

export function HeroImage({ month, year, onPrev, onNext, direction }: HeroImageProps) {
  return (
    <div className="relative h-52 md:h-64 overflow-hidden bg-gray-900 select-none">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${year}-${month}`}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.4, ease: [0.32, 0, 0.67, 0] }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MONTH_PHOTOS[month]}
            alt={`${MONTHS[month]} ${year}`}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.05) 0%, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Month badge */}
      <motion.div
        key={`badge-${year}-${month}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        className="absolute bottom-0 right-0 p-4 md:p-5 text-right"
      >
        <p
          className="text-white/80 tracking-[3px] text-xs font-light mb-0.5"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {year}
        </p>
        <h2
          className="text-white text-3xl md:text-4xl leading-none tracking-widest uppercase"
          style={{ fontFamily: "var(--font-dm-serif)" }}
        >
          {MONTHS[month]}
        </h2>
      </motion.div>

      {/* Nav buttons */}
      <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
        <button
          onClick={onPrev}
          className="pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center text-white transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "0.5px solid rgba(255,255,255,0.3)",
            backdropFilter: "blur(8px)",
          }}
          aria-label="Previous month"
        >
          ←
        </button>
        <button
          onClick={onNext}
          className="pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center text-white transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "0.5px solid rgba(255,255,255,0.3)",
            backdropFilter: "blur(8px)",
          }}
          aria-label="Next month"
        >
          →
        </button>
      </div>
    </div>
  );
}
