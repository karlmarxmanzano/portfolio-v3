import { Pills } from "@/components/ui/pill";
import type { Project } from "@/types/project";
import Link from "next/link";
import ArrowLink from "@/components/ui/arrow-link";
import Shift from "@/components/ui/shift";

interface Props {
  project: Project
}

const SelectedWorkCard = ({ project }: Props) => {
  return (
    <li className="border-t border-border py-9 first:border-t-0 first:pt-1">
      <div className="mb-[22px] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="m-0 text-[30px] font-bold tracking-[-0.02em] max-[760px]:text-[26px]">
          <Link
            href={`/case-study/${project.slug}`} className="text-foreground transition-colors hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="m-0 font-mono text-[13px] text-muted-foreground">{project.meta}</p>
      </div>
      <Shift before={project.before} after={project.after} />
      <p className="mb-3.5 max-w-[620px] text-base">{project.cardSummary}</p>
      <Pills items={project.cardTags} />
      <div className="mt-2.5 flex flex-wrap gap-x-[18px] gap-y-1">
        <ArrowLink href={`/case-study/${project.slug}`} className="text-[15px] font-semibold">Read the case study</ArrowLink>
        {project.liveUrl && <ArrowLink href={project.liveUrl} kind="external" className="text-[15px] font-semibold">{project.liveLabel}</ArrowLink>}
      </div>
    </li>
  )
}

export default SelectedWorkCard
