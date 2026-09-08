export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="group relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-sm text-ink-soft"
            aria-hidden={i >= items.length}
          >
            {item}
            <span className={i % 2 === 0 ? "text-signal" : "text-accent"}>/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
