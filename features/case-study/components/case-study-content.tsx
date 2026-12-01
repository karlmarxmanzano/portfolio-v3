import Image from "next/image";
import Todo from "@/components/ui/todo";
import type { Project } from "@/types/project";

interface Props {
  project: Project
}

const CaseStudyContent = ({ project }: Props) => {
  return (
    <div className="max-w-[640px] [grid-area:main] [&_h2]:mb-3.5 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:tracking-[-0.01em] [&_h2:first-child]:mt-0 [&_p]:mb-3.5 [&_p]:text-[17px]">
      <h2>The problem</h2>
      {project.problem.map((t) => <p key={t}>{t}</p>)}

      <h2>What I did</h2>
      <ul className="list-disc pl-5">
        {/* Items may contain <code> tags from constants/cases.json */}
        {project.did.map((t) => (
          <li key={t} className="mb-2.5 text-[17px]" dangerouslySetInnerHTML={{ __html: t }} />
        ))}
      </ul>

      {project.screenshot ? (
        <Image
          src={project.screenshot.src}
          width={project.screenshot.width}
          height={project.screenshot.height}
          alt={project.screenshot.alt}
          sizes="(max-width: 860px) 100vw, 640px"
          className="my-5 h-auto w-full rounded-[10px] border border-border"
        />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder for a screenshot of ${project.name}`}
          className="my-5 rounded-[10px] border border-dashed border-muted-foreground px-5 py-10 text-center font-mono text-[13px] text-muted-foreground"
        >
          {project.screenshotHint} <Todo>[add image with descriptive alt text]</Todo>
        </div>
      )}

      <h2>Result</h2>
      <p>{project.result}</p>
    </div>
  )
}

export default CaseStudyContent
