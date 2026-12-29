import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CORE_SERVICES, SPECIALIST_SERVICES, PROBLEM_PRESETS, getServiceById } from "@/data/services";
import { ServiceObject } from "@/components/ServiceGlyphs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore websites, apps, custom software, SEO, digital marketing, Google Business Profile and attendance tools from WORLDBUILDING.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad" style={{ background: "transparent", borderBottom: "1px solid var(--border-subtle)" }}>
          <div className="container">
            <h1 className="heading-xl" style={{ maxWidth: "16ch" }}>
              Services built to work together.
            </h1>
            <p className="body-copy" style={{ marginTop: "14px", maxWidth: "54ch", color: "#FFFFFF" }}>
              Start with one problem or combine multiple services into a single plan. Every scope is written clearly before work begins.
            </p>
            <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/plan" className="pill pill-primary-dark pill-lg">
                Build my plan ↗
              </Link>
              <Link href="/contact" className="pill pill-secondary pill-lg">
                Start a project
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <h2 className="utility-label" style={{ color: "var(--body-grey)", marginBottom: "16px" }}>
              Core services
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
              {CORE_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={service.slug}
                  style={{
                    background: "var(--neu-raised-bg)",
                    border: "1px solid var(--border-subtle)",
                    boxShadow: "var(--neu-raised-shadow)",
                    borderRadius: "22px",
                    padding: "24px",
                    textDecoration: "none",
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                        {service.index}
                      </span>
                      <ServiceObject id={service.id} size={48} />
                    </div>
                    <h3 className="heading-md" style={{ marginTop: "14px" }}>
                      {service.name}
                    </h3>
                    <p className="body-copy" style={{ marginTop: "8px", fontSize: "15px" }}>
                      {service.summary}
                    </p>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: "14px" }}>Explore service ↗</span>
                </Link>
              ))}
            </div>

            <h2 className="utility-label" style={{ color: "var(--body-grey)", margin: "44px 0 16px" }}>
              Specialist offerings
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
              {SPECIALIST_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={service.slug}
                  style={{
                    background: "var(--neu-raised-bg)",
                    border: "1px solid var(--border-subtle)",
                    boxShadow: "var(--neu-raised-shadow)",
                    borderRadius: "22px",
                    padding: "24px",
                    textDecoration: "none",
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                        {service.index}
                      </span>
                      <ServiceObject id={service.id} size={48} />
                    </div>
                    <h3 className="heading-md" style={{ marginTop: "14px" }}>
                      {service.name}
                    </h3>
                    <p className="body-copy" style={{ marginTop: "8px", fontSize: "15px" }}>
                      {service.summary}
                    </p>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: "14px" }}>Explore service ↗</span>
                </Link>
              ))}
            </div>

            <h2 className="heading-lg" style={{ marginTop: "56px" }}>
              Compare by business goal
            </h2>
            <div className="problem-grid">
              {PROBLEM_PRESETS.map((preset) => (
                <div key={preset.id} className="problem-card">
                  <div>
                    <h3 className="heading-md">{preset.title}</h3>
                    <p className="body-copy" style={{ marginTop: "8px" }}>
                      {preset.reason}
                    </p>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {preset.serviceIds.map((id) => {
                      const s = getServiceById(id);
                      if (!s) return null;
                      return (
                        <Link key={id} href={s.slug} className="chip" style={{ textDecoration: "none" }}>
                          {s.shortName}
                        </Link>
                      );
                    })}
                  </div>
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
