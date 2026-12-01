import Section, { SectionHeader, SectionTitle } from "@/components/ui/Section";
import { about } from "@/lib/data";

const AboutSection = () => {
  return (
    <Section id="about">
      <SectionHeader>
        <SectionTitle>About</SectionTitle>
      </SectionHeader>
      {about.map((p) => <p key={p} className="mb-3.5">{p}</p>)}
    </Section>
  )
}

export default AboutSection
