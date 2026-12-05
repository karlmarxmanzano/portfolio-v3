import Image from "next/image";
import Link from "next/link";
import { Copyright } from "lucide-react";
import { footerColumns } from "@/constants/navigation";
import { site } from "@/constants/site";
import BackToTop from "./back-to-top";

const linkClass =
  "inline-flex min-h-8 items-center text-[14.5px] text-muted-foreground transition-colors hover:text-foreground";

const AppFooter = () => {
  return (
    <footer className="mt-8 border-t border-border bg-surface">
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-10 py-12 sm:grid-cols-[1fr_auto_auto] sm:gap-16 max-[680px]:py-10">
          <div className="flex items-start gap-4">
            <Link
              href="/"
              aria-label={`${site.name}, home`}
              className="inline-flex shrink-0 rounded-[10px] transition-opacity hover:opacity-80"
            >
              <Image src="/logo.png" alt="" width={44} height={44} className="rounded-[10px] dark:ring-1 dark:ring-border" />
            </Link>
            <div>
              <p className="m-0 text-[16px] font-semibold text-foreground">{site.name}</p>
              <p className="m-0 mt-0.5 font-mono text-[13px] text-muted-foreground">{site.role}</p>
              <a href={`mailto:${site.email}`} className="prose-link mt-3 inline-block text-[14.5px] text-foreground">
                {site.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:contents">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="m-0 mb-2.5 font-mono text-[12px] uppercase tracking-[.08em] text-muted-foreground">
                  {col.title}
                </p>
                <ul className="m-0 list-none p-0">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {"external" in l && l.external ? (
                        <a href={l.href} target="_blank" rel="noopener" className={linkClass}>
                          {l.label}
                          <span aria-hidden="true" className="ml-1 text-[12px]">↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={l.href} className={linkClass}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border py-5">
          <p className="m-0 inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground">
            <Copyright aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="sr-only">Copyright</span>
            {new Date().getFullYear()} {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

export default AppFooter
