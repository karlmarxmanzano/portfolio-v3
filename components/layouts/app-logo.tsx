import Link from "next/link";
import { site } from "@/constants/site";

const AppLogo = () => {
  return (
    <Link
      href="/"
      aria-label={`${site.handle}, home`}
      className="group inline-flex min-h-11 items-center font-mono text-[15px] font-bold tracking-[-0.03em] text-foreground transition-colors hover:text-accent max-[480px]:text-[13.5px]"
    >
      <span aria-hidden="true" className="mr-px text-accent transition-colors group-hover:text-foreground">~/</span>
      {site.handle}
    </Link>
  );
}

export default AppLogo
