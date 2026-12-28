"use client";

import Link from "next/link";
import { getServiceById, type ServiceItem } from "@/data/services";
import { usePlan } from "@/context/PlanContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceObject } from "@/components/ServiceGlyphs";
import { ServiceDemo } from "@/components/ServiceDemos";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  const { isSelected, toggleService } = usePlan();
  const added = isSelected(service.id);

  return (
    <>
      <SiteHeader />
      <main id="top">
        <section
          className="section-pad"
          style={{
            background: service.accent === "#FFF8E8" ? "var(--builder-ivory)" : service.accent,
            color: service.accent === "#073FDB" || service.accent === "#F12488" ? "#FFF8E8" : "var(--ink)",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px" }}>
              <div style={{ maxWidth: "640px" }}>
                <Link
                  href="/services"
                  className="utility-label"
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}
                >
                  ← All services
                </Link>
                <h1 className="heading-xl" style={{ marginTop: "8px" }}>
                  {service.name}
                </h1>
                <p style={{ marginTop: "14px", fontSize: "clamp(1.1rem, 2.8vw, 1.4rem)", fontWeight: 700, lineHeight: 1.25 }}>
                  {service.heroLine}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "24px" }}>
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={
                      service.accent === "#073FDB" || service.accent === "#F12488"
                        ? "pill pill-primary-cream pill-lg"
                        : "pill pill-primary-dark pill-lg"
                    }
                  >
                    {added ? "✓ Added to my plan" : "Add to my plan"}
                  </button>
                  <Link
                    href="/plan"
                    className="pill pill-secondary pill-lg"
                  >
                    Review my plan
                  </Link>
                </div>
              </div>

              <div style={{ padding: "12px" }}>
                <ServiceObject id={service.id} size={136} />
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container" style={{ display: "grid", gap: "40px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
              <div style={{ background: "var(--secondary)", borderRadius: "22px", padding: "24px" }}>
                <h2 className="utility-label" style={{ color: "var(--body-grey)", margin: 0 }}>
                  The problem
                </h2>
                <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: 1.55 }}>{service.problem}</p>
              </div>

              <div style={{ background: "var(--cream)", borderRadius: "22px", padding: "24px" }}>
                <h2 className="utility-label" style={{ color: "var(--body-grey)", margin: 0 }}>
                  What we build
                </h2>
                <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: 1.55 }}>{service.solution}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "14px" }}>
                  {service.scopeOptions.map((opt) => (
                    <span
                      key={opt}
                      className="utility-label"
                      style={{ background: "#FFFFFF", padding: "5px 10px", borderRadius: "999px" }}
                    >
                      {opt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive example */}
            <div className="demo-box">
              <div style={{ marginBottom: "14px" }}>
                <div className="utility-label" style={{ color: "var(--blue)" }}>
                  Interactive example
                </div>
                <h2 className="heading-md" style={{ marginTop: "4px" }}>
                  {service.demoTitle}
                </h2>
                <p className="body-copy" style={{ marginTop: "4px", fontSize: "14px" }}>
                  {service.demoCaption}
                </p>
              </div>
              <ServiceDemo id={service.id} />
            </div>

            {/* Deliverables */}
            <div>
              <h2 className="heading-lg">Three deliverables</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                  marginTop: "20px",
                }}
              >
                {service.deliverables.map((item, idx) => (
                  <div key={item} style={{ borderTop: "2px solid var(--ink)", paddingTop: "14px" }}>
                    <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                      0{idx + 1}
                    </span>
                    <p style={{ margin: "8px 0 0", fontWeight: 700, lineHeight: 1.4 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="narrow">
              <h2 className="heading-lg" style={{ marginBottom: "18px" }}>
                Common questions
              </h2>
              <div style={{ display: "grid", gap: "18px" }}>
                {service.faqs.map((faq) => (
                  <div key={faq.question} style={{ borderBottom: "1px solid var(--border-subtle)", paddingBottom: "16px" }}>
                    <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>{faq.question}</h3>
                    <p className="body-copy" style={{ marginTop: "8px" }}>
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related options */}
            <div>
              <h2 className="utility-label" style={{ color: "var(--body-grey)", marginBottom: "12px" }}>
                Related services
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {service.related.map((relId) => {
                  const rel = getServiceById(relId);
                  if (!rel) return null;
                  return (
                    <Link key={rel.id} href={rel.slug} className="pill pill-secondary">
                      <span>{rel.name}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
