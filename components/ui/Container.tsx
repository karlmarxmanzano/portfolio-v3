import { cn } from "@/lib/utils";

interface Props {
  wide?: boolean; className?: string; children: React.ReactNode
}

const Container = ({ wide = false, className, children }: Props) => {
  return (
    <div className={cn("mx-auto px-6", wide ? "max-w-[960px]" : "max-w-[760px]", className)}>
      {children}
    </div>
  );
}

export default Container