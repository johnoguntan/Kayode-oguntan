import Link from "next/link";
import { PERSON, CONTACT, ARTICLES } from "@/lib/content";
import { LogoMark } from "./logo";
import { Greeting } from "./greeting";

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  // Writing shows up in the nav only once there's something to read.
  ...(ARTICLES.length > 0 ? [{ label: "Writing", href: "/writing" }] : []),
  { label: "Contact", href: "/#contact" },
];

export function Nav({ active }: { active?: "work" | "writing" }) {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md">
      <nav className="mx-auto flex h-[4.5rem] max-w-content items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <LogoMark />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-medium">{PERSON.name}</span>
            <span className="block font-mono text-label uppercase text-ink-faint">{PERSON.role}</span>
          </span>
        </Link>
        <ul className="hidden items-center gap-1.5 md:flex">
          {LINKS.map((l, i) => {
            const on = (active === "work" && l.href === "/work") || (active === "writing" && l.href === "/writing");
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`${i % 2 === 0 ? "chip-sq" : "chip-pill"} inline-flex h-10 items-center px-3.5 font-mono text-[0.75rem] uppercase tracking-[0.04em] ${
                    on ? "bg-ink text-paper" : "bg-chip text-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={CONTACT.resume}
              download
              className="chip-pill inline-flex h-10 items-center bg-chip px-3.5 font-mono text-[0.75rem] uppercase tracking-[0.04em] text-ink hover:bg-ink hover:text-paper"
            >
              CV
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-1.5">
          <Greeting />
          <Link
            href="/work"
            className="chip-pill inline-flex h-10 items-center bg-chip px-3.5 font-mono text-[0.75rem] uppercase tracking-[0.04em] md:hidden"
          >
            Work
          </Link>
        </div>
      </nav>
    </header>
  );
}
