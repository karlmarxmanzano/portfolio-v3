import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import { about } from "@/constants/home";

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
