import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { WorkCard, ClientCard } from "@/components/work-card";
import { Container, PixelTitle, SectionHeader } from "@/components/ui";
import { CLOUD_PROJECTS, PROJECTS, WORDPRESS_PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Products, cloud infrastructure, and client web builds by Kayode Oguntan.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const total = PROJECTS.length + CLOUD_PROJECTS.length + WORDPRESS_PROJECTS.length;
  const groups = [
    { id: "products", label: "Products", count: PROJECTS.length, tone: "bg-lavender" },
    { id: "infrastructure", label: "Cloud", count: CLOUD_PROJECTS.length, tone: "bg-mint" },
    { id: "client-web", label: "Client web", count: WORDPRESS_PROJECTS.length, tone: "bg-butter" },
  ];

  return (
    <>
      <Nav active="work" />
      <main>
        <Container className="pb-6 pt-10 md:pt-16">
          <Reveal onLoad className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div className="flex items-start gap-3">
              <PixelTitle as="h1" size="display" words={["All", "work"]} tones={["chip", "lavender"]} />
              <span className="pt-3 font-mono text-lg text-ink-faint">({total})</span>
            </div>
            <nav aria-label="Filter by kind" className="flex flex-col items-start gap-1.5 md:items-end">
              <span className="font-mono text-label uppercase text-ink-faint">Jump to</span>
              {groups.map((g, i) => (
                <a key={g.id} href={`#${g.id}`} className={`${i % 2 ? "chip-pill" : "chip-sq"} ${g.tone} px-2.5 py-1.5 font-mono text-label uppercase hover:bg-ink hover:text-paper`}>
                  {g.label} ({g.count})
                </a>
              ))}
              <span className="mt-2 font-mono text-label uppercase text-ink-faint">Since 2018 → ∞</span>
            </nav>
          </Reveal>
        </Container>

        <Container>
          <section id="products" className="scroll-mt-20 pt-16">
            <SectionHeader index="01" words={["Products"]} tones={["lavender"]}>
              Built end to end, or as technical partner.
            </SectionHeader>
            <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.slug} className={i % 2 === 1 ? "md:mt-16" : ""}>
                  <WorkCard project={p} kind="product" priority={i === 0} />
                </Reveal>
              ))}
            </div>
          </section>

          <section id="infrastructure" className="scroll-mt-20 pt-24">
            <SectionHeader index="02" words={["Cloud"]} tones={["mint"]}>
              Networking and deployment on AWS and Azure.
            </SectionHeader>
            <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
              {CLOUD_PROJECTS.map((p) => (
                <Reveal key={p.slug}>
                  <WorkCard project={p} kind="cloud" />
                </Reveal>
              ))}
            </div>
          </section>

          <section id="client-web" className="scroll-mt-20 pb-24 pt-24 md:pb-32">
            <SectionHeader index="03" words={["Client", "web"]} tones={["butter", "chip"]}>
              Built from scratch during the Lightbulb Concept and Techvault years. Close to 80 projects went through Techvault
              alone. These are the ones still live today.
            </SectionHeader>
            <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {WORDPRESS_PROJECTS.map((p, i) => (
                <li key={p.slug}>
                  <Reveal>
                    <ClientCard project={p} index={i} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
