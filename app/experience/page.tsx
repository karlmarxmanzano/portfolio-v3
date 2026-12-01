import type { Metadata } from "next";
import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceGroupSection from "@/components/experience/ExperienceGroupSection";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Full work history of Karl Marx Manzano: EtonHouse International School, Buildovate, Localmicrosites, Winterwind, NRBY and more. Laravel, Vue/Nuxt, AI/LLM integration, .NET Core.",
  alternates: { canonical: "/experience" },
};

const ExperiencePage = () => {
  return (
    <>
      <ExperienceHero />
      {experience.map((group) => <ExperienceGroupSection key={group.title} group={group} />)}
    </>
  );
}

export default ExperiencePage
