import type { MetadataRoute } from "next";
import { CONTENT_UPDATED_AT, SITE_URL } from "@/data/margarethData";
import { SEO_PAGES } from "@/data/seoPages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(CONTENT_UPDATED_AT),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SEO_PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}/`,
      lastModified: new Date(CONTENT_UPDATED_AT),
      changeFrequency: "monthly" as const,
      priority: p.kind === "tema" ? 0.7 : 0.8,
    })),
  ];
}
