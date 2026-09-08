import { PERSON, CONTACT } from "@/lib/content";
import { ContactRoster } from "./contact-roster";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-ink">{PERSON.name}</p>
          <p className="mt-1 text-sm text-ink-soft">{PERSON.location}</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-3 inline-block text-sm text-ink-soft transition-colors hover:text-signal"
          >
            {CONTACT.email}
          </a>
        </div>
        <ContactRoster />
      </div>
    </footer>
  );
}
