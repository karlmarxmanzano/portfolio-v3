"use client";

import { site } from "@/constants/site";
import BackToTop from "./back-to-top";

const AppFooter = () => {
  return (
    <footer className="border-t border-border pb-10 pt-6">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-2 px-6">
        <p className="m-0 font-mono text-[13px] text-muted-foreground">© {new Date().getFullYear()} {site.name}</p>
        <BackToTop />
      </div>
    </footer>
  )
}

export default AppFooter