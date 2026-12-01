import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import AiWorkCard from "./ai-work-card";
import { aiWork } from "@/constants/home";

const AiWorkSection = () => {
  return (
    <Section id="ai">
      <SectionHeader>
        <SectionTitle>AI work</SectionTitle>
      </SectionHeader>
      <p className="-mt-3 mb-5 text-[15px] text-muted-foreground">{aiWork.note}</p>
      <ul className="m-0 list-none p-0">
        {aiWork.items.map((item) => <AiWorkCard key={item.id} item={item} />)}
      </ul>
    </Section>
  )
}

export default AiWorkSection
