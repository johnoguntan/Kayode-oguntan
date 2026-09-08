"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PERSON, NOW } from "@/lib/content";

/**
 * The one signature flourish: press "/" anywhere to open a terminal-style
 * panel, true to how Kay actually works (whoami / now), rather than a
 * decorative animation with nothing behind it.
 */
export function ShortcutsOverlay() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const typing = target && ["INPUT", "TEXTAREA"].includes(target.tagName);
      if (typing) return;
      if (e.key === "/") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 hidden h-9 items-center gap-2 border border-line bg-paper px-3 font-mono text-xs text-ink-soft transition-colors hover:border-signal hover:text-signal sm:flex"
        aria-label="Open terminal"
      >
        press <kbd className="border border-line px-1">/</kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-6 pt-24 backdrop-blur-sm"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-xl border border-line bg-paper-raised p-5 font-mono text-sm shadow-2xl"
              initial={reduce ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-ink-soft">kay@lagos:~$ whoami</p>
              <p className="mt-1 text-ink">{PERSON.name.toLowerCase().replace(" ", ".")}</p>
              <p className="mt-4 text-ink-soft">kay@lagos:~$ cat now.txt</p>
              <ul className="mt-1 space-y-1 text-ink">
                {NOW.map((line) => (
                  <li key={line}>- {line}</li>
                ))}
              </ul>
              <p className="mt-4 text-ink-soft">
                kay@lagos:~$ <span className="text-ink">press &ldquo;d&rdquo; anywhere for a drop</span>
              </p>
              <p className="mt-4 text-ink-soft">
                kay@lagos:~$ <span className="text-signal">_</span>
              </p>
              <p className="mt-4 text-xs text-ink-soft">esc or click outside to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
