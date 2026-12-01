import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowKind = "next" | "external" | "back" | "none";

interface Props {
  href: string;
  children: React.ReactNode;
  kind?: ArrowKind;
  className?: string;
}

const ArrowLink = ({
  href,
  children,
  kind = "next",
  className,
}: Props) => {
  const external = /^https?:|^mailto:/.test(href);
  const inner = (
    <>
      {kind === "back" && <ArrowLeft className="arrow arrow-back size-[0.875em]" aria-hidden="true" />}
      <span className="lt">{children}</span>
      {kind === "next" && <ArrowRight className="arrow size-[0.875em]" aria-hidden="true" />}
      {kind === "external" && <ArrowUpRight className="arrow arrow-ext size-[0.875em]" aria-hidden="true" />}
    </>
  );
  const cls = cn("link-quiet", className);

  return external ? (
    <a href={href} rel={href.startsWith("http") ? "noopener" : undefined} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

export default ArrowLink