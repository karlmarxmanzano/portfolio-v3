"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

// Sun/moon toggle. The new theme spreads in a circle from the button (View Transitions API),
// with an instant switch as fallback and for reduced-motion users.
const ThemeSwitch = () => {
  const ref = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [spin, setSpin] = useState(false);

  // The theme is only known in the browser; render "not pressed" until then to match the server HTML
  useEffect(() => setMounted(true), []);
  const light = mounted && resolvedTheme === "light";

  // flushSync applies the class right away, so the view transition captures the new theme
  const apply = () => {
    flushSync(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"));
  };

  const onClick = () => {
    setSpin(false);
    requestAnimationFrame(() => setSpin(true));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as ViewTransitionDocument;
    if (reduce || !doc.startViewTransition || !ref.current) {
      apply();
      return;
    }

    const r = ref.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    doc
      .startViewTransition(apply)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };

  const icon = cn("size-[18px]", spin && "animate-icon-in");

  return (
    <Button
      ref={ref}
      variant="outline"
      size="icon"
      rounded
      onClick={onClick}
      aria-label="Light mode"
      aria-pressed={light}
      title="Switch between light and dark mode"
      onAnimationEnd={() => setSpin(false)}
      className="ml-1.5 size-10 bg-transparent text-muted-foreground hover:border-muted-foreground hover:bg-transparent hover:text-foreground dark:bg-transparent dark:hover:bg-transparent max-[680px]:ml-0.5"
    >
      {/* Light mode shows the moon (switch to dark); dark mode shows the sun */}
      <Moon aria-hidden="true" className={cn("block dark:hidden", icon)} />
      <Sun aria-hidden="true" className={cn("hidden dark:block", icon)} />
    </Button>
  );
}

export default ThemeSwitch
