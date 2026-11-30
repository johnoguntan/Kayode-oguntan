import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { HireActions } from "@/components/hire-actions";
import { FlowDiagram } from "@/components/flow-diagram";
import { KIND_LABEL, KIND_TONE, type Kind, Container, Stack, Status, isActiveStatus } from "@/components/ui";
import { CASE_STUDIES, CLOUD_PROJECTS, PERSON } from "@/lib/content";

// Only projects with a caseStudy get a page; every section renders only when
// its field is filled in — an unwritten section is absent, not padded.
export function generateStaticParams() {
  return CASE_STUDIES.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = CASE_STUDIES.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} case study`,
    description: metaDescription(project.oneLiner),
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name}: a case study by ${PERSON.name}`, description: metaDescription(project.oneLiner) },
  };
}

/** Search engines cut descriptions around 155 characters: trim at a word boundary. */
function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const TONE_BG: Record<string, string> = { lavender: "bg-lavender", mint: "bg-mint", butter: "bg-butter" };

function Panel({ title, children, tone = "raised" }: { title: string; children: React.ReactNode; tone?: "raised" | "night" }) {
  return (
    <Reveal>
      <section className={`rounded-card p-6 md:p-10 ${tone === "night" ? "bg-night text-paper" : "bg-raised"}`}>
        <h2 className="font-pixel text-title font-medium">{title}</h2>
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  );
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const index = CASE_STUDIES.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();
  const project = CASE_STUDIES[index];
  const cs = project.caseStudy!;
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const kind: Kind = CLOUD_PROJECTS.some((p) => p.slug === project.slug) ? "cloud" : "product";
  const kindBg = TONE_BG[KIND_TONE[kind]];
  const [first, ...rest] = project.name.split(" ");

  return (
    <>
      <Nav active="work" />
      <main>
        <Container className="flex flex-col gap-12 pb-10 pt-8 lg:flex-row lg:items-start">
          {/* Pinned story column */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:w-[26rem] lg:shrink-0">
            <Reveal onLoad>
              <Link href="/work" className="font-mono text-label uppercase text-ink-faint hover:text-ink">
                ← All work
              </Link>
            </Reveal>
            <Reveal onLoad delay={0.05}>
              <h1 className="flex flex-wrap gap-1.5 font-pixel font-medium" aria-label={project.name}>
                <span aria-hidden className={`chip-pill px-5 pb-2 pt-1 text-[clamp(2.5rem,5vw,4rem)] leading-none ${kindBg}`}>
                  {first}
                </span>
                {rest.length > 0 && (
                  <span aria-hidden className="chip-sq self-center bg-chip px-3 pb-1 pt-0.5 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight">
                    {rest.join(" ")}
                  </span>
                )}
              </h1>
            </Reveal>
            <Reveal onLoad delay={0.1} className="flex flex-wrap gap-1.5">
              <span className={`rounded-sq px-2 py-1 font-mono text-label uppercase ${kindBg}`}>{KIND_LABEL[kind]}</span>
              {project.role && <span className="rounded-sq bg-chip px-2 py-1 font-mono text-label uppercase">{project.role}</span>}
              <span className="rounded-sq bg-chip px-2 py-1 font-mono text-label uppercase">{cs.timeline ?? project.year}</span>
              <Status active={isActiveStatus(project.status)}>{project.status}</Status>
            </Reveal>
            <Reveal onLoad delay={0.14} className="flex flex-col gap-4">
              <p className="text-lg leading-relaxed text-pretty">{cs.problem ?? project.oneLiner}</p>
              {cs.role && <p className="leading-relaxed text-ink-soft text-pretty">{cs.role}</p>}
              {cs.result && (
                <p className="leading-relaxed text-pretty">
                  <span className="mr-2 rounded-sq bg-butter px-1.5 py-0.5 font-mono text-label uppercase">Result</span>
                  {cs.result}
                </p>
              )}
            </Reveal>
            <Reveal onLoad delay={0.18}>
              <Stack items={project.stack} />
            </Reveal>
            {(project.links.demo || project.links.repo) && (
              <Reveal onLoad delay={0.22} className="flex flex-wrap gap-1.5">
                {project.links.demo && (
                  <>
                    <a href={project.links.demo} target="_blank" rel="noreferrer" className="chip-pill inline-flex h-12 items-center bg-ink px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-paper">
                      Visit {project.links.demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </a>
                    <a href={project.links.demo} target="_blank" rel="noreferrer" aria-label="Open live site" className="chip-sq inline-flex h-12 w-12 items-center justify-center bg-chip hover:bg-butter">
                      ↗
                    </a>
                  </>
                )}
                {project.links.repo && (
                  <a href={project.links.repo} target="_blank" rel="noreferrer" className="chip-sq inline-flex h-12 items-center bg-chip px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em] hover:bg-ink hover:text-paper">
                    Source on GitHub ↗
                  </a>
                )}
              </Reveal>
            )}
          </aside>

          {/* Evidence column */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {project.image ? (
              <Reveal onLoad delay={0.1}>
                <figure className="overflow-hidden rounded-card bg-night p-3 sm:p-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[6px]">
                    <Image src={project.image} alt={`${project.name} screenshot`} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
                  </div>
                </figure>
              </Reveal>
            ) : project.diagram ? (
              <Reveal onLoad delay={0.1}>
                <figure className="rounded-card bg-night p-6 md:p-10">
                  <FlowDiagram nodes={project.diagram} onDark />
                </figure>
              </Reveal>
            ) : null}

            {project.gallery && project.gallery.length > 0 && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {project.gallery.map((g, i) => (
                  <Reveal key={g.src} className={project.gallery!.length % 2 === 1 && i === 0 ? "md:col-span-2" : ""}>
                    <figure className="rounded-card bg-raised p-3">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[6px]">
                        <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
                      </div>
                      <figcaption className="px-1 pb-1 pt-3 text-sm text-ink-soft">{g.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}

            {(cs.hardPart || cs.flow) && (
              <Panel title={cs.flow ? "How it stays private" : "The hard part"} tone="night">
                {cs.flow && <FlowDiagram nodes={cs.flow} onDark className="mb-8" />}
                {cs.hardPart && <p className="max-w-[62ch] text-lg leading-relaxed text-paper/85">{cs.hardPart}</p>}
              </Panel>
            )}

            {cs.built && cs.built.length > 0 && (
              <Panel title="What I built">
                <ol className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
                  {cs.built.map((item, i) => (
                    <li key={item} className="flex gap-4 leading-relaxed">
                      <span className="pt-0.5 font-mono text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </Panel>
            )}

            {cs.decisions && cs.decisions.length > 0 && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
                {cs.decisions.map((d, i) => (
                  <Reveal key={d.choice}>
                    <div className="flex h-full flex-col gap-3 rounded-card bg-raised p-6">
                      <span className={`${i % 2 ? "chip-pill" : "chip-sq"} self-start px-2 py-1 font-mono text-label uppercase ${kindBg}`}>
                        Decision {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-semibold leading-snug">{d.choice}</h3>
                      <p className="leading-relaxed text-ink-soft">{d.why}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}

            {project.proof && (
              <Panel title="In their words">
                <blockquote className="text-xl leading-relaxed">{project.proof}</blockquote>
              </Panel>
            )}

            <Reveal>
              <section className="flex flex-col gap-6 rounded-card bg-butter p-6 md:p-10">
                <h2 className="font-pixel text-title font-medium">Need something like this built?</h2>
                <HireActions />
              </section>
            </Reveal>

            {next && next.slug !== project.slug && (
              <Reveal>
                <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-card bg-night p-6 text-paper md:p-10">
                  <span className="flex flex-col gap-3">
                    <span className="font-mono text-label uppercase text-night-soft">Next case study</span>
                    <span className="font-pixel text-[clamp(2rem,5vw,3.5rem)] leading-none">{next.name}</span>
                  </span>
                  <span aria-hidden className="chip-pill inline-flex h-16 w-16 shrink-0 items-center justify-center bg-lavender text-2xl text-ink group-hover:bg-butter">
                    →
                  </span>
                </Link>
              </Reveal>
            )}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
