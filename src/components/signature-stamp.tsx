"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { Quotes, X } from "@phosphor-icons/react/dist/ssr";

// The lines cycle in order — a small, honest record of how the person
// behind the work actually talks, not marketing copy.
const NOTES = [
  "still refresh production logs like something's about to go wrong",
  "wrote this site's CSS at 1am, twice",
  "most weekends I'm at a set, not a hackathon",
  "yes, the blob is hand-drawn — badly, on purpose",
  "the actual dream is running a label, this job is funding it",
  "click again, there's more",
];

const SEEN_KEY = "ko-stamp-discovered";

export function SignatureStamp() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [discovered, setDiscovered] = useState(true); // safe default for SSR; corrected on mount
  const hintTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const rotate = useMotionValue(-4);
  const springRotate = useSpring(rotate, { stiffness: 220, damping: 18, mass: 0.6 });

  // First-time visitors get a brief nudge; returning ones don't.
  useEffect(() => {
    let seen = true;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // localStorage unavailable — treat as already-discovered, no nudge.
    }
    setDiscovered(seen);
    const timers = hintTimers.current;
    if (!seen && !reduce) {
      timers.push(setTimeout(() => setShowHint(true), 1600));
      timers.push(setTimeout(() => setShowHint(false), 6200));
    }
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function markDiscovered() {
    setDiscovered(true);
    setShowHint(false);
    hintTimers.current.forEach(clearTimeout);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // best-effort only
    }
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleClick() {
    markDiscovered();
    setNoteIndex((i) => (i + 1) % NOTES.length);
    setOpen(true);
  }

  return (
    <div className="relative inline-block select-none">
      {/* The disc spins constantly — a record on a deck, never stopping on
          its own. "KO" sits on a separate, non-spinning layer on top, the
          way a static label overlay reads clearly on a turning disc. Hover
          adds its own spring tilt to the whole assembly, on top of the
          spin already running. */}
      <motion.button
        type="button"
        aria-label="A small note, if you're curious — click the mark"
        onClick={handleClick}
        onMouseEnter={() => !reduce && rotate.set(6)}
        onMouseLeave={() => !reduce && rotate.set(-4)}
        onFocus={() => {
          if (!reduce) rotate.set(6);
          setShowHint(false);
        }}
        onBlur={() => !reduce && rotate.set(-4)}
        style={reduce ? undefined : { rotate: springRotate }}
        whileTap={reduce ? undefined : { scale: 0.92 }}
        className="relative block h-16 w-16 cursor-pointer"
      >
        <div className={`h-16 w-16 ${reduce ? "" : "signature-stamp-idle"}`}>
          <svg
            viewBox="0 0 100 100"
            className="h-16 w-16 drop-shadow-[0_10px_20px_rgba(215,38,61,0.25)]"
            aria-hidden
          >
            <defs>
              <linearGradient id="stamp-fill" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.98" />
                <stop offset="100%" stopColor="var(--signal)" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            {/* an irregular, hand-inked blob — not a perfect circle */}
            <path
              d="M50 6C64 4 82 14 88 32C94 49 90 68 76 80C63 91 42 96 26 88C10 80 4 60 8 42C12 24 30 8 50 6Z"
              fill="url(#stamp-fill)"
            />
            {/* a spindle hole, so the spin reads as a record and not just
                a shape turning for no reason */}
            <circle cx="50" cy="50" r="5" fill="var(--paper)" opacity="0.35" />
          </svg>
        </div>
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-[0.95rem] font-semibold tracking-wide"
          style={{ color: "color-mix(in srgb, white 92%, var(--signal))", textShadow: "0 1px 1px rgba(0,0,0,0.25)" }}
        >
          KO
        </span>
      </motion.button>

      {/* Discoverability: a quiet pulse ring says "this responds" without
          needing an instruction label. Gone for good once clicked. */}
      {!discovered && (
        <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-3 w-3" aria-hidden>
          {!reduce && (
            <span className="signature-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
          )}
          <span className="relative inline-flex h-3 w-3 rounded-full bg-signal ring-2 ring-paper" />
        </span>
      )}

      <AnimatePresence>
        {showHint && !open && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 2 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-max -translate-x-1/2 whitespace-nowrap font-mono text-[0.65rem] italic text-ink-soft md:left-full md:top-1/2 md:mt-0 md:-translate-x-0 md:-translate-y-1/2 md:translate-x-3"
          >
            (go on, click it)
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full z-20 mt-3 w-64 -translate-x-1/2 rounded-sm border border-line bg-paper-raised text-left shadow-[0_18px_36px_-12px_rgba(0,0,0,0.28)] md:left-full md:top-1/2 md:mt-0 md:-translate-y-1/2 md:translate-x-3"
          >
            <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <Quotes size={12} weight="fill" className="text-signal" />
                <span className="font-mono text-[0.6rem] tabular-nums text-ink-soft/60">
                  {String(noteIndex + 1).padStart(2, "0")}/{String(NOTES.length).padStart(2, "0")}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="-mr-1 rounded-sm p-1 text-ink-soft/60 transition-colors hover:text-signal"
              >
                <X size={11} weight="bold" />
              </button>
            </div>
            <p className="px-3.5 py-3 font-mono text-[0.75rem] leading-relaxed text-ink">
              {NOTES[noteIndex]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
