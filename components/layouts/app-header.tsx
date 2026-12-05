"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/constants/navigation";
import AppLogo from "./app-logo";
import ThemeSwitch from "./theme-switch";

// Distance from the top of the viewport at which a section counts as "current" (just under the header)
const SPY_OFFSET = 120;

const AppHeader = () => {
  const path = usePathname();
  const home = path === "/";
  const [section, setSection] = useState<string | null>(null);

  // On the home page, track which section is under the header
  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => {
        if (s.getBoundingClientRect().top <= SPY_OFFSET) current = s.id;
      });
      setSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

  // Path after ~/karlmarxmanzano: the current section on home, the route elsewhere
  const segment = home ? (section ? `/${section}` : null) : path;

  const isCurrent = (n: (typeof navItems)[number]) => {
    if (home) return section !== null && (n.homeHref ?? n.href).endsWith(`#${section}`);
    return !n.href.includes("#") && path.startsWith(n.href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-6 max-[680px]:gap-2 max-[680px]:px-4">
        <AppLogo segment={segment} />
        <div className="flex h-full items-center gap-1">
          <nav aria-label="Main" className="h-full">
            <ul className="m-0 flex h-full list-none items-stretch p-0">
              {navItems.map((n) => (
                <li key={n.label} className={n.className}>
                  <Link
                    href={home && n.homeHref ? n.homeHref : n.href}
                    aria-current={isCurrent(n) ? (home ? "true" : "page") : undefined}
                    className="relative flex h-full items-center px-2.5 font-mono text-[13px] lowercase text-muted-foreground transition-colors after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity hover:text-foreground aria-[current]:text-foreground aria-[current]:after:opacity-100 max-[680px]:px-[7px] max-[680px]:text-[12.5px]"
                  >
                    <span aria-hidden="true" className="text-accent/70">./</span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}

export default AppHeader
