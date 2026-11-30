import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui";
import { ARTICLES, CASE_STUDIES, PERSON, SITE_URL } from "@/lib/content";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = ARTICLES.find((x) => x.slug === params.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/writing/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.summary, publishedTime: a.date },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = ARTICLES.find((x) => x.slug === params.slug);
  if (!a) notFound();
  const project = a.project ? CASE_STUDIES.find((p) => p.slug === a.project) : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.summary,
    datePublished: a.date,
    url: `${SITE_URL}/writing/${a.slug}`,
    author: { "@id": `${SITE_URL}/#person`, name: PERSON.name },
    keywords: a.tags.join(", "),
  };

  return (
    <>
      <Nav active="writing" />
      <main>
        <Container className="pb-24 pt-10 md:pb-32">
          <article className="mx-auto max-w-[68ch]">
            <Link href="/writing" className="font-mono text-label uppercase text-ink-faint hover:text-ink">← All writing</Link>
            <h1 className="mt-6 text-title font-semibold leading-tight text-balance">{a.title}</h1>
            <p className="mt-4 font-mono text-label uppercase text-ink-faint">
              {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {PERSON.name}
            </p>
            <div className="mt-10 space-y-10 text-lg leading-relaxed">
              {a.sections.map((s, i) => (
                <section key={i} className="space-y-5">
                  {s.heading && <h2 className="font-pixel text-2xl">{s.heading}</h2>}
                  {s.paragraphs.map((p) => (
                    <p key={p} className="text-pretty">{p}</p>
                  ))}
                  {s.code && (
                    <pre className="overflow-x-auto rounded-card bg-night p-5 font-mono text-sm leading-relaxed text-paper">
                      <code>{s.code.text}</code>
                    </pre>
                  )}
                </section>
              ))}
            </div>
            {project && (
              <Link href={`/work/${project.slug}`} className="mt-14 flex items-center justify-between gap-4 rounded-card bg-raised p-6 hover:bg-chip">
                <span>
                  <span className="block font-mono text-label uppercase text-ink-faint">From the case study</span>
                  <span className="mt-1 block text-xl font-medium">{project.name}</span>
                </span>
                <span aria-hidden>→</span>
              </Link>
            )}
          </article>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </main>
      <Footer />
    </>
  );
}
