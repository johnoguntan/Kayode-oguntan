import Link from "next/link";
import { BRAND, PERSON } from "@/lib/content";
import { ContactRoster } from "./contact-roster";
import { Magnetic } from "./magnetic";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-mono text-sm tracking-tight text-ink">{PERSON.name}</span>
          {BRAND.showStudioName && (
            <span className="hidden text-xs text-ink-soft sm:inline">/ {BRAND.studioName}</span>
          )}
        </Link>
        <div className="flex items-center gap-6">
          <Magnetic strength={0.4}>
            <Link
              href="/work"
              className="inline-block text-sm text-ink-soft transition-colors hover:text-ink"
            >
              Work
            </Link>
          </Magnetic>
          <ContactRoster />
        </div>
      </nav>
    </header>
  );
}
