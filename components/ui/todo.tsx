import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  children: React.ReactNode;
}

// Marks content still to be added, so it stands out until it's replaced
const Todo = ({ className, children }: Props) => {
  return (
    <span className={cn("font-mono font-semibold text-danger", className)}>
      {children}
    </span>
  );
}

export default Todo
