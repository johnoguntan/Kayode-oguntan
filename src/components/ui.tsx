import type { ElementType, ReactNode } from "react";

export type Tone = "chip" | "lavender" | "mint" | "butter" | "pink" | "ink" | "outline" | "night";
export type Shape = "sq" | "pill";

const TONES: Record<Tone, string> = {
  chip: "bg-chip text-ink",
  lavender: "bg-lavender text-ink",
  mint: "bg-mint text-ink",
  butter: "bg-butter text-ink",
  pink: "bg-pink text-ink",
  ink: "bg-ink text-paper",
  outline: "border border-line-strong text-ink-soft",
  night: "border border-night-line text-paper",
};

/** Alternate shapes in a row of chips — square, pill, square… — the way the whole site does. */
export const alt = (i: number): Shape => (i % 2 === 0 ? "sq" : "pill");

/** Kind of work → its pastel. Used everywhere that kind of work appears. */
export type Kind = "product" | "cloud" | "client";
export const KIND_TONE: Record<Kind, Tone> = { product: "lavender", cloud: "mint", client: "butter" };
export const KIND_LABEL: Record<Kind, string> = { product: "Product", cloud: "Cloud", client: "Client web" };

/** The one page container. Every section aligns to this. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Small uppercase mono text — the site's only "meta" style. */
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-label uppercase text-ink-faint ${className}`}>{children}</p>;
}

/** A word or phrase on a chip. `interactive` adds the square↔pill hover morph. */
export function Chip({
  children,
  tone = "chip",
  shape = "sq",
  size = "sm",
  interactive = false,
  as: Tag = "span",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  shape?: Shape;
  size?: "xs" | "sm" | "md";
  interactive?: boolean;
  as?: ElementType;
  className?: string;
}) {
  const sizes = {
    xs: "px-2 py-1 font-mono text-label uppercase",
    sm: "px-3 py-2 font-mono text-[0.75rem] uppercase tracking-[0.04em]",
    md: "px-4 py-2.5 text-sm",
  };
  const shapeClass = interactive ? (shape === "sq" ? "chip-sq" : "chip-pill") : shape === "sq" ? "rounded-sq" : "rounded-full";
  return <Tag className={`inline-flex items-center gap-2 ${sizes[size]} ${TONES[tone]} ${shapeClass} ${className}`}>{children}</Tag>;
}

/**
 * Pixel-font words, each on its own chip — used for page and section titles.
 * Pass words as an array; tones and shapes cycle so no two neighbours match.
 */
export function PixelTitle({
  words,
  as: Tag = "h2",
  size = "title",
  tones = ["chip"],
  className = "",
}: {
  words: string[];
  as?: ElementType;
  size?: "display" | "title" | "card";
  tones?: Tone[];
  className?: string;
}) {
  const sizes = {
    display: "text-display px-[0.28em] pb-[0.14em] pt-[0.06em]",
    title: "text-title px-[0.35em] pb-[0.16em] pt-[0.06em]",
    card: "text-[1.75rem] leading-none px-3 pb-1.5 pt-1",
  };
  return (
    <Tag className={`flex flex-wrap gap-1.5 font-pixel font-medium ${className}`} aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden
          className={`whitespace-nowrap ${sizes[size]} ${TONES[tones[i % tones.length]]} ${alt(i) === "sq" ? "chip-sq" : "chip-pill"}`}
        >
          {w}
        </span>
      ))}
    </Tag>
  );
}

/** Section header, identical everywhere: (01) index, a pixel title on chips, one line of context. */
export function SectionHeader({
  index,
  words,
  children,
  tones,
}: {
  index: string;
  words: string[];
  children?: ReactNode;
  tones?: Tone[];
}) {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <span className="pt-2 font-mono text-sm text-ink-faint">({index})</span>
        <PixelTitle words={words} tones={tones} />
      </div>
      {children && <p className="max-w-[58ch] pl-11 text-lg text-ink-soft text-pretty">{children}</p>}
    </header>
  );
}

/** Live/active state. Green only for things that are actually running or open. */
export function Status({ children, active = false, onDark = false }: { children: ReactNode; active?: boolean; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sq px-2 py-1 font-mono text-label uppercase ${
        onDark ? "border border-night-line text-night-soft" : active ? "bg-mint text-ink" : "bg-chip text-ink-soft"
      }`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${active ? "bg-signal" : onDark ? "bg-night-soft" : "bg-ink-faint"}`} />
      {children}
    </span>
  );
}

export function isActiveStatus(status: string) {
  const s = status.toLowerCase();
  return s.startsWith("live") || s.includes("beta") || s.includes("development");
}

/** Tech stack as small outlined mono chips. */
export function Stack({ items, className = "", onDark = false }: { items: string[]; className?: string; onDark?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((s) => (
        <li
          key={s}
          className={`rounded-sq border px-2 py-1 font-mono text-[0.72rem] ${onDark ? "border-night-line text-night-soft" : "border-line-strong text-ink-soft"}`}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}
