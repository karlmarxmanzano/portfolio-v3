import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/project";

interface Props {
  project: Project
}

const NextCaseStudy = ({ project }: Props) => {
  return (
    <Link
      href={`/case-study/${project.slug}`}
      className="group mb-6 mt-[72px] block rounded-2xl border border-border bg-surface px-8 py-7 text-foreground transition-colors hover:border-accent focus-visible:border-accent max-[860px]:px-5 max-[860px]:py-[22px]"
    >
      <span className="block text-sm text-muted-foreground">Next case study</span>
      <span className="mb-1.5 mt-1 flex items-center text-[32px] font-bold tracking-[-0.02em] group-hover:text-accent group-focus-visible:text-accent max-[860px]:text-[26px]">
        {project.name}
        <ArrowRight
          aria-hidden="true"
          className="ml-[.35em] size-[0.9em] text-accent transition-transform duration-200 group-hover:translate-x-[3px]"
        />
      </span>
      <span className="block text-base text-muted-foreground">{project.nextLine}</span>
    </Link>
  )
}

export default NextCaseStudy
