"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppLogo from "./app-logo";
import ThemeSwitch from "./theme-switch";

const AppHeader = () => {
  const path = usePathname();
  const home = path === "/";
  const onExperience = path.startsWith("/experience");

  const nav = [
    { label: "Work", href: "/#work", cls: "" },
    { label: "Experience", href: home ? "#experience" : "/experience", cls: "max-[480px]:hidden", current: onExperience },
    { label: "Stack", href: "/#stack", cls: "max-[680px]:hidden" },
    { label: "Contact", href: "/#contact", cls: "" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/88 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-site items-center justify-between gap-4 px-6 max-[680px]:gap-2 max-[680px]:px-4">
        <AppLogo />
        <nav aria-label="Main">
          <ul className="m-0 flex list-none items-center gap-1 p-0 max-[680px]:gap-0">
            {nav.map((n) => (
              <li key={n.label} className={n.cls}>
                <Link
                  href={n.href}
                  aria-current={n.current ? "page" : undefined}
                  className="inline-flex min-h-11 items-center px-2.5 font-mono text-[13px] tracking-[.04em] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground max-[680px]:px-[7px] max-[680px]:text-[12.5px] max-[680px]:tracking-normal"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <ThemeSwitch />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default AppHeader
