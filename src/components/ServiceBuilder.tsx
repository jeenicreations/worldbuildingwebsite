"use client";

import { useState } from "react";
import Link from "next/link";
import { getServiceById, SERVICES, type ServiceId } from "@/data/services";
import { usePlan } from "@/context/PlanContext";
import { ServiceMiniIcon, ServiceObject } from "@/components/ServiceGlyphs";

interface ServiceBuilderProps {
  compact?: boolean;
  headingLevel?: "h1" | "h2";
  reviewHref?: string;
}

export function ServiceBuilder({
  compact = false,
  headingLevel = "h2",
  reviewHref = "/plan",
}: ServiceBuilderProps) {
  const {
    selectedIds,
    count,
    canUndo,
    message,
    isSelected,
    toggleService,
    undo,
    reset,
    dismissMessage,
  } = usePlan();

  const [previewId, setPreviewId] = useState<ServiceId>("websites");
  const previewService = getServiceById(previewId) ?? SERVICES[0];
  const previewAdded = isSelected(previewService.id);

  // Show up to 4 most recent selections legible on stage, group overflow in +N
  const visibleStack = selectedIds.slice(-4);
  const overflowCount = Math.max(0, selectedIds.length - 4);

  const HeadingTag = headingLevel;

  return (
    <section
      id="service-builder"
      className="builder-section section-pad"
      aria-labelledby="builder-heading"
    >
      <div className="container">
        <div style={{ maxWidth: "560px" }}>
          <HeadingTag id="builder-heading" className={headingLevel === "h1" ? "heading-xl" : "heading-lg"} style={{ color: "var(--navy)" }}>
            Build your plan
          </HeadingTag>
          <p className="body-copy" style={{ marginTop: "8px", color: "rgba(18,34,88,0.78)" }}>
            Choose the services you need.
          </p>
        </div>

        <div className="builder-layout">
          {/* Left: Stage + Right-hand thumb rail */}
          <div>
            <div className="builder-stage-row">
              <div className="builder-canvas-box">
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <div>
                    <div
                      className="utility-label"
                      style={{ color: "var(--blue)" }}
                    >
                      {previewAdded ? "In your plan" : "Preview"}
                    </div>
                    <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--navy)" }}>
                      {previewService.shortName}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleService(previewService.id)}
                    aria-label={
                      previewAdded
                        ? `Remove ${previewService.name} from plan`
                        : `Add ${previewService.name} to plan`
                    }
                    className="pill"
                    style={{
                      minHeight: "44px",
                      padding: "0 16px",
                      background: previewAdded ? "var(--teal)" : "var(--blue)",
                      color: "#FFFFFF",
                    }}
                  >
                    {previewAdded ? "✓ Added" : "+ Add"}
                  </button>
                </div>

                {/* Central object stack */}
                <div className="builder-stack-stage" aria-live="polite">
                  {selectedIds.length === 0 ? (
                    <div style={{ textAlign: "center" }}>
                      <ServiceObject id={previewService.id} size={136} />
                      <p style={{ margin: "12px 0 0", fontSize: "14px", fontWeight: 700, color: "rgba(18,34,88,0.72)" }}>
                        Tap + to start stacking tools
                      </p>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "12px",
                        position: "relative",
                      }}
                    >
                      {visibleStack.map((id) => (
                        <div
                          key={id}
                          className="builder-piece"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <ServiceObject id={id} size={visibleStack.length === 1 ? 132 : 84} />
                          <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--navy)" }}>
                            {getServiceById(id)?.shortName}
                          </span>
                        </div>
                      ))}

                      {overflowCount > 0 && (
                        <span
                          aria-label={`${overflowCount} more services selected`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            minWidth: "48px",
                            height: "48px",
                            borderRadius: "999px",
                            background: "var(--navy)",
                            color: "#FFFFFF",
                            fontSize: "15px",
                            fontWeight: 700,
                            paddingInline: "12px",
                          }}
                        >
                          +{overflowCount}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Controls row: Undo & Reset */}
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    paddingTop: "12px",
                    borderTop: "1px solid rgba(18,34,88,0.1)",
                  }}
                >
                  <button
                    type="button"
                    className="chip"
                    onClick={undo}
                    disabled={!canUndo}
                    style={{ opacity: canUndo ? 1 : 0.45 }}
                  >
                    Undo
                  </button>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--navy)" }}>
                    {count === 0 ? "Select a service" : `${count} selected`}
                  </span>
                  <button
                    type="button"
                    className="chip"
                    onClick={reset}
                    disabled={count === 0}
                    style={{ opacity: count > 0 ? 1 : 0.45 }}
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Right-hand thumb rail: shows ~4 icons at a time on mobile */}
              <div>
                <div className="builder-rail" aria-label="Service selector rail">
                  {SERVICES.map((service) => {
                    const active = previewId === service.id;
                    const added = isSelected(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        className="builder-rail-item"
                        data-active={active ? "true" : "false"}
                        aria-label={
                          added
                            ? `${service.name} (selected). Tap to preview.`
                            : `Preview ${service.name}`
                        }
                        onClick={() => setPreviewId(service.id)}
                      >
                        {added && (
                          <span className="builder-rail-check" aria-hidden="true">
                            ✓
                          </span>
                        )}
                        <ServiceMiniIcon id={service.id} />
                        <span style={{ fontSize: "10px", fontWeight: 700, lineHeight: 1.1, textAlign: "center" }}>
                          {service.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="builder-rail-hint">Scroll ↓ (7)</div>
              </div>
            </div>

            {/* Bottom Blue CTA */}
            <div style={{ marginTop: "16px" }}>
              {count === 0 ? (
                <button
                  type="button"
                  disabled
                  className="pill pill-primary-blue pill-lg pill-full"
                >
                  <span>Select a service</span>
                  <span aria-hidden="true">0</span>
                </button>
              ) : (
                <Link href={reviewHref} className="pill pill-primary-blue pill-lg pill-full">
                  <span>Review my plan</span>
                  <span>{count}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Accessible text list alternative */}
          <div>
            <h3
              className="utility-label"
              style={{ color: "rgba(18,34,88,0.72)", margin: "0 0 8px" }}
            >
              All 7 services (optional)
            </h3>
            <div className="builder-text-list">
              {SERVICES.map((service) => {
                const added = isSelected(service.id);
                return (
                  <div key={service.id} className="builder-list-row">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--navy)" }}>
                        {service.name}
                      </div>
                      {!compact && (
                        <div style={{ fontSize: "13px", color: "var(--body-grey)", marginTop: "2px" }}>
                          {service.summary}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewId(service.id);
                        toggleService(service.id);
                      }}
                      aria-label={added ? `Remove ${service.name}` : `Add ${service.name}`}
                      className="pill"
                      style={{
                        minHeight: "44px",
                        padding: "0 14px",
                        fontSize: "13px",
                        background: added ? "var(--teal)" : "var(--secondary)",
                        color: added ? "#FFFFFF" : "var(--navy)",
                        flexShrink: 0,
                      }}
                    >
                      {added ? "Remove" : "+ Add"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Non-blocking status toast */}
      {message && (
        <div className="builder-toast" role="status" aria-live="polite">
          <span>{message}</span>
          <button
            type="button"
            onClick={dismissMessage}
            aria-label="Dismiss notification"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--cream)",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "16px",
              padding: "4px",
            }}
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}
