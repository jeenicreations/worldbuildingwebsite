import { HeroOpening } from "@/components/HeroOpening";
import { ConceptGallery } from "@/components/ConceptGallery";
import { ServiceBuilder } from "@/components/ServiceBuilder";
import { ServiceIndex } from "@/components/ServiceIndex";
import { FaqSection, ProblemSection, WorkflowSection } from "@/components/HomeSections";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    description:
      "Technology and marketing studio building websites, apps, custom software, SEO, digital marketing, Google Business Profile and attendance tools.",
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        {/* 01 Opening animated showcase */}
        <HeroOpening />
        {/* 02 Concept gallery ribbon */}
        <ConceptGallery />
        {/* 03 Interactive service builder */}
        <ServiceBuilder />
        {/* 04 Full service index */}
        <ServiceIndex />
        {/* 05 Start with a business problem */}
        <ProblemSection />
        {/* 06 How we work */}
        <WorkflowSection />
        {/* 07 Questions owners ask */}
        <FaqSection />
        {/* 08 Contact and footer */}
        <SiteFooter />
      </main>
    </>
  );
}
