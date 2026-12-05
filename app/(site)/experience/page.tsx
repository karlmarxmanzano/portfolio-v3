import type { Metadata } from "next";
import ExperienceHero from "@/features/experience/components/experience-hero";
import ExperienceGroupSection from "@/features/experience/components/experience-group-section";
import JsonLd from "@/components/json-ld";
import { experience, experiencePage } from "@/constants/experience";
import { site } from "@/constants/site";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: `${experiencePage.title} | ${site.name}`, description: experiencePage.description, path: "/experience" });

const jsonLd = {
  "@context": "https://schema.org",
  ...breadcrumbs([
    { name: "Home", path: "/" },
    { name: experiencePage.title, path: "/experience" },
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
