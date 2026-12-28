"use client";

import { useState } from "react";
import Link from "next/link";
import { CORE_SERVICES, SPECIALIST_SERVICES, getServiceById, type ServiceId } from "@/data/services";
import { ServiceObject } from "@/components/ServiceGlyphs";

export function ServiceIndex() {
  const [activeId, setActiveId] = useState<ServiceId>("websites");
  const activeService = getServiceById(activeId) ?? CORE_SERVICES[0];

  const renderGroup = (title: string, items: typeof CORE_SERVICES) => (
    <div style={{ marginTop: "32px" }}>
      <h3 className="utility-label" style={{ color: "var(--body-grey)", margin: "0 0 8px" }}>
        {title}
      </h3>
      <div style={{ borderTop: "1px solid var(--border-subtle)" }}>
        {items.map((service) => {
          const isActive = activeId === service.id;
          return (
            <div
              key={service.id}
              className="service-index-row"
              data-active={isActive ? "true" : "false"}
              onMouseEnter={() => setActiveId(service.id)}
              onFocusCapture={() => setActiveId(service.id)}
              onClick={() => setActiveId(service.id)}
            >
              <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                {service.index}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="service-index-title">{service.name}</div>
                <p className="body-copy" style={{ marginTop: "4px" }}>
                  {service.summary}
                </p>
              </div>
              <Link
                href={service.slug}
                aria-label={`Explore ${service.name}`}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: isActive ? "var(--ink)" : "var(--secondary)",
                  color: isActive ? "var(--cream)" : "var(--ink)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                ↗
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="section-pad" style={{ background: "var(--gallery)" }} aria-labelledby="service-index-heading">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "28px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
            <div style={{ maxWidth: "560px" }}>
              <h2 id="service-index-heading" className="heading-lg">
                Everything we build, in one place.
              </h2>
              <p className="body-copy" style={{ marginTop: "10px" }}>
                Start with core digital products and growth, or add specialist tools for local discovery and staff tracking.
              </p>
            </div>

            {/* Live preview object */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "14px 18px",
                borderRadius: "20px",
                background: "var(--secondary)",
              }}
            >
              <ServiceObject id={activeService.id} size={56} />
              <div>
                <div className="utility-label" style={{ color: "var(--body-grey)" }}>
                  Preview
                </div>
                <div style={{ fontWeight: 700 }}>{activeService.shortName}</div>
              </div>
            </div>
          </div>

          {renderGroup("Core services", CORE_SERVICES)}
          {renderGroup("Specialist offerings", SPECIALIST_SERVICES)}
        </div>
      </div>
    </section>
  );
}
