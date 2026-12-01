import type { Metadata } from "next";
import HeroSection from "@/components/index/HeroSection";
import SelectedWorkSection from "@/components/index/SelectedWorkSection";
import AiWorkSection from "@/components/index/AiWorkSection";
import ExperienceSection from "@/components/index/ExperienceSection";
import StackSection from "@/components/index/StackSection";
import AboutSection from "@/components/index/AboutSection";
import ContactSection from "@/components/index/ContactSection";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/lib/data";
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
