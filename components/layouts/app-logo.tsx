import Image from "next/image";
import Link from "next/link";
import { site } from "@/constants/site";

type Props = {
  // Extra path shown after the handle, e.g. "/experience" for the section or page you're on
  segment?: string | null;
};

// Logo plus a shell-style path: ~/karlmarxmanzano/<segment>▍
const AppLogo = ({ segment }: Props) => {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className="group inline-flex min-h-11 min-w-0 items-center gap-3 font-mono text-[14px] tracking-[-0.02em]"
    >
      <Image
        src="/logo.png"
        alt=""
        width={30}
        height={30}
        priority
        className="shrink-0 rounded-[7px] dark:ring-1 dark:ring-border"
      />
      <span aria-hidden="true" className="flex min-w-0 items-center max-[600px]:hidden">
        <span className="text-accent">~/</span>
        <span className="font-bold text-foreground transition-colors group-hover:text-accent">{site.handle}</span>
        {segment && (
          <span key={segment} className="truncate text-muted-foreground animate-in fade-in slide-in-from-left-1 duration-300">
            {segment}
          </span>
        )}
        <span className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-px bg-accent animate-caret" />
      </span>
    </Link>
  );
}

export default AppLogo
