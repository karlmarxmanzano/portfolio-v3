import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import CaseStudyFacts from "@/components/case-study/CaseStudyFacts";
import CaseStudyContent from "@/components/case-study/CaseStudyContent";
import NextCaseStudy from "@/components/case-study/NextCaseStudy";
import JsonLd from "@/components/seo/JsonLd";
import { projects } from "@/lib/data";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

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

  const { screenshot } = project;

  // metaTitle already ends with the site name, so pageMetadata skips the layout's title template.
  return pageMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/case-study/${project.slug}`,
    type: "article",
    image: screenshot && { url: screenshot.src, width: screenshot.width, height: screenshot.height, alt: screenshot.alt },
  });
}

const CaseStudyPage = async ({ params }: Props) => {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const path = `/case-study/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": absoluteUrl(`${path}#article`),
        headline: project.metaTitle,
        name: `${project.name} case study`,
        description: project.metaDescription,
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        image: project.screenshot ? absoluteUrl(project.screenshot.src) : undefined,
        author: personRef,
        publisher: personRef,
        keywords: project.stack.join(", "),
        about: {
          "@type": "SoftwareApplication",
          name: project.name,
          applicationCategory: "BusinessApplication",
          url: project.liveUrl,
        },
        isPartOf: { "@id": absoluteUrl("/#website") },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Case studies", path: "/#work" },
        { name: project.name, path },
      ]),
    ],
  };

  return (
    <article>
      <JsonLd data={jsonLd} />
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
