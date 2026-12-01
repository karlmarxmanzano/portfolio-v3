import type { Metadata } from "next";
import HeroSection from "@/features/home/components/hero-section";
import SelectedWorkSection from "@/features/home/components/selected-work-section";
import AiWorkSection from "@/features/home/components/ai-work-section";
import ExperienceSection from "@/features/home/components/experience-section";
import StackSection from "@/features/home/components/stack-section";
import AboutSection from "@/features/home/components/about-section";
import ContactSection from "@/features/home/components/contact-section";
import JsonLd from "@/components/json-ld";
import { site } from "@/constants/site";
import { absoluteUrl, pageMetadata, person, personRef, siteDescription, siteTitle } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: siteTitle, description: siteDescription, path: "/", type: "profile" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      inLanguage: "en",
      publisher: personRef,
    },
    {
      "@type": "ProfilePage",
      "@id": absoluteUrl("/#profile"),
      url: absoluteUrl("/"),
      name: siteTitle,
      description: siteDescription,
      isPartOf: { "@id": absoluteUrl("/#website") },
      mainEntity: personRef,
    },
    person,
  ],
};

const IndexPage = () => {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroSection />
      <SelectedWorkSection />
      <AiWorkSection />
      <ExperienceSection />
      <StackSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

export default IndexPage
