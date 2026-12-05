import { hero } from "@/constants/home";
import { site } from "@/constants/site";
import ArrowLink from "@/components/ui/arrow-link";
import Portrait from "./portrait";
import Button from "@/components/ui/button";
import { Send } from "lucide-react";

const HeroSection = () => {
  return (
    <section aria-labelledby="hero-title" className="pb-10 pt-14">
      <div className="mb-7 flex items-center gap-[18px]">
        <Portrait />
        <div>
          <p className="m-0 text-[17px] font-semibold leading-[1.3] text-foreground">{site.name}</p>
          <p className="m-0 font-mono text-[13px] text-muted-foreground">{site.role}</p>
        </div>
      </div>
      <h1
        id="hero-title"
        className="mb-6 text-balance text-[clamp(36px,6.5vw,56px)] font-bold leading-[1.08] tracking-[-0.035em]"
      >
        {hero.headline}
      </h1>
      <p className="mb-8 max-w-[600px] text-pretty text-[17px] leading-[1.65] text-foreground/70">
        {hero.lead}
      </p>
      <div className="mb-[22px] flex flex-wrap items-center gap-3">
        <Button href={site.resumePdf} target="_blank" size="xl" rounded>
          View resume
        </Button>
        <Button
          href={`mailto:${site.email}`}
          variant="ghost"
          size="xl"
          className="px-3 hover:bg-transparent hover:text-accent dark:hover:bg-transparent"
        >
          Email me
          <Send aria-hidden="true" className="transition-transform duration-200 group-hover/button:-translate-y-[2px] group-hover/button:translate-x-[2px]" />
        </Button>
      </div>
      <ul aria-label="Profiles" className="m-0 flex list-none flex-wrap gap-1 p-0">
        <li>
          <ArrowLink href={site.github} kind="external" className="pr-2.5 font-mono text-[13px] text-muted-foreground">
            GitHub
          </ArrowLink>
        </li>
        <li>
          <ArrowLink href={site.linkedin} kind="external" className="px-2.5 font-mono text-[13px] text-muted-foreground">
            LinkedIn
          </ArrowLink>
        </li>
        <li>
          <ArrowLink href={`mailto:${site.email}`} kind="none" className="px-2.5 font-mono text-[13px] text-muted-foreground">
            {site.email}
          </ArrowLink>
        </li>
      </ul>
    </section>
  );
}

export default HeroSection