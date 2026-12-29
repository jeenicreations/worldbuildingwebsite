import { HeroOpening } from "@/components/HeroOpening";
import { ConceptGallery } from "@/components/ConceptGallery";
import { ServiceBuilder } from "@/components/ServiceBuilder";
import { ServiceIndex } from "@/components/ServiceIndex";
import { FaqSection, ProblemSection, WorkflowSection } from "@/components/HomeSections";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES } from "@/data/services";
import { HOME_FAQS } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Worldbuilding",
        alternateName: ["Worldbuilding India", "worldbuilding.in"],
        url: "https://worldbuilding.in/",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://worldbuilding.in/?s={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "LocalBusiness",
        name: "Worldbuilding",
        url: "https://worldbuilding.in/",
        logo: "https://worldbuilding.in/logo.png",
        image: "https://worldbuilding.in/logo.png",
        telephone: "+91-9989173897",
        address: {
          "@type": "PostalAddress",
          streetAddress: "8/535, Revenue Ward No 6, Pandaripuram",
          addressLocality: "Ongole",
          addressRegion: "Andhra Pradesh",
          postalCode: "523001",
          addressCountry: "IN",
        },
        areaServed: ["IN", "Worldwide"],
        priceRange: "$$",
      },
      {
        "@type": "Service",
        name: "Worldbuilding Digital & Technology Services",
        provider: {
          "@type": "LocalBusiness",
          name: "Worldbuilding",
          url: "https://worldbuilding.in/",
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
              url: `https://worldbuilding.in${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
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

        {/* About Worldbuilding entity context */}
        <section
          aria-labelledby="about-worldbuilding-heading"
          style={{
            paddingBlock: "36px",
            borderTop: "1px solid var(--border-subtle)",
            background: "transparent",
          }}
        >
          <div className="container narrow">
            <h2
              id="about-worldbuilding-heading"
              className="utility-label"
              style={{ color: "#FFFFFF", margin: "0 0 10px" }}
            >
              About Worldbuilding
            </h2>
            <p className="body-copy" style={{ fontSize: "15px", color: "rgba(255,255,255,0.88)" }}>
              Worldbuilding (worldbuilding.in) is a technology and digital marketing studio based in Ongole, Andhra Pradesh, India, serving business owners across India and worldwide. We design and build websites, mobile apps, custom business software, SEO campaigns, digital marketing, Google Business Profile listings, and staff attendance tools under one roof.
            </p>
          </div>
        </section>

        {/* 08 Contact and footer */}
        <SiteFooter />
      </main>
    </>
  );
}
