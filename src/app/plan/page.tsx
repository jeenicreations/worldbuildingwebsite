import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceBuilder } from "@/components/ServiceBuilder";
import { ProblemSection } from "@/components/HomeSections";

export const metadata: Metadata = {
  title: "Build my plan",
  description:
    "Select the services your business needs, review your editable plan and carry it straight to your project brief.",
};

export default function PlanPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <ServiceBuilder headingLevel="h1" reviewHref="/contact" />
        <ProblemSection />
      </main>
      <SiteFooter />
    </>
  );
}
