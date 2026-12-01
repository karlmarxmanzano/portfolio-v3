"use client";

import { site } from "@/constants/site";
import { useCurrentUrl } from "@/hooks/use-current-url";

interface Props {
  command: string;
  output: string;
}

const decodePath = (path: string) => {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

// Decorative: restates the heading as a shell session, run against the address that failed.
const ErrorTerminal = ({ command, output }: Props) => {
  const url = useCurrentUrl();

  return (
    <div aria-hidden="true" className="rounded-xl border border-border bg-surface px-5 py-4 font-mono text-[13.5px] leading-[1.7]">
      <p className="m-0 wrap-anywhere">
        <span className="text-highlight">~/{site.handle}</span>
        <span className="text-muted-foreground"> $ </span>
        {command} {url && decodePath(url.pathname)}
      </p>
      <p className="m-0 text-danger">{output}</p>
    </div>
  );
}

export default ErrorTerminal
