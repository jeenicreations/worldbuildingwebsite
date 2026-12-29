"use client";

import { useState } from "react";
import { PROBLEM_PRESETS, getServiceById } from "@/data/services";
import { HOME_FAQS, WORKFLOW_STEPS } from "@/data/site";
import { usePlan } from "@/context/PlanContext";

export function ProblemSection() {
  const { addServices } = usePlan();

  return (
    <section
      className="section-pad"
      style={{ background: "transparent", borderTop: "1px solid var(--border-subtle)" }}
      aria-labelledby="problems-heading"
    >
      <div className="container">
        <div style={{ maxWidth: "580px" }}>
          <h2 id="problems-heading" className="heading-lg">
            Start with a business problem.
          </h2>
          <p className="body-copy" style={{ marginTop: "10px" }}>
            Pick the situation that sounds closest to yours. Suggestions are added cleanly without duplicating or removing earlier choices.
          </p>
        </div>

        <div className="problem-grid">
          {PROBLEM_PRESETS.map((preset) => (
            <article key={preset.id} className="problem-card">
              <div>
                <h3 className="heading-md">{preset.title}</h3>
                <p className="body-copy" style={{ marginTop: "10px" }}>
                  {preset.summary}
                </p>
                <p style={{ margin: "14px 0 0", fontSize: "14px", lineHeight: 1.5, color: "var(--ink)" }}>
                  {preset.reason}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "14px" }}>
                  {preset.serviceIds.map((id) => (
                    <span
                      key={id}
                      className="utility-label"
                      style={{
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "var(--neu-pressed-bg)",
                        boxShadow: "var(--neu-pressed-shadow)",
                        border: "1px solid var(--border-subtle)",
                        color: "#FFFFFF",
                      }}
                    >
                      {getServiceById(id)?.shortName ?? id}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="pill pill-primary-dark"
                onClick={() => addServices(preset.serviceIds, preset.title)}
              >
                Add suggestions
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section
      className="section-pad"
      style={{ background: "linear-gradient(145deg, rgba(18,18,18,0.92), rgba(10,10,10,0.92))", color: "#FFFFFF", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}
      aria-labelledby="workflow-heading"
    >
      <div className="container">
        <div style={{ maxWidth: "560px" }}>
          <h2 id="workflow-heading" className="heading-lg">
            How we work.
          </h2>
          <p className="body-copy" style={{ marginTop: "10px", color: "#FFFFFF" }}>
            Four clear stages from your first brief to launch handover.
          </p>
        </div>

        <div className="workflow-grid">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="workflow-step">
              <span className="utility-label" style={{ color: "var(--body-grey)" }}>
                {item.step}
              </span>
              <h3 className="heading-md">{item.title}</h3>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "var(--ink)" }}>
                {item.description}
              </p>
              <p className="body-copy" style={{ fontSize: "14px", color: "#FFFFFF" }}>
                Deliverable: {item.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-pad" style={{ background: "transparent" }} aria-labelledby="faq-heading">
      <div className="container narrow">
        <h2 id="faq-heading" className="heading-lg" style={{ marginBottom: "28px" }}>
          Questions owners ask.
        </h2>

        <div style={{ borderTop: "1px solid var(--border-subtle)" }}>
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.question} className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true" style={{ fontSize: "20px", flexShrink: 0 }}>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div id={panelId} className="accordion-panel">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
