import { hero } from "@/constants/home";
import { site } from "@/constants/site";
import Container from "@/components/ui/container";
import ArrowLink from "@/components/ui/arrow-link";
import Portrait from "./portrait";
import Button from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-14">
      <Container>
        <div className="mb-7 flex items-center gap-[18px]">
          <Portrait />
          <div>
            <p className="m-0 text-[17px] font-semibold leading-[1.3] text-foreground">{site.name}</p>
            <p className="m-0 font-mono text-[13px] text-muted-foreground">{site.role}</p>
          </div>
        </div>
        <h1 id="hero-title" className="mb-[18px] text-[clamp(30px,5vw,42px)] font-semibold leading-[1.25] tracking-[-0.02em]">
          {hero.headline}
        </h1>
        <p className="mb-7 max-w-[640px] text-[19px]">{hero.lead}</p>
        <div className="mb-[22px] flex flex-wrap items-center gap-3">
          <Button href={site.resumePdf} download size="xl" rounded>
            Download resume (PDF)
          </Button>
          <Button href={`mailto:${site.email}`} variant="outline" size="xl" rounded>
            Email me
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
      </Container>
    </section>
  );
}

export default HeroSection