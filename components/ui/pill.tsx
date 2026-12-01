import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

const Pill = ({ className, render, ...props }: useRender.ComponentProps<"span">) => {
  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(
      {
        className: cn(
          "m-0 inline-flex w-fit shrink-0 items-center rounded-full border border-border px-[9px] py-0.5 font-mono text-[11px] uppercase leading-normal tracking-[.06em] whitespace-nowrap text-foreground",
          className
        ),
      },
      props
    ),
    state: { slot: "pill" },
  })
}

interface PillsProps extends Omit<React.ComponentProps<"ul">, "children"> {
  items: readonly string[]
  /** Accessible name for the list */
  label?: string
}

/** A labelled list of pills, e.g. a project's stack. */
const Pills = ({ items, label = "Stack", className, ...props }: PillsProps) => {
  return (
    <ul
      data-slot="pills"
      aria-label={label}
      className={cn("m-0 mt-3.5 flex list-none flex-wrap gap-1.5 p-0", className)}
      {...props}
    >
      {items.map((item) => (
        <Pill key={item} render={<li />}>
          {item}
        </Pill>
      ))}
    </ul>
  )
}

export { Pills }

export default Pill
