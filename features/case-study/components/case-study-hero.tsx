import ArrowLink from "@/components/ui/arrow-link";
import Shift from "@/components/ui/shift";
import type { Project } from "@/types/project";

interface Props {
  project: Project
}

const CaseStudyHero = ({ project }: Props) => {
  return (
    <>
      <nav aria-label="Breadcrumb" className="pt-8">
        <ArrowLink href="/#work" kind="back" className="font-mono text-[13px] text-muted-foreground">
          All case studies
        </ArrowLink>
      </nav>
      <header className="pt-3">
        <h1 className="mb-1.5 mt-2 text-[clamp(38px,6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">{project.name}</h1>
        <p className="mb-[18px] font-mono text-[13px] text-muted-foreground">{project.meta}</p>
        <p className="m-0 max-w-[680px] text-[20px]">{project.lead}</p>
        <Shift before={project.before} after={project.after} size="lg" />
      </header>
    </>
  )
}

export default CaseStudyHero
