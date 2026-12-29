"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { usePlan } from "@/context/PlanContext";
import { getServiceById, SERVICES } from "@/data/services";
import {
  buildWhatsAppUrl,
  generateWhatsAppMessage,
  WHATSAPP_PHONE,
  type EnquiryLanguage,
} from "@/data/whatsapp";
import { BrandMark } from "@/components/BrandMark";
import { ServiceMiniIcon } from "@/components/ServiceGlyphs";

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M16.05 7.2c-4.82 0-8.74 3.92-8.74 8.74 0 1.54.4 3.04 1.17 4.37L7.2 24.8l4.61-1.21a8.7 8.7 0 0 0 4.24 1.09h.01c4.82 0 8.74-3.92 8.74-8.74 0-2.34-.91-4.54-2.56-6.19a8.68 8.68 0 0 0-6.19-2.55Zm0 15.99a7.2 7.2 0 0 1-3.68-1.01l-.26-.16-2.74.72.73-2.67-.17-.27a7.22 7.22 0 0 1-1.11-3.86c0-4 3.25-7.26 7.25-7.26 1.94 0 3.76.75 5.13 2.13a7.22 7.22 0 0 1 2.12 5.14c0 4-3.25 7.25-7.27 7.25Zm3.98-5.43c-.22-.11-1.29-.64-1.49-.71-.2-.07-.35-.11-.49.11-.15.22-.56.71-.69.85-.13.15-.25.16-.47.05-.22-.11-.92-.34-1.75-1.08-.65-.58-1.09-1.29-1.21-1.51-.13-.22-.01-.34.1-.45.1-.1.22-.25.33-.38.11-.13.15-.22.22-.36.07-.15.04-.27-.02-.38-.05-.11-.49-1.18-.67-1.62-.18-.43-.36-.37-.49-.38h-.42c-.15 0-.38.05-.58.27-.2.22-.76.74-.76 1.82s.78 2.11.89 2.25c.11.15 1.54 2.35 3.73 3.29.52.23.93.36 1.24.46.52.17 1 .14 1.38.09.42-.06 1.29-.53 1.47-1.04.18-.51.18-.94.13-1.04-.06-.09-.2-.15-.42-.25Z"
      />
    </svg>
  );
}

