import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import StackGroup from "./stack-group";
import { stack } from "@/constants/home";

const StackSection = () => {
  return (
    <Section id="stack">
      <SectionHeader>
        <SectionTitle>Stack</SectionTitle>
      </SectionHeader>
      <p className="-mt-3 mb-5 text-[15px] text-muted-foreground">{stack.note}</p>
      <dl className="m-0">
        {stack.groups.map((group) => <StackGroup key={group.name} group={group} />)}
      </dl>
      <p className="mb-0 mt-[18px] text-[15px] text-muted-foreground">{stack.learning}</p>
    </Section>
  )
}

export default StackSection
