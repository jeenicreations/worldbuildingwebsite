"use client";

import { useState } from "react";
import type { ServiceId } from "@/data/services";

export function ServiceDemo({ id }: { id: ServiceId }) {
  switch (id) {
    case "websites":
      return <WebStoreDemo />;
    case "apps":
      return <AppBookingDemo />;
    case "software":
      return <SoftwareLeadDemo />;
    case "seo":
      return <SeoSnippetDemo />;
    case "marketing":
      return <MarketingFlowDemo />;
    case "google-profile":
      return <GoogleProfileDemo />;
    case "attendance":
      return <AttendanceDemo />;
  }
}

function WebStoreDemo() {
  const items = [
    { id: "chair", name: "Oak Lounge Chair", cat: "Seating", note: "Made to order, natural matte finish" },
    { id: "table", name: "Slatted Coffee Table", cat: "Tables", note: "Solid ash top with rounded corners" },
    { id: "bench", name: "Entryway Bench", cat: "Seating", note: "Compact 120 cm hallway fit" },
  ];
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(items[0]);
  const [enquired, setEnquired] = useState(false);
  const shown = filter === "All" ? items : items.filter((i) => i.cat === filter);

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {["All", "Seating", "Tables"].map((cat) => (
          <button
            key={cat}
            type="button"
            className="chip"
            data-selected={filter === cat ? "true" : "false"}
            onClick={() => {
              setFilter(cat);
              setEnquired(false);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px" }}>
        {shown.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelected(item);
              setEnquired(false);
            }}
            style={{
              textAlign: "left",
              padding: "12px",
              borderRadius: "14px",
              border: selected.id === item.id ? "1px solid rgba(255,255,255,0.3)" : "1px solid var(--border-subtle)",
              background: selected.id === item.id ? "var(--neu-pressed-bg)" : "var(--neu-raised-bg)",
              boxShadow: selected.id === item.id ? "var(--neu-pressed-shadow)" : "var(--neu-raised-sm-shadow)",
              color: "#FFFFFF",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--body-grey)" }}>{item.cat}</div>
            <div style={{ fontWeight: 700, marginTop: "4px" }}>{item.name}</div>
          </button>
        ))}
      </div>

      <div style={{ background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", borderRadius: "16px", padding: "14px", border: "1px solid var(--border-subtle)", color: "#FFFFFF" }}>
        <div style={{ fontWeight: 700 }}>{selected.name}</div>
        <p style={{ margin: "4px 0 12px", fontSize: "14px", color: "var(--body-grey)" }}>{selected.note}</p>
        <button
          type="button"
          className="pill pill-primary-dark"
          onClick={() => setEnquired(true)}
        >
          {enquired ? "Enquiry preview ready" : "Prepare enquiry"}
        </button>
      </div>
    </div>
  );
}

function AppBookingDemo() {
  const options = ["AC Service", "Deep Clean", "Quick Repair"];
  const slots = ["10:00 AM", "1:30 PM", "4:00 PM"];
  const [service, setService] = useState(options[0]);
  const [slot, setSlot] = useState(slots[0]);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div>
        <div className="utility-label" style={{ marginBottom: "8px", color: "var(--body-grey)" }}>
          1. Choose service
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="chip"
              data-selected={service === opt ? "true" : "false"}
              onClick={() => {
                setService(opt);
                setConfirmed(false);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="utility-label" style={{ marginBottom: "8px", color: "var(--body-grey)" }}>
          2. Pick time slot
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {slots.map((s) => (
            <button
              key={s}
              type="button"
              className="chip"
              data-selected={slot === s ? "true" : "false"}
              onClick={() => {
                setSlot(s);
                setConfirmed(false);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", borderRadius: "16px", padding: "14px", border: "1px solid var(--border-subtle)", color: "#FFFFFF" }}>
        <div style={{ fontWeight: 700 }}>
          {service} — {slot}
        </div>
        <p style={{ margin: "4px 0 12px", fontSize: "14px", color: "var(--body-grey)" }}>
          {confirmed ? "Sample booking reviewed (no real booking created)." : "Tap below to review this sample request."}
        </p>
        <button type="button" className="pill pill-primary-dark" onClick={() => setConfirmed(true)}>
          {confirmed ? "Reviewed" : "Review booking"}
        </button>
      </div>
    </div>
  );
}

function SoftwareLeadDemo() {
  const stages = ["New", "Follow-up", "Won"] as const;
  const [stage, setStage] = useState<(typeof stages)[number]>("New");

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {stages.map((s) => (
          <button
            key={s}
            type="button"
            className="chip"
            data-selected={stage === s ? "true" : "false"}
            onClick={() => setStage(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
        {stages.map((col) => (
          <div
            key={col}
            style={{
              background: stage === col ? "var(--neu-pressed-bg)" : "var(--neu-raised-bg)",
              boxShadow: stage === col ? "var(--neu-pressed-shadow)" : "var(--neu-raised-sm-shadow)",
              borderRadius: "14px",
              padding: "10px",
              border: stage === col ? "1px solid rgba(255,255,255,0.28)" : "1px solid var(--border-subtle)",
              minHeight: "92px",
            }}
          >
            <div className="utility-label" style={{ fontSize: "11px", color: "var(--body-grey)" }}>
              {col}
            </div>
            {stage === col && (
              <div
                style={{
                  marginTop: "8px",
                  padding: "8px",
                  borderRadius: "10px",
                  background: "var(--neu-raised-bg)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "var(--neu-raised-sm-shadow)",
                  color: "#FFFFFF",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                Sample enquiry
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SeoSnippetDemo() {
  const [title, setTitle] = useState("Fresh Bakery & Custom Cakes — Local Pickup");
  const [desc, setDesc] = useState(
    "Order daily sourdough, pastries and celebration cakes with clear pickup hours and menu details."
  );

  return (
    <div style={{ display: "grid", gap: "12px" }}>
      <div className="field-group">
        <label htmlFor="seo-title" className="field-label">
          Sample page title
        </label>
        <input
          id="seo-title"
          className="field-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label htmlFor="seo-desc" className="field-label">
          Sample description
        </label>
        <textarea
          id="seo-desc"
          className="field-textarea"
          style={{ minHeight: "76px" }}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <div style={{ background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", borderRadius: "16px", padding: "14px", border: "1px solid var(--border-subtle)", color: "#FFFFFF" }}>
        <div style={{ fontSize: "12px", color: "#FFFFFF", fontWeight: 700, opacity: 0.8 }}>example-business.com/menu</div>
        <div style={{ fontSize: "18px", fontWeight: 700, color: "#FFFFFF", marginTop: "2px", lineHeight: 1.2 }}>
          {title || "Page title"}
        </div>
        <p style={{ margin: "6px 0 0", fontSize: "14px", color: "var(--body-grey)", lineHeight: 1.45 }}>
          {desc || "Short page summary explaining what visitors will find."}
        </p>
      </div>
    </div>
  );
}

function MarketingFlowDemo() {
  const steps = [
    { id: "ad", label: "Ad creative", heading: "Weekend Dental Check-up", body: "Clear headline, single benefit and one action button tailored to mobile feeds." },
    { id: "page", label: "Landing page", heading: "Book a simple check-up slot", body: "Matches the ad promise immediately with location details and a short enquiry form." },
    { id: "lead", label: "Lead handoff", heading: "Enquiry logged for follow-up", body: "Owner sees the campaign source, visitor name and preferred timing in one place." },
  ] as const;
  const [active, setActive] = useState<(typeof steps)[number]["id"]>("ad");
  const current = steps.find((s) => s.id === active) ?? steps[0];

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            className="chip"
            data-selected={active === s.id ? "true" : "false"}
            onClick={() => setActive(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", borderRadius: "16px", padding: "16px", border: "1px solid var(--border-subtle)", color: "#FFFFFF" }}>
        <div className="utility-label" style={{ color: "#FFFFFF" }}>{current.label}</div>
        <div style={{ fontSize: "18px", fontWeight: 700, marginTop: "6px" }}>{current.heading}</div>
        <p style={{ margin: "6px 0 0", fontSize: "14px", color: "var(--body-grey)" }}>{current.body}</p>
      </div>
    </div>
  );
}

function GoogleProfileDemo() {
  const tabs = [
    { id: "hours", label: "Hours", content: "Mon–Sat: 9:30 AM – 7:30 PM · Sun: Closed (sample hours)" },
    { id: "photos", label: "Photos", content: "Storefront exterior, counter setup and 4 clear service photos ready to upload." },
    { id: "directions", label: "Directions", content: "Main road entrance landmark and parking note shown directly on the listing." },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("hours");
  const current = tabs.find((t) => t.id === tab) ?? tabs[0];

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className="chip"
            data-selected={tab === t.id ? "true" : "false"}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ background: "var(--neu-pressed-bg)", boxShadow: "var(--neu-pressed-shadow)", borderRadius: "16px", padding: "16px", border: "1px solid var(--border-subtle)", color: "#FFFFFF" }}>
        <div style={{ fontWeight: 700, fontSize: "18px" }}>Sample Local Shop</div>
        <p style={{ margin: "6px 0 0", fontSize: "14px", color: "var(--body-grey)" }}>{current.content}</p>
      </div>
    </div>
  );
}

function AttendanceDemo() {
  const staff = [
    { name: "Staff member A", status: "In", branch: "Main branch" },
    { name: "Staff member B", status: "Remote", branch: "Support desk" },
    { name: "Staff member C", status: "On leave", branch: "Main branch" },
    { name: "Staff member D", status: "In", branch: "West branch" },
  ] as const;
  const [filter, setFilter] = useState<string>("All");
  const rows = filter === "All" ? staff : staff.filter((r) => r.status === filter);

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {["All", "In", "Remote", "On leave"].map((status) => (
          <button
            key={status}
            type="button"
            className="chip"
            data-selected={filter === status ? "true" : "false"}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gap: "8px" }}>
        {rows.map((row) => (
          <div
            key={row.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "var(--neu-pressed-bg)",
              boxShadow: "var(--neu-pressed-shadow)",
              padding: "12px 14px",
              borderRadius: "14px",
              border: "1px solid var(--border-subtle)",
              color: "#FFFFFF",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>{row.name}</div>
              <div style={{ fontSize: "12px", color: "var(--body-grey)" }}>{row.branch}</div>
            </div>
            <span
              className="utility-label"
              style={{
                padding: "5px 10px",
                borderRadius: "999px",
                background: "var(--neu-raised-bg)",
                border: "1px solid var(--border-subtle)",
                boxShadow: "var(--neu-raised-sm-shadow)",
                color: "#FFFFFF",
              }}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
