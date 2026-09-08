// The hero's "alive" signal, take two: not a widget, not a box, not
// information anyone reads — just two soft color fields (the record-label
// red and gold) drifting behind the content, continuously, the way stage
// light never actually holds still. Pure CSS transform/opacity, so it
// costs nothing and never competes with the headline for attention.
export function HeroAmbient() {
  return (
    <div className="hero-ambient" aria-hidden>
      <div className="hero-ambient-blob hero-ambient-a" />
      <div className="hero-ambient-blob hero-ambient-b" />
    </div>
  );
}
