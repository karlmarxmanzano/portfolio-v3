import { cn } from "@/lib/utils";

interface Props { before: string; after: string; size?: "md" | "lg" }

const Shift = ({ before, after, size = "md" }: Props) => {
  const lg = size === "lg";
  const text = lg ? "text-[24px] max-[860px]:text-[20px]" : "text-[20px]";

  return (
    <div
      className={cn(
        "grid grid-cols-[1fr_auto_1fr] items-start gap-5 max-[760px]:grid-cols-1 max-[760px]:gap-2.5",
        lg ? "mt-9 max-w-[860px] border-y border-border py-7" : "mb-[22px]"
      )}
    >
      <div>
        <span className="mb-1.5 block text-sm text-muted-foreground">Before</span>
        <p className={cn("m-0 leading-[1.4] text-muted-foreground", text)}>{before}</p>
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "leading-none text-accent max-[760px]:ml-1 max-[760px]:mt-0 max-[760px]:rotate-90 max-[760px]:justify-self-start",
          lg ? "mt-7 text-[40px] max-[860px]:text-[32px]" : "mt-[26px] text-[34px]"
        )}
      >
        →
      </span>
      <div>
        <span className="mb-1.5 block text-sm text-muted-foreground">After</span>
        <p className={cn("m-0 font-semibold leading-[1.4] text-foreground", text)}>{after}</p>
      </div>
    </div>
  );
}

export default Shift
