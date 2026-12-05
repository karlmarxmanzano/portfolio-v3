import type { Metadata } from "next";
import { site } from "@/constants/site";

export const siteTitle = `${site.name} · ${site.role}`;
export const siteDescription =
  "Karl Marx Manzano is a Senior Full-Stack Developer with 8+ years building multi-tenant SaaS platforms and AI features with Laravel, Vue.js and Nuxt.js. Case studies, work history and contact.";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

type Image = { url: string; width: number; height: number; alt: string };

const defaultImage: Image = { url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle };

// Next.js replaces (not merges) a parent's openGraph/twitter objects, so every page builds the full set here.
export const pageMetadata = ({
  title,
  description,
  path,
  type = "website",
  image = defaultImage,
}: {
  title: string; // full title, used as-is (no layout template)
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  image?: Image;
}): Metadata => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type, title, description, url: path, siteName: site.name, locale: "en_US", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const personRef = { "@id": absoluteUrl("/#person") };

export const person = {
  "@type": "Person",
  "@id": personRef["@id"],
  name: site.name,
  jobTitle: site.role,
  url: absoluteUrl("/"),
  image: absoluteUrl(site.portrait),
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["Laravel", "PHP", "Vue.js", "Nuxt.js", "TypeScript", "Multi-tenant SaaS", "Domain-Driven Design", "Clean architecture", "Test-Driven Development", "Microservices", "LLM integration", ".NET Core"],
};
