import { PERSON, CONTACT, AVAILABILITY } from "@/lib/content";
import { Container } from "./ui";
import { WordSlot } from "./word-slot";

const LINKS = [
  { label: "Email", href: `mailto:${CONTACT.email}` },
  { label: "GitHub", href: CONTACT.github },
  { label: "LinkedIn", href: CONTACT.linkedin },
  { label: "CV", href: CONTACT.resume },
  ...(CONTACT.booking ? [{ label: "Book a call", href: CONTACT.booking }] : []),
];

export function Footer() {
  return (
    <footer className="bg-raised">
      <Container className="flex flex-col items-center gap-10 py-14">
        <WordSlot />
        <div className="flex w-full flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-label uppercase text-ink-faint">
            © {new Date().getFullYear()} {PERSON.name} · {AVAILABILITY.timezone}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {LINKS.map((l, i) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith("mailto:") || l.href.startsWith("/") ? undefined : "_blank"}
                  rel="noreferrer"
                  className={`${i % 2 ? "chip-pill" : "chip-sq"} inline-flex bg-chip px-2.5 py-1.5 font-mono text-label uppercase text-ink hover:bg-ink hover:text-paper`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
