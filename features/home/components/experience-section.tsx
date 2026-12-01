import Section, { SectionAction, SectionHeader, SectionTitle } from "@/components/ui/section";
import ArrowLink from "@/components/ui/arrow-link";
import ExperienceCard from "./experience-card";
import { homeExperience } from "@/constants/home";

const ExperienceSection = () => {
  return (
    <Section id="experience">
      <SectionHeader>
        <SectionTitle>Experience</SectionTitle>
        <SectionAction>
          <ArrowLink href="/experience" className="-my-3.5 text-muted-foreground max-[680px]:-mb-3.5 max-[680px]:-mt-2">
            Full history
          </ArrowLink>
        </SectionAction>
      </SectionHeader>
      <ol className="m-0 list-none p-0">
        {homeExperience.map((role) => <ExperienceCard key={role.title} role={role} />)}
      </ol>
    </Section>
  )
}

export default ExperienceSection
