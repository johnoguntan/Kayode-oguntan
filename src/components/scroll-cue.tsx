"use client";

import { motion, useReducedMotion } from "motion/react";

// A small, quiet invitation to keep going — not an arrow icon, a
// handwritten-feeling aside that breaks the mono/grid convention on
// purpose, once, to feel like a real person left it there.
export function ScrollCue() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="pointer-events-none absolute -bottom-2 left-0 hidden -rotate-2 md:block"
      aria-hidden
    >
      <motion.p
        className="font-mono text-xs italic text-ink-soft"
        animate={reduce ? undefined : { y: [0, 4, 0] }}
        transition={reduce ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        keep going, it gets better ↓
      </motion.p>
    </motion.div>
  );
}
