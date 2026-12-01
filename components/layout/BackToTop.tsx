"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// Up-arrow button: bounces 3 times each time it scrolls into view;
// on hover/focus the arrow shoots up and comes back from below.
const BackToTop = () => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setBounce(true)),
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Button
      ref={ref}
      href="#main"
      variant="outline"
      size="icon"
      rounded
      aria-label="Back to top"
      title="Back to top"
      onAnimationEnd={(e) => e.target === e.currentTarget && setBounce(false)}
      className={cn(
        "group size-11 origin-bottom overflow-hidden bg-transparent text-muted-foreground hover:border-accent hover:bg-transparent hover:text-accent dark:bg-transparent dark:hover:bg-transparent",
        bounce && "animate-to-top-bounce"
      )}
    >
      <ArrowUp
        aria-hidden="true"
        className="size-[18px] group-hover:animate-to-top-arrow group-focus-visible:animate-to-top-arrow"
      />
    </Button>
  );
}

export default BackToTop
