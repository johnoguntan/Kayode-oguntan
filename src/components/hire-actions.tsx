import { CONTACT } from "@/lib/content";

/** Email, (call), CV — as chip buttons. "Book a call" appears once CONTACT.booking is set. */
export function HireActions({ onDark = false }: { onDark?: boolean }) {
  const primary = onDark ? "bg-paper text-ink" : "bg-ink text-paper";
  const secondary = onDark ? "border border-night-line text-paper hover:bg-paper hover:text-ink" : "bg-chip text-ink hover:bg-ink hover:text-paper";
  const base = "inline-flex h-12 items-center px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em]";
  return (
    <div className="flex flex-wrap gap-1.5">
      <a href={`mailto:${CONTACT.email}`} className={`chip-pill ${base} ${primary}`}>
        Email me
      </a>
      <a href={`mailto:${CONTACT.email}`} aria-label="Email me" className={`chip-sq inline-flex h-12 w-12 items-center justify-center ${secondary}`}>
        ↗
      </a>
      {CONTACT.booking && (
        <a href={CONTACT.booking} target="_blank" rel="noreferrer" className={`chip-sq ${base} ${secondary}`}>
          Book a call
        </a>
      )}
      <a href={CONTACT.resume} download className={`chip-sq ${base} ${secondary}`}>
        Download CV
      </a>
    </div>
  );
}
