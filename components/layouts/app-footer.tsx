"use client";

import { usePathname } from "next/navigation";
import { site } from "@/constants/site";
import { cn } from "@/lib/utils";
import BackToTop from "./back-to-top";

const AppFooter = () => {
  const wide = usePathname().startsWith("/case-study/");

  return (
    <footer className="border-t border-border pb-10 pt-6">
      <div className={cn("mx-auto flex flex-wrap items-center justify-between gap-2 px-6", wide ? "max-w-[960px]" : "max-w-[760px]")}>
        <p className="m-0 font-mono text-[13px] text-muted-foreground">© {new Date().getFullYear()} {site.name}</p>
        <BackToTop />
      </div>
    </footer>
  )
}

export default AppFooter