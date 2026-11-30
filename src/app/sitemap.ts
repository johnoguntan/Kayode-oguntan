import type { MetadataRoute } from "next";
import { SITE_URL, CASE_STUDIES, ARTICLES } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...CASE_STUDIES.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(ARTICLES.length > 0
      ? [
          { url: `${SITE_URL}/writing`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
          ...ARTICLES.map((a) => ({
            url: `${SITE_URL}/writing/${a.slug}`,
            lastModified: new Date(a.date),
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : []),
  ];
}
