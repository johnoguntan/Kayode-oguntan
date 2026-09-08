"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// Real, useful information for anyone reading the hero and wondering "is
// this a reasonable time to reach out" — not decoration. Ticks every
// second (real clock), the marker moves along a 24-hour day/night track,
// and the status line is Kay's honest, personality-forward read of that
// hour, not a generic "available" badge.
function statusFor(hour: number): string {
  if (hour >= 0 && hour < 4) return "still up, probably at a set";
  if (hour >= 4 && hour < 7) return "asleep, finally — try email";
  if (hour >= 7 && hour < 9) return "just up, give it an hour";
  if (hour >= 9 && hour < 18) return "online and working";
  if (hour >= 18 && hour < 22) return "wrapping up for the day";
  return "winding down, or heading out";
}

export function LocalTime() {
  const reduce = useReducedMotion();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    // Avoid an SSR/client time mismatch — render nothing until mounted.
    return <div className="h-[86px]" aria-hidden />;
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  const timeString = `${get("hour")}:${get("minute")}:${get("second")}`;
  const pct = ((hour * 60 + minute) / 1440) * 100;

  return (
    <div className="border border-line bg-paper-raised p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-xs text-ink-soft">Lagos, right now</span>
        <span className="font-mono text-sm tabular-nums text-ink">{timeString} WAT</span>
      </div>

      <div className="relative mt-3 h-1.5 w-full overflow-visible rounded-full">
        <div
          className="h-1.5 w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, var(--ink) 0%, var(--accent) 22%, var(--paper) 50%, var(--accent) 78%, var(--ink) 100%)",
            opacity: 0.55,
          }}
        />
        <motion.div
          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_0_3px_var(--paper-raised)]"
          style={{ left: `${pct}%` }}
          animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
          transition={reduce ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <p className="mt-2.5 text-xs text-ink-soft">{statusFor(hour)}</p>
    </div>
  );
}
