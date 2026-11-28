import Link from "next/link";
import { SERVICES } from "@/lib/content";
import { Reveal } from "./reveal";

const TONES = ["bg-lavender", "bg-pink", "bg-mint", "bg-butter"];

/** What someone is hiring for — numbered like Toyfight's services, each pointing at proof. */
export function Services() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
      {SERVICES.map((s, i) => (
        <li key={s.title}>
          <Reveal className="flex h-full flex-col rounded-card bg-raised p-6 md:p-8">
            <div className="flex items-start gap-3">
              <span className="pt-1 font-mono text-sm text-ink-faint">({String(i + 1).padStart(2, "0")})</span>
              <h3 className={`${i % 2 ? "chip-pill" : "chip-sq"} px-3 pb-1 pt-0.5 font-pixel text-2xl font-medium ${TONES[i]}`}>{s.title}</h3>
            </div>
            <p className="mt-4 max-w-[46ch] text-ink-soft text-pretty">{s.body}</p>
            <p className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
              <span className="mr-1 font-mono text-label uppercase text-ink-faint">Work</span>
              {s.proof.map((p, j) => (
                <Link key={p.label} href={p.href} className={`${j % 2 ? "chip-pill" : "chip-sq"} bg-paper px-2.5 py-1.5 font-mono text-[0.72rem] uppercase hover:bg-ink hover:text-paper`}>
                  {p.label}
                </Link>
              ))}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
