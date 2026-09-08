import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  Database,
  CloudArrowUp,
  Plugs,
  ClockCounterClockwise,
} from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { WorkFeed } from "@/components/work-feed";
import { Reveal } from "@/components/reveal";
import { HeroHeadline } from "@/components/hero-headline";
import { Marquee } from "@/components/marquee";
import { Magnetic } from "@/components/magnetic";
import { ShortcutsOverlay } from "@/components/shortcuts-overlay";
import { DropEffect } from "@/components/drop-effect";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignatureStamp } from "@/components/signature-stamp";
import { HeroTerminal } from "@/components/hero-terminal";
import { ScrollCue } from "@/components/scroll-cue";
import { ContactCTA } from "@/components/contact-cta";
import { SpotlightCard } from "@/components/spotlight-card";
import { PERSON, PROJECTS, STACK, NOW, EMPLOYMENT, EDUCATION } from "@/lib/content";

// One icon per stack group, keyed exactly to content.ts — a deliberate,
// hand-picked mapping rather than a generic bullet.
const STACK_ICONS: Record<string, typeof Code> = {
  Frontend: Code,
  "Backend & data": Database,
  "Cloud & DevOps": CloudArrowUp,
  "Product & integrations": Plugs,
  "Earlier career": ClockCounterClockwise,
};

