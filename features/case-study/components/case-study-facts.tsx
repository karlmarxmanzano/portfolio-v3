import ArrowLink from "@/components/ui/arrow-link";
import { Pills } from "@/components/ui/pill";
import type { Project } from "@/types/project";

interface Props {
  project: Project
}

const CaseStudyFacts = ({ project }: Props) => {
  return (
    <aside aria-label="Project facts" className="sticky top-[88px] self-start [grid-area:aside] max-[860px]:static">
      <dl className="m-0 grid gap-[18px] max-[860px]:grid-cols-2">
        {project.facts.map((f) => (
          <div key={f.label} className="border-l-2 border-accent pl-3.5">
            <dt className="text-[13px] text-muted-foreground">{f.label}</dt>
            <dd className="m-0 mt-0.5 text-base font-semibold leading-[1.4] text-foreground">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-[30px]">
        <h2 className="mb-2.5 text-[13px] font-medium text-muted-foreground">Stack</h2>
        <Pills items={project.stack} className="m-0" />
      </div>
      <div className="mt-[30px]">
        <h2 className="mb-2.5 text-[13px] font-medium text-muted-foreground">Live site</h2>
        <p className="m-0 text-[15px]">
          {project.liveUrl ? <ArrowLink href={project.liveUrl} kind="external">{project.liveLabel}</ArrowLink> : project.liveLabel}
        </p>
      </div>
    </aside>
  )
}

export default CaseStudyFacts
