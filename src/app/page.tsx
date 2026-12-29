import { HeroOpening } from "@/components/HeroOpening";
import { ConceptGallery } from "@/components/ConceptGallery";
import { ServiceBuilder } from "@/components/ServiceBuilder";
import { ServiceIndex } from "@/components/ServiceIndex";
import { FaqSection, ProblemSection, WorkflowSection } from "@/components/HomeSections";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES } from "@/data/services";
import { HOME_FAQS, siteConfig } from "@/data/site";

export default function HomePage() {
  // TODO: Replace siteConfig.siteUrl in src/data/site.ts with your live domain
  const siteUrl = (siteConfig.siteUrl || "https://yourdomain.com").replace(/\/+$/, "");
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`
    : "https://wa.me/919989173897";

  const sameAsLinks = [
    whatsappUrl,
    ...siteConfig.socialLinks.map((s) => s.url).filter(Boolean),
    // TODO: Add your verified Instagram, LinkedIn, and Facebook URLs via siteConfig.socialLinks in src/data/site.ts
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Worldbuilding",
        alternateName: ["Worldbuilding Studio", "Worldbuilding India"],
        url: siteUrl,
        // TODO: Ensure a high-res square logo PNG (min 112x112px, ideally 512x512px) is deployed at public/logo.png
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo.png`,
          width: 512,
          height: 512,
        },
        description:
          "Worldbuilding builds fast websites, apps, custom software, SEO, digital marketing, Google Business Profile, and attendance tools for businesses in India and worldwide.",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-9989173897",
            contactType: "sales",
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Telugu"],
          },
        ],
        sameAs: sameAsLinks,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Worldbuilding",
        url: siteUrl,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "Service",
        "@id": `${siteUrl}/#services`,
        name: "Worldbuilding Digital & Technology Services",
        provider: {
          "@id": `${siteUrl}/#organization`,
        },
        areaServed: ["IN", "Worldwide"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Worldbuilding Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.summary,
              url: `${siteUrl}${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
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
