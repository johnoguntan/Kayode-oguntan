"use client";

import { useEffect, useState } from "react";

// Greetings in the languages Kay actually speaks. Polish is honest about it.
const GREETINGS = [
  { text: "Báwo ni", lang: "yo" },
  { text: "How far", lang: "pcm" },
  { text: "Hello", lang: "en" },
  { text: "Cześć (still learning)", lang: "pl" },
];

/** The yellow chip in the nav: cycles greetings, links to contact. */
export function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const g = GREETINGS[i];
  return (
    <a
      href="/#contact"
      className="chip-sq inline-flex h-10 items-center gap-2 overflow-hidden bg-butter px-3 font-mono text-[0.75rem] text-ink"
      aria-label="Say hello: go to contact"
    >
      <span key={g.text} lang={g.lang} className="greet-in whitespace-nowrap" aria-hidden>
        {g.text}
      </span>
      <span aria-hidden>→</span>
    </a>
  );
}
