import type { MetadataRoute } from "next";

const siteUrl = "https://karlmarxmanzano.com";

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

export default robots
