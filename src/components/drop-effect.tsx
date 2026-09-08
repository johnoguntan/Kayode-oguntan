"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Press "d" anywhere on the page for a drop — a red-and-gold burst from
 * the center of the screen, gone in under a second. Purely a loud, fun
 * flourish with nothing functional behind it — the kind of thing that
 * only shows up if you actually poke at the site. Off entirely under
 * prefers-reduced-motion.
 */
export function DropEffect() {
  const reduce = useReducedMotion();
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (reduce) return;
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const typing = target && ["INPUT", "TEXTAREA"].includes(target.tagName);
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "d") {
        setPulse((n) => n + 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reduce]);

  if (reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {pulse > 0 && (
          <motion.div
            key={pulse}
            className="absolute h-3 w-3 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--signal) 0%, var(--accent) 45%, transparent 72%)",
            }}
            initial={{ scale: 1, opacity: 0.95 }}
            animate={{ scale: 140, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