export default function Home() {
  const featured = PROJECTS.slice(0, 3);
  const marqueeItems = Object.values(STACK).flat();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-content px-6">
        {/* Bio: editorial hero. One signature moment — a small letterhead mark, not wallpaper. */}
        <section className="relative grid grid-cols-1 pb-12 pt-14 md:grid-cols-12 md:gap-10 md:pb-16 md:pt-20">
          <div className="relative md:col-span-8">
            <Reveal>
              <p className="font-mono text-xs text-ink-soft">{PERSON.location}</p>
            </Reveal>
            <HeroHeadline
              text="Full-stack developer and cloud engineer."
              className="mt-5 max-w-[15ch] text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl"
            />
            <Reveal delay={0.35}>
              <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
                I like software that has to hold up under pressure — real
                users, real money, real deadlines. That instinct came from
                years at Lightbulb Concept and Techvault; it&rsquo;s what I
                bring now to independent builds like{" "}
                <Link href="/work#burti" className="text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
                  Burti
                </Link>
                , a subscription platform for underground artists, and{" "}
                <Link href="/work#allsenadro" className="text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
                  Allsenadro
                </Link>
                , where I was the engineering half of a two-person team.{" "}
                {PERSON.positioning}
              </p>
            </Reveal>
          </div>

          <div className="relative mt-12 md:col-span-4 md:mt-0">
            <Reveal delay={0.15}>
              <SignatureStamp />
            </Reveal>
            <Reveal delay={0.4}>
              <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-6 text-sm md:mt-10 md:grid-cols-1 md:gap-0 md:divide-y md:divide-line md:border-t-0 md:pt-0">
                <div className="md:py-5 md:first:pt-0">
                  <dt className="font-mono text-xs text-ink-soft">Experience</dt>
                  <dd className="mt-1.5 text-ink">7 years</dd>
                </div>
                <div className="md:py-5">
                  <dt className="font-mono text-xs text-ink-soft">Currently</dt>
                  <dd className="mt-1.5 text-ink">Open to full-stack / cloud roles</dd>
                </div>
                <div className="md:py-5 md:last:pb-0">
                  <dt className="font-mono text-xs text-ink-soft">Studying</dt>
                  <dd className="mt-1.5 text-ink">Cloud Engineering, AltSchool Nigeria</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.5}>
              <div className="mt-8">
                <HeroTerminal />
              </div>
            </Reveal>
          </div>
          <ScrollCue />
        </section>

        {/* Work feed */}
        <section id="work" className="py-16 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <Reveal>
              <h2 className="text-2xl font-medium tracking-tight text-ink">Selected work</h2>
            </Reveal>
            <Magnetic strength={0.4}>
              <Link
                href="/work"
                className="inline-flex shrink-0 items-center gap-1 text-sm text-ink-soft transition-colors hover:text-signal"
              >
                All work <ArrowUpRight size={14} weight="bold" />
              </Link>
            </Magnetic>
          </div>
          <div className="mt-4">
            <WorkFeed projects={featured} />
          </div>
        </section>

        {/* One marquee, one place: the stack, in motion, between sections. */}
        <Marquee items={marqueeItems} />

        {/* Stack: a full-bleed break in the page's rhythm, an asymmetric
            bento grid sized by how much is actually in each group, and a
            spotlight border that responds to the cursor instead of a flat
            hover state. */}
        <section className="relative mx-[calc(50%-50vw)] w-screen bg-paper-raised">
          <div className="mx-auto max-w-content px-6 py-16 md:py-20">
            <Reveal>
              <h2 className="text-2xl font-medium tracking-tight text-ink">Stack</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:[grid-auto-flow:dense]">
              {Object.entries(STACK).map(([group, items], i) => {
                const Icon = STACK_ICONS[group] ?? Code;
                const wide = items.length >= 6;
                return (
                  <Reveal
                    key={group}
                    delay={i * 0.05}
                    className={`col-span-2 ${wide ? "lg:col-span-2" : "lg:col-span-1"}`}
                  >
                    <SpotlightCard className="block h-full" color={i % 2 === 0 ? "signal" : "accent"}>
                      <div className="flex h-full flex-col p-6 md:p-7">
                        <div className="flex items-center justify-between">
                          <Icon
                            size={20}
                            weight="light"
                            className={i % 2 === 0 ? "text-signal" : "text-accent"}
                          />
                          <span className="font-mono text-xs text-ink-soft/50">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-4 text-sm text-ink-soft">{group}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {items.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-line px-2.5 py-1 text-xs text-ink transition-colors hover:border-signal/60 hover:text-signal"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Experience + education: compact two-column list */}
        <section className="border-t border-line py-16 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <Reveal>
                <h2 className="text-2xl font-medium tracking-tight text-ink">Experience</h2>
              </Reveal>
              <ul className="mt-8 space-y-6">
                {EMPLOYMENT.map((job, i) => (
                  <Reveal key={job.role + job.org} delay={i * 0.04}>
                    <li>
                      <p className="text-ink">{job.role}</p>
                      <p className="text-sm text-ink-soft">{job.org}</p>
                      <p className="mt-1 font-mono text-xs text-ink-soft">{job.period}</p>
                      {job.note && (
                        <p className="mt-2 max-w-[48ch] text-sm text-ink-soft">{job.note}</p>
                      )}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div>
              <Reveal>
                <h2 className="text-2xl font-medium tracking-tight text-ink">Education</h2>
              </Reveal>
              <ul className="mt-8 space-y-6">
                {EDUCATION.map((ed, i) => (
                  <Reveal key={ed.name} delay={i * 0.04}>
                    <li>
                      <p className="text-ink">{ed.name}</p>
                      <p className="text-sm text-ink-soft">{ed.org}</p>
                      <p className="mt-1 font-mono text-xs text-ink-soft">{ed.period}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Now */}
        <section className="border-t border-line py-16 md:py-20">
          <Reveal>
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl font-medium tracking-tight text-ink">Now</h2>
              <span className="font-mono text-xs italic text-ink-soft/70">
                (true as of whenever I last updated this)
              </span>
            </div>
          </Reveal>
          <ul className="mt-8 max-w-[60ch] divide-y divide-line">
            {NOW.map((line, i) => (
              <Reveal key={line} delay={i * 0.05}>
                <li className="flex gap-5 py-4">
                  <span className={`font-mono text-xs ${i % 2 === 0 ? "text-signal" : "text-accent"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink-soft">{line}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>

      <ContactCTA />

      <Footer />
      <ShortcutsOverlay />
      <DropEffect />
      <ThemeToggle />
    </>
  );
}
