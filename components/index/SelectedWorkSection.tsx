import Section, { SectionHeader, SectionTitle } from "@/components/ui/Section";
import SelectedWorkCard from "./SelectedWorkCard";
import { projects } from "@/lib/data";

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