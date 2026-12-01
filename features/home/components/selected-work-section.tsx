import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import SelectedWorkCard from "./selected-work-card";
import { projects } from "@/constants/projects";

const SelectedWorkSection = () => {
  return (
    <Section id="work">
      <SectionHeader>
        <SectionTitle>Selected work</SectionTitle>
      </SectionHeader>
      <ul className="m-0 list-none p-0">
        {projects.map((p) => <SelectedWorkCard key={p.slug} project={p} />)}
      </ul>
    </Section>
  )
}

export default SelectedWorkSection