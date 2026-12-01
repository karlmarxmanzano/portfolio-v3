import Container from "@/components/ui/container";
import ErrorTerminal from "@/features/error/components/error-terminal";
import ExistingPages from "@/features/error/components/existing-pages";

interface Props {
  status: number;
  title: string;
  lead: string;
  command: string;
  output: string;
  actions?: React.ReactNode;
}

/** Shared layout for the 404, error and global-error pages. */
const ErrorView = ({ status, title, lead, command, output, actions }: Props) => {
  return (
    <Container>
      <section aria-labelledby="error-title" className="py-20 max-[680px]:py-14">
        <p className="mb-3 font-mono text-[15px] text-accent">Error {status}</p>
        <h1 id="error-title" className="mb-3 text-[clamp(38px,6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mb-8 text-[18px] text-muted-foreground">{lead}</p>
        <ErrorTerminal command={command} output={output} />
        {actions && <div className="mt-10 flex flex-wrap items-center gap-3">{actions}</div>}
        <ExistingPages />
      </section>
    </Container>
  );
}

export default ErrorView
