"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "@phosphor-icons/react/dist/ssr";

const STORAGE_KEY = "ko-theme";
type Theme = "light" | "dark";

// A corner element that earns its spot: the equalizer bars are a genuine,
// always-on "alive" signal (never gated behind hover or scroll), and the
// whole thing is also the site's actual theme switch — not a decoration
// with no job. Reflects system preference until someone overrides it,
// then remembers the choice.
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // ignore — fall back to system preference
    }
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else {
      setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // best-effort only
    }
  }

  const Icon = theme === "dark" ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggle}
      title="Toggle light / dark"
      aria-label="Toggle light and dark mode"
      className="group fixed bottom-6 left-6 z-40 hidden items-center gap-2.5 border border-transparent px-1.5 py-1 transition-colors hover:border-line sm:flex"
    >
      <div className="flex h-3.5 items-end gap-[3px]" aria-hidden>
        <span
          className="h-full w-[3px] rounded-full bg-signal eq-bar"
          style={{ animationDuration: "0.62s", animationDelay: "0s" }}
        />
        <span
          className="h-full w-[3px] rounded-full bg-accent eq-bar"
          style={{ animationDuration: "0.48s", animationDelay: "0.08s" }}
        />
        <span
          className="h-full w-[3px] rounded-full bg-signal eq-bar"
          style={{ animationDuration: "0.71s", animationDelay: "0.02s" }}
        />
      </div>
      {theme && (
        <Icon
          size={13}
          weight="light"
          className="text-ink-soft transition-colors group-hover:text-ink"
        />
      )}
    </button>
  );
}