export function WhatsAppWidget() {
  const pathname = usePathname();
  const { selectedIds, toggleService } = usePlan();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [includeOther, setIncludeOther] = useState(false);
  const [language, setLanguage] = useState<EnquiryLanguage>("en");
  const [draftMessage, setDraftMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [isEdited, setIsEdited] = useState(false);

  const fabRef = useRef<HTMLButtonElement | null>(null);
  const dragStartY = useRef<number | null>(null);

  const generatedMessage = useMemo(
    () =>
      generateWhatsAppMessage({
        selectedIds,
        includeOther,
        pathname: pathname ?? "/",
        language,
      }),
    [selectedIds, includeOther, pathname, language]
  );

  useEffect(() => {
    if (!isEdited) {
      setDraftMessage(generatedMessage);
    }
  }, [generatedMessage, isEdited]);

  // Reset manual edit flag whenever selection, page, or language changes
  useEffect(() => {
    setIsEdited(false);
    setDraftMessage(generatedMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIds.length, includeOther, language, pathname]);

  // Periodically expand floating button into "Let's Build Something" capsule once after entry
  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      if (!open) setExpanded(true);
    }, 3600);
    const hideTimer = window.setTimeout(() => {
      setExpanded(false);
    }, 8200);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [open]);

  // Escape closes panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const totalSelected = selectedIds.length + (includeOther ? 1 : 0);

  const handleOpenWhatsApp = () => {
    const finalMsg = draftMessage.trim() || generatedMessage;
    const whatsappURL = buildWhatsAppUrl(finalMsg);
    window.location.href = whatsappURL;
  };

  const handleCopy = async () => {
    const finalMsg = draftMessage.trim() || generatedMessage;
    try {
      await navigator.clipboard.writeText(finalMsg);
      setCopyStatus(language === "te" ? "సందేశం కాపీ చేయబడింది." : "Message copied.");
    } catch {
      setCopyStatus(
        language === "te"
          ? "బాక్స్ నుండి సందేశాన్ని కాపీ చేయండి."
          : "Select and copy the message above."
      );
    }
  };

  // Swipe-down to close on mobile bottom sheet
  const onSheetTouchStart = (e: React.TouchEvent) => {
    dragStartY.current = e.touches[0]?.clientY ?? null;
  };
  const onSheetTouchEnd = (e: React.TouchEvent) => {
    if (dragStartY.current === null) return;
    const dy = (e.changedTouches[0]?.clientY ?? 0) - dragStartY.current;
    dragStartY.current = null;
    if (dy > 70) {
      setOpen(false);
      fabRef.current?.focus();
    }
  };

  return (
    <>
      {open && (
        <>
          <div
            className="wa-backdrop"
            aria-hidden="true"
            onClick={() => {
              setOpen(false);
              fabRef.current?.focus();
            }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp project assistant"
            className="wa-panel"
            onTouchStart={onSheetTouchStart}
            onTouchEnd={onSheetTouchEnd}
          >
            <div className="wa-handle" aria-hidden="true" />

            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <BrandMark tone="cream" size={20} asLink={false} />
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div
                  role="group"
                  aria-label="Message language"
                  style={{
                    display: "inline-flex",
                    padding: "3px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    style={{
                      minHeight: "30px",
                      padding: "0 10px",
                      borderRadius: "999px",
                      border: "none",
                      background: language === "en" ? "#25D366" : "transparent",
                      color: language === "en" ? "#0D0D0D" : "#FFFFFF",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("te")}
                    style={{
                      minHeight: "30px",
                      padding: "0 10px",
                      borderRadius: "999px",
                      border: "none",
                      background: language === "te" ? "#25D366" : "transparent",
                      color: language === "te" ? "#0D0D0D" : "#FFFFFF",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    తెలుగు
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    fabRef.current?.focus();
                  }}
                  aria-label="Close WhatsApp widget"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.18)",
                    background: "rgba(255,255,255,0.08)",
                    color: "#FFFFFF",
                    fontSize: "20px",
                    lineHeight: 1,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  ×
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                }}
              >
                {language === "te"
                  ? "మీ వ్యాపారాన్ని నిర్మిద్దాం"
                  : "Let's Build Your Business"}
              </h2>
              <p
                style={{
                  margin: "4px 0 0",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.82)",
                }}
              >
                {language === "te"
                  ? "మీరు ఏమి రూపొందించాలనుకుంటున్నారు?"
                  : "What would you like to create?"}
              </p>
            </div>

            {/* Service multi-select grid */}
            <div className="wa-service-grid">
              {SERVICES.map((service) => {
                const selected = selectedIds.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    className="wa-service-btn"
                    data-selected={selected ? "true" : "false"}
                    onClick={() => toggleService(service.id)}
                  >
                    <span style={{ flexShrink: 0, display: "inline-flex" }}>
                      <ServiceMiniIcon id={service.id} />
                    </span>
                    <span style={{ flex: 1, lineHeight: 1.15 }}>
                      {service.shortName}
                    </span>
                    {selected && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "16px",
                          height: "16px",
                          borderRadius: "50%",
                          background: "#25D366",
                          color: "#0D0D0D",
                          fontSize: "10px",
                          fontWeight: 700,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                className="wa-service-btn"
                data-selected={includeOther ? "true" : "false"}
                onClick={() => setIncludeOther((v) => !v)}
              >
                <span style={{ fontSize: "16px", width: "28px", textAlign: "center" }} aria-hidden="true">
                  +
                </span>
                <span style={{ flex: 1, lineHeight: 1.15 }}>
                  Other Business Requirements
                </span>
                {includeOther && (
                  <span
                    aria-hidden="true"
                    style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: "#25D366",
                      color: "#0D0D0D",
                      fontSize: "10px",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </span>
                )}
              </button>
            </div>

            {/* Selected stack summary */}
            {totalSelected > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {selectedIds.map((id) => (
                  <span
                    key={id}
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "4px 9px",
                      borderRadius: "999px",
                      background: "rgba(37,211,102,0.16)",
                      border: "1px solid rgba(37,211,102,0.4)",
                      color: "#FFFFFF",
                    }}
                  >
                    ✓ {getServiceById(id)?.shortName}
                  </span>
                ))}
                {includeOther && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "4px 9px",
                      borderRadius: "999px",
                      background: "rgba(37,211,102,0.16)",
                      border: "1px solid rgba(37,211,102,0.4)",
                      color: "#FFFFFF",
                    }}
                  >
                    ✓ Other
                  </span>
                )}
              </div>
            )}

            {/* Editable message preview */}
            <div>
              <label
                htmlFor="wa-message-preview"
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "rgba(255,255,255,0.78)",
                  marginBottom: "6px",
                }}
              >
                {language === "te" ? "సందేశం ప్రివ్యూ (మార్చవచ్చు)" : "Message preview (editable)"}
              </label>
              <textarea
                id="wa-message-preview"
                className="field-textarea"
                style={{
                  minHeight: "108px",
                  fontSize: "13px",
                  lineHeight: 1.45,
                  background: "rgba(10,10,10,0.68)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
                value={draftMessage}
                onChange={(e) => {
                  setIsEdited(true);
                  setDraftMessage(e.target.value);
                  setCopyStatus(null);
                }}
              />
            </div>

            {/* Actions */}
            <div style={{ display: "grid", gap: "8px" }}>
              <button type="button" className="wa-cta-btn" onClick={handleOpenWhatsApp}>
                <WhatsAppIcon size={22} />
                <span>
                  {language === "te" ? "WhatsApp‌లో కొనసాగండి" : "Continue to WhatsApp"}
                </span>
              </button>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="chip"
                  style={{ flex: 1, minHeight: "42px", fontSize: "12px" }}
                >
                  {language === "te" ? "సందేశాన్ని కాపీ చేయండి" : "Copy message"}
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}`}
                  target="_blank"
                  rel="noreferrer"
                  className="chip"
                  style={{ flex: 1, minHeight: "42px", fontSize: "12px", textDecoration: "none" }}
                >
                  {language === "te" ? "నేరుగా చాట్" : "Direct chat"}
                </a>
              </div>

              {copyStatus && (
                <div
                  role="status"
                  style={{ fontSize: "12px", fontWeight: 700, textAlign: "center", color: "#25D366" }}
                >
                  {copyStatus}
                </div>
              )}
            </div>
          </aside>
        </>
      )}

      {/* Floating button */}
      {!open && (
        <div className="wa-fab-wrap">
          {totalSelected > 0 && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: "999px",
                background: "rgba(18,18,18,0.82)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(37,211,102,0.45)",
                color: "#FFFFFF",
                boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
              }}
            >
              {totalSelected} {totalSelected === 1 ? "Service" : "Services"} Selected
            </span>
          )}
          <button
            ref={fabRef}
            type="button"
            className={expanded ? "wa-fab wa-fab--capsule" : "wa-fab"}
            aria-label={
              totalSelected > 0
                ? `Open WhatsApp enquiry (${totalSelected} services selected)`
                : "Open WhatsApp enquiry"
            }
            onClick={() => {
              setExpanded(false);
              setOpen(true);
            }}
          >
            <span className="wa-fab-ripple" aria-hidden="true" />
            <WhatsAppIcon size={28} />
            {expanded && <span className="wa-fab-label">Let&apos;s Build Something</span>}
            {totalSelected > 0 && (
              <span className="wa-fab-badge" aria-hidden="true">
                {totalSelected}
              </span>
            )}
          </button>
        </div>
      )}
    </>
  );
}
