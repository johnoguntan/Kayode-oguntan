"use client";

import { useReducedMotion } from "motion/react";

// A persistent, always-on signal in the corner — the site never stops
// moving, the way a set never really stops for the person building this.
// Genuinely continuous (no scroll trigger, no hover gate), and quiet
// enough at this size to sit there without asking for attention.
const BARS = [
  { duration: 0.62, delay: 0, tone: "signal" as const },
  { duration: 0.48, delay: 0.08, tone: "accent" as const },
  { duration: 0.71, delay: 0.02, tone: "signal" as const },
  { duration: 0.55, delay: 0.15, tone: "accent" as const },
  { duration: 0.65, delay: 0.05, tone: "signal" as const },
];

export function LiveBadge() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-6 z-40 hidden items-center gap-2.5 sm:flex"
      aria-hidden
    >
      <div className="flex h-3.5 items-end gap-[3px]">
        {BARS.map((bar, i) => (
          <span
            key={i}
            className={`w-[3px] rounded-full ${bar.tone === "signal" ? "bg-signal" : "bg-accent"} ${
              reduce ? "h-[60%]" : "h-full eq-bar"
            }`}
            style={
              reduce
                ? undefined
                : { animationDuration: `${bar.duration}s`, animationDelay: `${bar.delay}s` }
            }
          />
        ))}
      </div>
      <span className="font-mono text-[0.65rem] uppercase tracking-widest text-ink-soft">
        On air
      </span>
    </div>
  );
}
