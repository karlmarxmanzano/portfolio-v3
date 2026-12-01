import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import type { ExperienceSection } from "@/types/experience";
import ExperienceRoleCard from "./experience-role-card";

interface Props {
  group: ExperienceSection
}

// "Independent contractor" -> "independent-contractor", so each group can be linked to
const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const ExperienceGroupSection = ({ group }: Props) => {
  // intro is "meta|text", education is "degree · school · years"
  const [introMeta, introText] = group.intro ? group.intro.split("|") : [];
  const [degree, ...educationDetails] = group.education ? group.education.split(" · ") : [];

  return (
    <Section id={slugify(group.title)} className="py-8 max-[680px]:py-8 last:pb-14">
      <SectionHeader>
        <SectionTitle>{group.title}</SectionTitle>
      </SectionHeader>
      {group.intro && (
        <p className="-mt-2 mb-7 text-base text-muted-foreground">
          <span className="mb-1 inline-block font-mono text-[13px]">{introMeta}</span>
          <br />
          {introText}
        </p>
      )}
      {group.education && (
        <p>
          <strong className="font-semibold text-foreground">{degree}</strong>
          <br />
          {educationDetails.join(" · ")}
        </p>
      )}
      {group.roles.length > 0 && (
        <ol className="m-0 list-none p-0">
          {group.roles.map((role) => <ExperienceRoleCard key={role.title} role={role} />)}
        </ol>
      )}
    </Section>
  )
}

export default ExperienceGroupSection
