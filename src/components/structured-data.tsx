import { CONTACT, EDUCATION, PERSON, SITE_URL } from "@/lib/content";

/**
 * Person + WebSite schema (JSON-LD). Tells search engines who Kay is, what he
 * does, where he is, and that GitHub and LinkedIn are the same person, which
 * is what produces a clean result for a name search.
 */
export function StructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PERSON.name,
    alternateName: "Kay Oguntan",
    jobTitle: "Full-Stack Developer and Cloud Engineer",
    description: PERSON.seoDescription,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    email: `mailto:${CONTACT.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    knowsLanguage: ["English", "Yoruba", "Nigerian Pidgin"],
    knowsAbout: [
      "Full-stack development",
      "Cloud engineering",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Swift",
      "SwiftUI",
      "AWS",
      "Microsoft Azure",
      "Terraform",
      "Docker",
      "Paystack",
    ],
    alumniOf: EDUCATION.map((e) => ({ "@type": "EducationalOrganization", name: e.org })).filter(
      (o, i, all) => all.findIndex((x) => x.name === o.name) === i,
    ),
    sameAs: [CONTACT.github, CONTACT.linkedin],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: PERSON.name,
    publisher: { "@id": `${SITE_URL}/#person` },
  };
  return (
    <script
      type="application/ld+json"
      // Static, build-time data from content.ts only; no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify([person, website]) }}
    />
  );
}
