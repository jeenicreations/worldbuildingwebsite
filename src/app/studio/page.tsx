import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { STUDIO_STATEMENT, WORKFLOW_STEPS } from "@/data/site";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Why WORLDBUILDING exists and how one team brings websites, apps, software and marketing to the same table.",
};

export default function StudioPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad" style={{ background: "transparent", color: "#FFFFFF", borderBottom: "1px solid var(--border-subtle)" }}>
          <div className="container narrow">
            <span className="utility-label" style={{ color: "#FFFFFF" }}>
              Studio
            </span>
            <h1 className="heading-xl" style={{ marginTop: "12px", color: "#FFFFFF" }}>
              One team at the same table.
            </h1>
            <p
              style={{
                marginTop: "24px",
                fontSize: "clamp(1.2rem, 3vw, 1.55rem)",
                lineHeight: 1.45,
                color: "#FFFFFF",
              }}
            >
              {STUDIO_STATEMENT}
            </p>
            <div style={{ marginTop: "32px" }}>
              <Link href="/plan" className="pill pill-primary-cream pill-lg">
                Build my plan ↗
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ background: "transparent" }}>
          <div className="container narrow">
            <h2 className="heading-lg">Practical by default.</h2>
            <div style={{ display: "grid", gap: "18px", marginTop: "20px" }}>
              <p className="body-copy">
                Most business owners do not need separate vendors arguing over who owns the website, the ads or the lead sheet. We plan the customer journey first, then build only the pieces that support it.
              </p>
              <p className="body-copy">
                We work with businesses in India and globally. Every project starts with a written scope based on what you actually need, without fabricated promises or bundled filler.
              </p>
            </div>

            <div className="workflow-grid" style={{ marginTop: "44px" }}>
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="workflow-step">
                  <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                    {item.step}
                  </span>
                  <h3 className="heading-md">{item.title}</h3>
                  <p style={{ margin: 0, fontWeight: 700 }}>{item.description}</p>
                  <p className="body-copy" style={{ fontSize: "14px" }}>
                    {item.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
