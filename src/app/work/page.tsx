import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { WorkFeed } from "@/components/work-feed";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { PROJECTS, WORDPRESS_PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-content px-6">
        <section className="py-16 md:py-20">
          <Reveal>
            <h1 className="max-w-[24ch] text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
              Work
            </h1>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-4 max-w-[55ch] text-ink-soft">
              Full-stack and cloud builds, plus WordPress client work from
              earlier in my career, in the order they happened. Screenshots
              and live links go in as each project is ready to show publicly.
            </p>
          </Reveal>
        </section>

        <section className="pb-16 md:pb-20">
          <Reveal>
            <h2 className="text-lg font-medium tracking-tight text-ink">
              Full-stack &amp; cloud
            </h2>
          </Reveal>
          <div className="mt-4">
            <WorkFeed projects={PROJECTS} expanded />
          </div>
        </section>

        <section className="border-t border-line pb-16 pt-16 md:pb-20 md:pt-20">
          <Reveal>
            <h2 className="text-lg font-medium tracking-tight text-ink">
              WordPress &amp; CMS
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-2 max-w-[55ch] text-sm text-ink-soft">
              Client sites built from scratch during the Lightbulb Concept and
              Techvault years — live, in production, for real businesses.
            </p>
          </Reveal>
          <div className="mt-4">
            <WorkFeed projects={WORDPRESS_PROJECTS} expanded />
          </div>
        </section>
      </main>
      <Footer />
      <ThemeToggle />
    </>
  );
}
