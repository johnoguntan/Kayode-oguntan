import { CONTACT, AVAILABILITY } from "@/lib/content";
import { Container, Status } from "./ui";
import { Reveal } from "./reveal";

const CHANNELS = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ...(CONTACT.booking ? [{ label: "Call", value: "Book a time", href: CONTACT.booking }] : []),
  { label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s+/g, "")}` },
  { label: "GitHub", value: "github.com/johnoguntan", href: CONTACT.github },
  { label: "LinkedIn", value: "in/oguntan-kayode", href: CONTACT.linkedin },
  { label: "CV", value: "Download PDF", href: CONTACT.resume },
];

/** The dark band before the footer. */
export function ContactCTA({ index = "06" }: { index?: string }) {
  return (
    <section id="contact" className="scroll-mt-20 bg-night text-paper">
      <Container className="grid grid-cols-1 gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <Reveal className="md:col-span-6">
          <span className="font-mono text-sm text-night-soft">({index})</span>
          <h2 className="mt-5 flex flex-wrap gap-1.5 font-pixel text-title font-medium" aria-label="Hiring for a senior full-stack or cloud role?">
            {["Hiring for a", "senior", "full-stack", "or cloud role?"].map((w, i) => (
              <span key={w} aria-hidden className={`px-[0.35em] pb-[0.16em] pt-[0.06em] ${i % 2 ? "chip-pill" : "chip-sq"} ${i === 1 ? "bg-lavender text-ink" : i === 3 ? "bg-mint text-ink" : "border border-night-line"}`}>
                {w}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg text-night-soft">
            Also open to contracts and well-scoped freelance builds. Pick whichever channel suits you.
          </p>
          <div className="mt-8 flex flex-col items-start gap-2">
            {AVAILABILITY.open && <Status active onDark>{AVAILABILITY.headline}</Status>}
            <p className="font-mono text-label uppercase text-night-soft">
              {AVAILABILITY.timezone} · {AVAILABILITY.overlap}
            </p>
          </div>
        </Reveal>
        <ul className="self-start divide-y divide-night-line border-y border-night-line md:col-span-6">
          {CHANNELS.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") || c.href.startsWith("tel:") || c.href.startsWith("/") ? undefined : "_blank"}
                rel="noreferrer"
                {...(c.href.endsWith(".pdf") ? { download: true } : {})}
                className="group grid grid-cols-12 items-center gap-4 py-4"
              >
                <span className="col-span-3 font-mono text-label uppercase text-night-soft">{c.label}</span>
                <span className="col-span-8 truncate transition-colors group-hover:text-butter">{c.value}</span>
                <span aria-hidden className="chip-sq col-span-1 inline-flex h-8 w-8 items-center justify-center justify-self-end border border-night-line group-hover:bg-butter group-hover:text-ink">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
