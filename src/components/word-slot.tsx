"use client";

import { useEffect, useState } from "react";

// The footer slot machine. Every option is true of Kay — nothing here is a claim
// the rest of the site doesn't back up.
const COLUMNS = [
  ["Senior", "Full-stack", "Cloud", "Product"],
  ["Software", "Systems", "Payments", "Infrastructure"],
  ["Engineer", "Builder", "Founder", "Engineer"],
  ["in Lagos", "since 2018", "who loves music", "in Lagos"],
];

export function WordSlot() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), 1800);
    return () => clearInterval(t);
  }, []);
  // Only one column changes per tick, so it reads as a slow shuffle, not noise.
  const words = COLUMNS.map((col, c) => col[Math.floor((tick + (3 - c)) / 4) % col.length]);
  const label = COLUMNS.map((col) => col[0]).join(" ");
  return (
    <p aria-label={label} className="flex flex-wrap justify-center gap-1.5 font-pixel text-[clamp(1.25rem,3vw,2rem)]">
      {words.map((w, i) => (
        <span
          key={`${i}-${w}`}
          aria-hidden
          className={`greet-in px-3 pb-1 pt-0.5 ${i % 2 ? "chip-pill" : "chip-sq"} ${i === 3 ? "bg-butter" : "bg-paper"}`}
        >
          {w}
        </span>
      ))}
    </p>
  );
}
