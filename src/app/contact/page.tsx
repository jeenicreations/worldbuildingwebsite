"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { usePlan } from "@/context/PlanContext";
import { getServiceById, SERVICES, type ServiceId } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  const { selectedIds, toggleService } = usePlan();
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [goal, setGoal] = useState("");
  const [contactDetail, setContactDetail] = useState("");
  const [notSure, setNotSure] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; goal?: string }>({});
  const [readyBrief, setReadyBrief] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const selectedNames = useMemo(
    () =>
      selectedIds
        .map((id) => getServiceById(id)?.name)
        .filter((v): v is string => Boolean(v)),
    [selectedIds]
  );

  const whatsappDigits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const hasWhatsapp = whatsappDigits.length >= 8;
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.email.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; goal?: string } = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!goal.trim()) nextErrors.goal = "Please share a short goal for your project.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setReadyBrief(null);
      return;
    }

    const lines = [
      "WORLDBUILDING Project Brief",
      "---------------------------",
      `Name: ${name.trim()}`,
      ...(business.trim() ? [`Business: ${business.trim()}`] : []),
      `Services: ${
        notSure
          ? "I'm not sure yet"
          : selectedNames.length > 0
          ? selectedNames.join(", ")
          : "Not selected yet"
      }`,
      ...(contactDetail.trim() ? [`Reply contact: ${contactDetail.trim()}`] : []),
      "",
      "Project goal:",
      goal.trim(),
    ];

    setReadyBrief(lines.join("\n"));
    setCopyStatus(null);
  };

  const handleCopy = async () => {
    if (!readyBrief) return;
    try {
      await navigator.clipboard.writeText(readyBrief);
      setCopyStatus("Copied brief to clipboard.");
    } catch {
      setCopyStatus("Clipboard unavailable. Select and copy the text box below.");
    }
  };

  const handleDownload = () => {
    if (!readyBrief) return;
    const blob = new Blob([readyBrief], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "worldbuilding-brief.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (!readyBrief || !canShare) return;
    try {
      await navigator.share({ title: "WORLDBUILDING Project Brief", text: readyBrief });
    } catch {
      // user cancelled share sheet
    }
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad" style={{ background: "transparent", borderBottom: "1px solid var(--border-subtle)" }}>
          <div className="container narrow">
            <h1 className="heading-xl">Start a project.</h1>
            <p className="body-copy" style={{ marginTop: "12px", color: "#FFFFFF" }}>
              Compose your project brief below. Nothing is stored on a server or sent automatically.
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="container narrow">
            <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: "20px" }}>
              <div className="field-group">
                <label htmlFor="brief-name" className="field-label">
                  Your name *
                </label>
                <input
                  id="brief-name"
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="brief-business" className="field-label">
                  Business name (optional)
                </label>
                <input
                  id="brief-business"
                  className="field-input"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                />
              </div>

              <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
                <legend className="field-label" style={{ marginBottom: "10px" }}>
                  Services (optional)
                </legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {SERVICES.map((service) => {
                    const active = !notSure && selectedIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        className="chip"
                        data-selected={active ? "true" : "false"}
                        onClick={() => {
                          setNotSure(false);
                          toggleService(service.id as ServiceId);
                        }}
                      >
                        {active ? `✓ ${service.shortName}` : service.shortName}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    className="chip"
                    data-selected={notSure ? "true" : "false"}
                    onClick={() => setNotSure((v) => !v)}
                  >
                    I&apos;m not sure yet
                  </button>
                </div>
              </fieldset>

              <div className="field-group">
                <label htmlFor="brief-goal" className="field-label">
                  What would you like to solve? *
                </label>
                <textarea
                  id="brief-goal"
                  className="field-textarea"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  aria-invalid={Boolean(errors.goal)}
                  placeholder="Describe your customers, what feels slow or missing today, and what you want to launch."
                />
                {errors.goal && <span className="field-error">{errors.goal}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="brief-contact" className="field-label">
                  Preferred reply email or phone (optional)
                </label>
                <input
                  id="brief-contact"
                  className="field-input"
                  value={contactDetail}
                  onChange={(e) => setContactDetail(e.target.value)}
                  placeholder="Only needed if you want to include it in your brief"
                />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <button type="submit" className="pill pill-primary-dark pill-lg">
                  Prepare my brief
                </button>
                <Link href="/plan" className="pill pill-secondary pill-lg">
                  Edit service plan
                </Link>
              </div>
            </form>

            {readyBrief && (
              <div
                style={{
                  marginTop: "32px",
                  padding: "24px",
                  borderRadius: "24px",
                  background: "var(--neu-raised-bg)",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: "var(--neu-raised-shadow)",
                  display: "grid",
                  gap: "16px",
                }}
              >
                <div>
                  <h2 className="heading-md" style={{ color: "#FFFFFF" }}>
                    Your brief is ready. Choose how to share it.
                  </h2>
                  <p className="body-copy" style={{ marginTop: "6px", fontSize: "14px" }}>
                    Nothing has been sent automatically. Copy, download or share this brief using your preferred option.
                  </p>
                </div>

                <textarea
                  readOnly
                  aria-label="Prepared project brief"
                  className="field-textarea"
                  style={{ minHeight: "190px", fontFamily: "ui-monospace, SFMono-Regular, monospace", fontSize: "14px" }}
                  value={readyBrief}
                  onFocus={(e) => e.currentTarget.select()}
                />

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button type="button" className="pill pill-primary-dark" onClick={handleCopy}>
                    Copy project brief
                  </button>
                  <button type="button" className="pill pill-secondary" onClick={handleDownload}>
                    Download brief
                  </button>
                  {canShare && (
                    <button type="button" className="pill pill-secondary" onClick={handleShare}>
                      Share brief
                    </button>
                  )}
                  {hasWhatsapp && (
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(readyBrief)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="pill pill-primary-blue"
                    >
                      Open WhatsApp ↗
                    </a>
                  )}
                  {hasEmail && (
                    <a
                      href={`mailto:${siteConfig.email.trim()}?subject=${encodeURIComponent(
                        "WORLDBUILDING Project Brief"
                      )}&body=${encodeURIComponent(readyBrief)}`}
                      className="pill pill-outline-dark"
                    >
                      Open email ↗
                    </a>
                  )}
                </div>

                {copyStatus && (
                  <p role="status" style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#FFFFFF" }}>
                    {copyStatus}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
