import type { MetadataRoute } from "next";
import { site } from "@/constants/site";

const siteUrl = site.url;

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
