"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import Container from "@/components/ui/Container"

const SectionContext = React.createContext<{ titleId: string } | null>(null)

const Section = ({
  id,
  wide = false,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { wide?: boolean }) => {
  const generatedId = React.useId()
  const titleId = id ? `${id}-title` : generatedId

  return (
    <SectionContext.Provider value={{ titleId }}>
      <section
        data-slot="section"
        id={id}
        aria-labelledby={titleId}
        className={cn("py-16 max-[680px]:py-12", className)}
        {...props}
      >
        <Container wide={wide}>{children}</Container>
      </section>
    </SectionContext.Provider>
  )
}

const SectionHeader = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="section-header"
      className={cn(
        "mb-7 flex items-baseline justify-between gap-3 border-b border-border pb-3.5 max-[680px]:flex-col max-[680px]:items-start max-[680px]:gap-0.5",
        className
      )}
      {...props}
    />
  )
}

const SectionTitle = ({ id, className, ...props }: React.ComponentProps<"h2">) => {
  const sectionTitleId = React.useContext(SectionContext)?.titleId

  return (
    <h2
      data-slot="section-title"
      id={id ?? sectionTitleId}
      className={cn(
        "m-0 font-mono text-[13px] font-medium uppercase tracking-[.08em] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

const SectionAction = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="section-action"
      className={cn("shrink-0 font-mono text-[13px]", className)}
      {...props}
    />
  )
}

export { SectionHeader, SectionTitle, SectionAction }

export default Section
