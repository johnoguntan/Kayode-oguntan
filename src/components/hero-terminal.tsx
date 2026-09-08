"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

// The hero's "alive" signal, take four — and the first one that's actually
// about the work. A terminal, not a chart: real, representative commands
// (typed out, not dumped), a cursor that blinks at rest the way a real
// shell does, and — the point of it — nothing happens until you click.
// The "alive" feeling comes from the interaction rewarding attention, not
// from motion running whether anyone's looking or not.
const HISTORY: { cmd: string; out: string }[] = [
  { cmd: "whoami", out: "kayode — full-stack dev, cloud engineer, occasional DJ (send aux)" },
  { cmd: "kubectl get pods --watch", out: "3/3 Running · uptime 41d, nobody paged me" },
  { cmd: "git log -1 --oneline", out: "a3f9c2e fix: retry idempotent Paystack webhook" },
  { cmd: "curl -I burti.app", out: "HTTP/2 200 — closed beta, staging's holding up fine" },
  { cmd: "cat ~/.plan", out: "ship Burti's next cohort, finish the AltSchool capstone, DJ Saturday" },
  { cmd: "echo $CAREER_GOAL", out: "run my own label — this job is funding it" },
];

export function HeroTerminal() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(reduce ? HISTORY[0].cmd : "");
  const [showOut, setShowOut] = useState(reduce);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function runTypewriter(cmd: string) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setShowOut(false);

    if (reduce) {
      setTyped(cmd);
      setShowOut(true);
      return;
    }

    setTyped("");
    let i = 0;
    function tick() {
      i += 1;
      setTyped(cmd.slice(0, i));
      if (i < cmd.length) {
        timers.current.push(setTimeout(tick, 26 + Math.random() * 30));
      } else {
        timers.current.push(setTimeout(() => setShowOut(true), 220));
      }
    }
    timers.current.push(setTimeout(tick, 120));
  }

  useEffect(() => {
    runTypewriter(HISTORY[0].cmd);
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClick() {
    const next = (index + 1) % HISTORY.length;
    setIndex(next);
    runTypewriter(HISTORY[next].cmd);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Click for another command"
      className="group block w-full rounded-sm border border-line bg-paper-raised text-left transition-colors hover:border-ink-soft/40"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2">
        <span className="h-2 w-2 rounded-full bg-ink-soft/30" />
        <span className="h-2 w-2 rounded-full bg-ink-soft/30" />
        <span className="h-2 w-2 rounded-full bg-ink-soft/30" />
        <span className="ml-2 font-mono text-[0.65rem] text-ink-soft/50">zsh — kayode</span>
        <span className="ml-auto font-mono text-[0.6rem] text-ink-soft/40 opacity-0 transition-opacity group-hover:opacity-100">
          click for more →
        </span>
      </div>
      <div className="px-3.5 py-3 font-mono text-[0.78rem] leading-relaxed">
        <p className="text-ink-soft/50">$ (history: {index + 1}/{HISTORY.length})</p>
        <p className="mt-1 text-ink">
          <span className="text-signal">$</span> {typed}
          <span
            aria-hidden
            className={`ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-ink align-middle ${
              reduce ? "" : "hero-terminal-caret"
            }`}
          />
        </p>
        <p
          className={`mt-1 text-ink-soft transition-opacity duration-200 ${
            showOut ? "opacity-100" : "opacity-0"
          }`}
        >
          {HISTORY[index].out}
        </p>
      </div>
    </button>
  );
}
