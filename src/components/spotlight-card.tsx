"use client";

import { useRef } from "react";

/**
 * A card whose border lights up along a radial gradient that tracks the
 * cursor — CSS custom properties updated directly on the DOM node via a
 * plain mousemove listener, so hovering never triggers a React re-render.
 */
export function SpotlightCard({
  children,
  className = "",
  color = "signal",
}: {
  children: React.ReactNode;
  className?: string;
  /** Which token drives the glow — the two-tone "stage light" pair. */
  color?: "signal" | "accent";
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !ref.current) return;
    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  function handleLeave() {
    ref.current?.style.removeProperty("--x");
    ref.current?.style.removeProperty("--y");
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`spotlight-card ${className}`}
      style={{ ["--spot" as string]: `var(--${color})` }}
    >
      <div className="spotlight-card-inner">{children}</div>
    </div>
  );
}
