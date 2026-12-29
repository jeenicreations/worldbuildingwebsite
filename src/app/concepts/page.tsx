import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CONCEPTS } from "@/data/concepts";
import { getServiceById } from "@/data/services";

export const metadata: Metadata = {
  title: "Concepts",
  description:
    "Six original design concepts showing customer flows across fashion, drinks, property, shopping apps, travel and furniture.",
};

export default function ConceptsPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad" style={{ background: "transparent" }}>
          <div className="container">
            <h1 className="heading-xl" style={{ maxWidth: "16ch" }}>
              Six design concepts.
            </h1>
            <p className="body-copy" style={{ marginTop: "14px", maxWidth: "56ch" }}>
              Every item below is an original concept showing how a business could structure a clear customer flow on a phone. None of these represent paid client work or reported results.
            </p>
          </div>
        </section>

        <section style={{ paddingBottom: "88px" }}>
          <div className="container" style={{ display: "grid", gap: "28px" }}>
            {CONCEPTS.map((concept) => (
              <article
                key={concept.id}
                id={concept.id}
                style={{
                  scrollMarginTop: "88px",
                  borderRadius: "28px",
                  overflow: "hidden",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--neu-raised-bg)",
                  boxShadow: "var(--neu-raised-shadow)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                }}
              >
                {/* Mobile screen preview */}
                <div
                  style={{
                    background: "var(--neu-pressed-bg)",
                    color: "#FFFFFF",
                    padding: "28px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "220px",
                      borderRadius: "26px",
                      border: "1px solid rgba(255,255,255,0.16)",
                      padding: "16px",
                      background: "var(--neu-raised-bg)",
                      boxShadow: "var(--neu-raised-shadow)",
                      display: "grid",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span
                        className="utility-label"
                        style={{
                          fontSize: "10px",
                          background: "#121212",
                          color: "#FFFFFF",
                          border: "1px solid rgba(255,255,255,0.18)",
                          padding: "3px 8px",
                          borderRadius: "999px",
                        }}
                      >
                        {concept.label}
                      </span>
                      <span style={{ fontSize: "11px", fontWeight: 700, opacity: 0.78 }}>
                        {concept.name}
                      </span>
                    </div>
                    <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                      {concept.screenTitle}
                    </div>
                    <div style={{ fontSize: "12px", opacity: 0.8 }}>{concept.screenSubtitle}</div>
                    <div style={{ display: "grid", gap: "6px", marginTop: "4px" }}>
                      {concept.screenSteps.map((step, idx) => (
                        <div
                          key={step}
                          style={{
                            fontSize: "12px",
                            fontWeight: 700,
                            padding: "8px 10px",
                            borderRadius: "10px",
                            border: "1px solid var(--border-subtle)",
                            background: "var(--neu-pressed-bg)",
                            boxShadow: "var(--neu-pressed-shadow)",
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <span>{step}</span>
                          <span>0{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Concept details */}
                <div style={{ padding: "28px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <span
                        className="utility-label"
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "var(--secondary)",
                        }}
                      >
                        {concept.label}
                      </span>
                      <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                        {concept.category}
                      </span>
                    </div>

                    <h2 className="heading-lg" style={{ marginTop: "12px" }}>
                      {concept.name}
                    </h2>
                    <p style={{ margin: "10px 0 0", fontWeight: 700 }}>{concept.tagline}</p>
                    <p className="body-copy" style={{ marginTop: "10px" }}>
                      {concept.idea}
                    </p>

                    <div style={{ marginTop: "16px", padding: "14px", borderRadius: "16px", background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", border: "1px solid var(--border-subtle)" }}>
                      <div className="utility-label" style={{ color: "var(--body-grey)" }}>
                        Customer flow
                      </div>
                      <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: 1.5 }}>
                        {concept.customerFlow}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="utility-label" style={{ color: "var(--body-grey)", marginBottom: "8px" }}>
                      Suggested services
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {concept.suggestedServices.map((id) => {
                        const s = getServiceById(id);
                        if (!s) return null;
                        return (
                          <Link key={id} href={s.slug} className="pill pill-secondary" style={{ minHeight: "42px", padding: "0 14px", fontSize: "13px" }}>
                            {s.shortName} ↗
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
