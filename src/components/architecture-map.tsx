import Link from "next/link";
import { ARCHITECTURE, EARLIER_STACK } from "@/lib/content";
import { Reveal } from "./reveal";

const LAYER_TONE = ["bg-lavender", "bg-pink", "bg-butter", "bg-mint", "bg-chip"];

/** The stack as the layers of one system, top to bottom, each with the work that proves it. */
export function ArchitectureMap() {
  return (
    <div className="mt-10 overflow-hidden rounded-card bg-raised">
      <ol>
        {ARCHITECTURE.map((row, i) => (
          <li key={row.layer} className="border-b border-line last:border-b-0">
            <Reveal className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-8 md:p-8">
              <div className="md:col-span-3">
                <span className={`${i % 2 ? "chip-pill" : "chip-sq"} inline-flex items-baseline gap-2 px-3 pb-1 pt-0.5 font-pixel text-xl ${LAYER_TONE[i]}`}>
                  <span className="font-mono text-label text-ink/60">L{i + 1}</span>
                  {row.layer}
                </span>
                <p className="mt-2 text-sm text-ink-soft">{row.summary}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-1.5 md:col-span-6">
                {row.tools.map((t) => (
                  <li key={t} className="rounded-sq border border-line-strong bg-paper px-2.5 py-1.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="md:col-span-3">
                <p className="font-mono text-label uppercase text-ink-faint">Shipped in</p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {row.proof.map((p, j) => (
                    <Link key={p.label} href={p.href} className={`${j % 2 ? "chip-pill" : "chip-sq"} bg-chip px-2.5 py-1.5 text-sm hover:bg-ink hover:text-paper`}>
                      {p.label} →
                    </Link>
                  ))}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="border-t border-line px-6 py-4 text-sm text-ink-soft md:px-8">
        <span className="mr-3 font-mono text-label uppercase text-ink-faint">Earlier career</span>
        {EARLIER_STACK.join(" · ")}
      </p>
    </div>
  );
}
