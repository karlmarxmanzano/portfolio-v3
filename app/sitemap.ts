import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

const siteUrl = "https://karlmarxmanzano.com";

const sitemap = (): MetadataRoute.Sitemap => {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/experience`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projects.map((p) => ({
      url: `${siteUrl}/case-study/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

export default sitemap
