import type { CSSProperties, ReactNode } from "react";

/** CSS-only entrance: content is always in the HTML and visible without JS. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  onLoad = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  onLoad?: boolean;
}) {
  return (
    <div
      className={`${onLoad ? "reveal-load" : "reveal"} ${className}`}
      style={onLoad ? ({ animationDelay: `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
