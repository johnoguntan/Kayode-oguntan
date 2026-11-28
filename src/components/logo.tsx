/**
 * KO mark, direction A ("Node"): the outline draws itself, the square fills,
 * KO lands, then the green node travels in from the opposite corner and
 * settles top-right with one pulse. Plays once on load; under reduced motion
 * it's simply the finished mark. Keyframes live in globals.css (.logo-*).
 */
export function LogoMark({ size = 40, animate = true }: { size?: number; animate?: boolean }) {
  const a = animate ? "logo-anim" : "";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden className={`shrink-0 ${a}`}>
      <rect className="logo-fill" x="6" y="6" width="108" height="108" rx="18" fill="rgb(var(--ink))" />
      <rect
        className="logo-edge"
        x="6"
        y="6"
        width="108"
        height="108"
        rx="18"
        fill="none"
        stroke="rgb(var(--ink))"
        strokeWidth="4"
        pathLength={400}
      />
      <text
        className="logo-txt"
        x="60"
        y="75"
        textAnchor="middle"
        fontSize="44"
        fill="rgb(var(--paper))"
        style={{ fontFamily: '"Pixelify Sans", ui-monospace, monospace', fontWeight: 500 }}
      >
        KO
      </text>
      <circle className="logo-ring" cx="96" cy="24" r="8" fill="none" stroke="#3FCF8E" strokeWidth="3" />
      <circle className="logo-dot" cx="96" cy="24" r="8" fill="#3FCF8E" />
    </svg>
  );
}
