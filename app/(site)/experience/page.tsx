import type { Metadata } from "next";
import ExperienceHero from "@/features/experience/components/experience-hero";
import ExperienceGroupSection from "@/features/experience/components/experience-group-section";
import JsonLd from "@/components/json-ld";
import { experience } from "@/constants/experience";
import { site } from "@/constants/site";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

const title = "Experience";
const description =
  "Full work history of Karl Marx Manzano: EtonHouse International School, Buildovate, Localmicrosites, Winterwind, NRBY and more. Laravel, Vue/Nuxt, AI/LLM integration, .NET Core.";

export const metadata: Metadata = pageMetadata({ title: `${title} | ${site.name}`, description, path: "/experience" });

const jsonLd = {
  "@context": "https://schema.org",
  ...breadcrumbs([
    { name: "Home", path: "/" },
    { name: title, path: "/experience" },
  ]),
};

const ExperiencePage = () => {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ExperienceHero />
      {experience.map((group) => <ExperienceGroupSection key={group.title} group={group} />)}
    </>
  );
}

export default ExperiencePage
