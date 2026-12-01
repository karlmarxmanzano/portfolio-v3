import ArrowLink from "@/components/ui/arrow-link";
import Container from "@/components/ui/container";
import { site } from "@/constants/site";

const ExperienceHero = () => {
  return (
    <Container>
      <nav aria-label="Breadcrumb" className="pt-8">
        <ArrowLink href="/" kind="back" className="font-mono text-[13px] text-muted-foreground">
          Back to overview
        </ArrowLink>
      </nav>
      <header className="pb-2 pt-4">
        <h1 className="mb-3.5 text-[clamp(30px,5vw,42px)] font-semibold leading-[1.25] tracking-[-0.02em]">Experience</h1>
        <p className="text-[19px]">
          8+ years building web applications, from hospital systems in VB6 and C# to multi-tenant SaaS and AI features.{" "}
          <a href={site.resumePdf} download className="prose-link">Download the resume (PDF)</a>.
        </p>
      </header>
    </Container>
  )
}

export default ExperienceHero
