import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import CaseStudyFacts from "@/components/case-study/CaseStudyFacts";
import CaseStudyContent from "@/components/case-study/CaseStudyContent";
import NextCaseStudy from "@/components/case-study/NextCaseStudy";
import { projects, site } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => {
  return projects.map((p) => ({ slug: p.slug }));
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} case study`,
    description: project.metaDescription,
    alternates: { canonical: `/case-study/${project.slug}` },
    openGraph: { type: "article", title: `${project.name} case study`, description: project.metaDescription },
  };
}

const CaseStudyPage = async ({ params }: Props) => {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    url: `${site.url}/case-study/${project.slug}`,
    creator: { "@type": "Person", name: site.name, url: `${site.url}/` },
    keywords: project.stack.join(", "),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container wide>
        <CaseStudyHero project={project} />
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)_270px] gap-16 [grid-template-areas:'main_aside'] max-[860px]:grid-cols-1 max-[860px]:gap-10 max-[860px]:[grid-template-areas:'aside''main']">
          <CaseStudyFacts project={project} />
          <CaseStudyContent project={project} />
        </div>
        <NextCaseStudy project={next} />
      </Container>
    </article>
  );
}

export default CaseStudyPage
