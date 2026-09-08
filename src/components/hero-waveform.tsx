// The hero's "alive" signal, take three. Not a widget with numbers, not a
// color wash — a full-bleed audio waveform, the kind you'd see on a set
// recording, animating continuously along the bottom of the hero. It's
// honest about what it's doing (decoration, not data) but it's the most
// direct possible tie to "most weekends I'm at a set, not a hackathon" —
// closer to who he actually is than any dashboard-style widget would be.
// Bar heights come from a fixed sine-based silhouette (not Math.random)
// so server and client render identically and there's no hydration flash.
const BAR_COUNT = 64;

function barHeight(i: number): number {
  const wave = Math.sin(i * 0.45) * 0.5 + Math.sin(i * 0.17 + 1.4) * 0.3;
  return Math.round(22 + (wave + 0.8) * 32); // ~18%–90%
}

export function HeroWaveform() {
  return (
    <div
      className="relative mx-[calc(50%-50vw)] w-screen border-y border-line bg-paper"
      aria-hidden
    >
      <div className="mx-auto flex h-16 max-w-content items-end gap-[3px] overflow-hidden px-6 md:h-20">
        {Array.from({ length: BAR_COUNT }, (_, i) => {
          const h = barHeight(i);
          const isSignal = i % 9 === 3;
          const isAccent = i % 13 === 7;
          return (
            <span
              key={i}
              className={`hero-waveform-bar flex-1 rounded-t-[1px] ${
                isSignal ? "bg-signal" : isAccent ? "bg-accent" : "bg-line"
              }`}
              style={{
                height: `${h}%`,
                animationDuration: `${1.1 + (i % 7) * 0.14}s`,
                animationDelay: `${-(i % 11) * 0.12}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
