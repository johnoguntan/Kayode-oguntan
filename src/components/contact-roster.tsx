import { CONTACT } from "@/lib/content";
import { Magnetic } from "./magnetic";

const LINKS = [
  { key: "E", label: "Email", href: `mailto:${CONTACT.email}` },
  { key: "P", label: "Phone", href: `tel:${CONTACT.phone.replace(/\s+/g, "")}` },
  { key: "G", label: "GitHub", href: CONTACT.github },
  { key: "R", label: "Resume", href: CONTACT.resume },
  { key: "L", label: "LinkedIn", href: CONTACT.linkedin },
];

export function ContactRoster({ variant = "default" }: { variant?: "default" | "compact" }) {
  return (
    <ul className={`flex items-center ${variant === "compact" ? "gap-1" : "gap-2"}`}>
      {LINKS.map((link) => (
        <li key={link.key}>
          <Magnetic strength={0.5}>
            <a
              href={link.href}
              target={link.href.startsWith("mailto:") || link.href.startsWith("tel:") ? undefined : "_blank"}
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center border border-line text-xs font-mono text-ink-soft transition-colors hover:border-signal hover:text-signal active:scale-90"
              aria-label={link.label}
              title={link.label}
            >
              {link.key}
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
