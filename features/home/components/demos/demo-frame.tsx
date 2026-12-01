import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  children: React.ReactNode;
}

const DemoFrame = ({ className, children }: Props) => {
  return (
    <figure className={cn("m-0 rounded-[14px] border border-border bg-surface p-4 text-sm leading-[1.45]", className)}>
      {children}
      <figcaption className="mt-3 text-[13px] text-muted-foreground">Illustrative example</figcaption>
    </figure>
  );
}

const DemoArrow = () => {
  return <div aria-hidden="true" className="my-2 text-center text-lg leading-none text-accent">↓</div>;
}

const DemoInput = ({ className, children }: Props) => {
  return (
    <div className={cn("rounded-lg border border-dashed border-border px-3 py-2.5", className)}>
      {children}
    </div>
  );
}

export { DemoArrow, DemoInput }

export default DemoFrame
