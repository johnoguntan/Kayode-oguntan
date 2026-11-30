import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { Container, PixelTitle } from "@/components/ui";
import { ARTICLES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building products and cloud infrastructure: payments, private media, natural-language parsing and networking on AWS and Azure.",
  alternates: { canonical: "/writing" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function WritingPage() {
  // Hidden until the first article exists, so there's never an empty page.
  if (ARTICLES.length === 0) notFound();
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Nav active="writing" />
      <main>
        <Container className="pb-24 pt-10 md:pb-32 md:pt-16">
          <Reveal onLoad>
            <PixelTitle as="h1" size="display" words={["Writing"]} tones={["butter"]} />
            <p className="mt-6 max-w-[56ch] text-lg text-ink-soft text-pretty">
              Notes from the work: the decisions, the bugs, and what I&rsquo;d do again.
            </p>
          </Reveal>
          <ol className="mt-12 border-t border-line">
            {articles.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Reveal>
                  <Link href={`/writing/${a.slug}`} className="group grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:gap-8">
                    <span className="font-mono text-label uppercase text-ink-faint md:col-span-3 md:pt-1.5">{fmt(a.date)}</span>
                    <span className="md:col-span-9">
                      <span className="block text-2xl font-medium tracking-tight group-hover:underline">{a.title}</span>
                      <span className="mt-2 block max-w-[64ch] text-ink-soft">{a.summary}</span>
                      <span className="mt-3 flex flex-wrap gap-1.5">
                        {a.tags.map((t) => (
                          <span key={t} className="rounded-sq bg-chip px-2 py-1 font-mono text-label uppercase">{t}</span>
                        ))}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </main>
      <Footer />
    </>
  );
}
