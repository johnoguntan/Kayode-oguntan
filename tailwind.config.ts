import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: c("paper"),
        raised: c("raised"),
        chip: c("chip"),
        ink: c("ink"),
        "ink-soft": c("ink-soft"),
        "ink-faint": c("ink-faint"),
        line: c("line"),
        "line-strong": c("line-strong"),
        night: c("night"),
        "night-line": c("night-line"),
        "night-soft": c("night-soft"),
        lavender: c("lavender"),
        mint: c("mint"),
        butter: c("butter"),
        pink: c("pink"),
        signal: c("signal"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        pixel: ['"Pixelify Sans"', "var(--font-mono)", "monospace"],
      },
      fontSize: {
        label: ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.05em" }],
        display: ["clamp(2.25rem, 7vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.01em" }],
        title: ["clamp(1.75rem, 3vw, 2.25rem)", { lineHeight: "1.1" }],
      },
      maxWidth: { content: "86rem" },
      borderRadius: { sq: "3px", card: "8px" },
      transitionTimingFunction: { toy: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
export default config;
