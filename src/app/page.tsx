import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { ContactCTA } from "@/components/contact-cta";
import { HireActions } from "@/components/hire-actions";
import { Services } from "@/components/services";
import { WorkCard } from "@/components/work-card";
import { ArchitectureMap } from "@/components/architecture-map";
import { Experience } from "@/components/experience";
import { Container, PixelTitle, SectionHeader, Status } from "@/components/ui";
import { AVAILABILITY, CLOUD_PROJECTS, PROJECTS, WORDPRESS_PROJECTS, yearsOfExperience } from "@/lib/content";

// Canonical set per page (not in the layout), so no page inherits the home URL.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const years = yearsOfExperience();
  const featured = PROJECTS.filter((p) => p.caseStudy).slice(0, 3);
  const liveClientSites = WORDPRESS_PROJECTS.filter((p) => p.status.toLowerCase().startsWith("live")).length;

  // Every number is a fact from the CV or the projects below.
  const stats: { value: string; label: string; tone: string }[] = [
    { value: `${years}`, label: "years shipping production systems", tone: "bg-lavender" },
    { value: "~80", label: "client builds through Techvault", tone: "bg-chip" },
    { value: `${liveClientSites}`, label: "client sites still live", tone: "bg-butter" },
    { value: `${PROJECTS.length + CLOUD_PROJECTS.length}`, label: "products & cloud builds in 2026", tone: "bg-mint" },
  ];

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section>
          <Container className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-between gap-16 pb-10 pt-10 md:pt-16">
            <Reveal onLoad className="flex flex-wrap gap-1.5">
              {AVAILABILITY.open && <Status active>{AVAILABILITY.headline}</Status>}
              <Status>{AVAILABILITY.timezone}</Status>
              <p className="w-full pt-3 font-mono text-[0.8rem] uppercase tracking-[0.06em] text-ink-soft">
                Kayode Oguntan · Full-stack developer &amp; cloud engineer · Lagos, Nigeria
              </p>
            </Reveal>

            <Reveal onLoad delay={0.08}>
              <PixelTitle
                as="h1"
                size="display"
                words={["Full-stack", "products,", "and the", "cloud", "they run on."]}
                tones={["chip", "lavender", "chip", "mint", "chip"]}
               
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
              <Reveal onLoad delay={0.16} className="md:col-span-7">
                <p className="max-w-[54ch] text-lg leading-relaxed text-ink-soft text-pretty md:text-xl">
                  Music and code are the two things I can&rsquo;t stop doing.{" "}
                  <Link href="/work/burti" className="rounded-sq bg-lavender px-1.5 text-ink hover:bg-ink hover:text-paper">
                    Burti
                  </Link>{" "}
                  is where they meet: Nigerian artists get paid by the fans who love them, not by streaming payouts that barely
                  register. The rest of the time I ship products end to end, from{" "}
                  <Link href="/work/pagewrit" className="rounded-sq bg-lavender px-1.5 text-ink hover:bg-ink hover:text-paper">
                    a native Mac app
                  </Link>{" "}
                  to the cloud network under it. If you have something you want built, or you just want to talk music,{" "}
                  <a href="#contact" className="rounded-sq bg-butter px-1.5 text-ink hover:bg-ink hover:text-paper">
                    let&rsquo;s talk
                  </a>
                  .
                </p>
                <div className="mt-8">
                  <HireActions />
                </div>
              </Reveal>
              <Reveal onLoad delay={0.24} className="md:col-span-5">
                <dl className="grid grid-cols-2 gap-1.5">
                  {stats.map((s, i) => (
                    <div key={s.label} className={`${i % 3 === 0 ? "chip-sq" : "chip-pill"} ${s.tone} flex flex-col justify-between gap-3 px-5 py-4 ${i % 3 === 0 ? "" : "rounded-[28px]"}`}>
                      <dd className="font-pixel text-4xl leading-none">{s.value}</dd>
                      <dt className="text-sm leading-snug text-ink/75">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </Container>
        </section>

        <Container>
          <section id="work" className="scroll-mt-20 pt-24 md:pt-32">
            <SectionHeader index="01" words={["Selected", "work"]} tones={["lavender", "chip"]}>
              Products I designed, built and shipped, end to end or as the engineering half of a small team.
            </SectionHeader>
            <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-12">
              {featured.map((p, i) => (
                <Reveal
                  key={p.slug}
                  className={i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5 md:mt-28" : "md:col-span-8 md:col-start-3"}
                >
                  <WorkCard project={p} kind="product" tall={i === 1} priority={i === 0} />
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Link href="/work" className="chip-pill inline-flex h-12 items-center bg-chip px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em] hover:bg-ink hover:text-paper">
                All work ({PROJECTS.length + CLOUD_PROJECTS.length + WORDPRESS_PROJECTS.length}) →
              </Link>
            </div>
          </section>

          <section id="infrastructure" className="scroll-mt-20 pt-24 md:pt-32">
            <SectionHeader index="02" words={["The", "cloud", "half"]} tones={["chip", "mint", "chip"]}>
              AWS and Azure networks defined in Terraform: private subnets, load balancers, bastions and hub-and-spoke routing.
            </SectionHeader>
            <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
              {CLOUD_PROJECTS.map((p) => (
                <Reveal key={p.slug}>
                  <WorkCard project={p} kind="cloud" />
                </Reveal>
              ))}
            </div>
          </section>

          <section id="stack" className="scroll-mt-20 pt-24 md:pt-32">
            <SectionHeader index="03" words={["Every", "layer,", "one", "engineer"]} tones={["chip", "pink", "chip", "butter"]}>
              The stack, organised the way the software actually runs, from the interface down to the network, with the
              shipped work behind each layer.
            </SectionHeader>
            <ArchitectureMap />
          </section>

          <section id="services" className="scroll-mt-20 pt-24 md:pt-32">
            <SectionHeader index="04" words={["Hire", "me", "for"]} tones={["chip", "lavender", "chip"]}>
              Full-time, contract, or a single well-scoped build.
            </SectionHeader>
            <Services />
          </section>

          <section id="experience" className="scroll-mt-20 pb-24 pt-24 md:pb-32 md:pt-32">
            <SectionHeader index="05" words={[`${years} years,`, "since", "2018"]} tones={["butter", "chip", "chip"]}>
              From client sites at Techvault and Lightbulb Concept to owning the whole stack.
            </SectionHeader>
            <Experience />
          </section>
        </Container>
      </main>
      <ContactCTA index="06" />
      <Footer />
    </>
  );
}
