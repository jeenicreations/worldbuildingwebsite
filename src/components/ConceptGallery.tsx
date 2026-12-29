"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONCEPTS } from "@/data/concepts";

const RIBBON_ITEMS = [...CONCEPTS, ...CONCEPTS].map((concept, idx) => ({
  ...concept,
  ribbonKey: `${concept.id}-${idx}`,
}));

const CARD_COUNT = RIBBON_ITEMS.length;

export function ConceptGallery() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const offsetRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [width, setWidth] = useState(360);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width;
      if (nextWidth) setWidth(nextWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const render = (now: number) => {
      if (lastTimeRef.current !== null && !paused && !draggingRef.current) {
        const dt = Math.min(now - lastTimeRef.current, 64);
        offsetRef.current = (offsetRef.current + dt * 0.00055) % CARD_COUNT;
      }
      lastTimeRef.current = now;

      const spread = Math.max(width * 0.62, 220);

      for (let i = 0; i < CARD_COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = i - offsetRef.current;
        while (rel < -CARD_COUNT / 2) rel += CARD_COUNT;
        while (rel > CARD_COUNT / 2) rel -= CARD_COUNT;

        // Normalize position across visible ribbon window (-3 to +3)
        const norm = rel / 3.1;
        const absNorm = Math.abs(norm);

        if (absNorm > 1.35) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const x = norm * spread;
        // Centre cards shrink (approx 0.36x => 54px on 150px base), edges stay tall (1.0x => 150-175px)
        const scale = 0.36 + Math.min(1, absNorm) * 0.66;
        // Brief edge-on turn near the centre pass
        const rotY = norm * -64 * (1 - Math.min(0.6, absNorm * 0.45));
        const zIndex = Math.round(absNorm * 20);
        const opacity = absNorm > 1.08 ? Math.max(0, 1 - (absNorm - 1.08) * 3.8) : 1;

        el.style.transform = `translate(-50%, -50%) translateX(${x.toFixed(1)}px) perspective(680px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = opacity.toFixed(2);
        el.style.pointerEvents = opacity > 0.2 ? "auto" : "none";
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTimeRef.current = null;
    };
  }, [paused, reducedMotion, width]);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current = (offsetRef.current - dx * 0.008 + CARD_COUNT) % CARD_COUNT;
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  return (
    <section className="gallery-section section-pad" aria-labelledby="gallery-heading">
      <div className="container" style={{ textAlign: "center" }}>
        <h2 id="gallery-heading" className="heading-lg" style={{ maxWidth: "18ch", marginInline: "auto" }}>
          See what your business could look like online.
        </h2>
      </div>

      {reducedMotion ? (
        <div className="container">
          <div className="gallery-static-grid">
            {CONCEPTS.map((concept) => (
              <Link
                key={concept.id}
                href={`/concepts#${concept.id}`}
                style={{
                  background: "var(--neu-raised-bg)",
                  color: "#FFFFFF",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: "var(--neu-raised-shadow)",
                  borderRadius: "18px",
                  padding: "16px",
                  minHeight: "170px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                }}
              >
                <span className="utility-label" style={{ opacity: 0.78 }}>
                  {concept.label}
                </span>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.04em" }}>
                    {concept.name}
                  </div>
                  <div style={{ fontSize: "13px", opacity: 0.82 }}>{concept.category}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={wrapRef}
          className="gallery-ribbon-wrap"
          aria-label="Concept gallery ribbon"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {RIBBON_ITEMS.map((item, idx) => (
            <Link
              key={item.ribbonKey}
              href={`/concepts#${item.id}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="gallery-ribbon-card"
              style={{
                background: "var(--neu-raised-bg)",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              draggable={false}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    padding: "3px 7px",
                    borderRadius: "999px",
                    background: "#121212",
                    color: "#FFFFFF",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  {item.label}
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBlock: "6px",
                }}
              >
                <div
                  style={{
                    width: "66%",
                    height: "78%",
                    borderRadius: "10px",
                    border: "1px solid rgba(255,255,255,0.16)",
                    background: "rgba(255,255,255,0.04)",
                    boxShadow: "inset 3px 3px 8px rgba(0,0,0,0.7)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "6px",
                  }}
                >
                  <div style={{ height: "5px", width: "45%", borderRadius: "4px", background: "#FFFFFF" }} />
                  <div style={{ height: "24%", width: "100%", borderRadius: "4px", background: "rgba(255,255,255,0.14)" }} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                  {item.name}
                </div>
                <div style={{ fontSize: "11px", opacity: 0.8 }}>{item.category}</div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="container" style={{ textAlign: "center" }}>
        <p className="body-copy" style={{ maxWidth: "40ch", marginInline: "auto" }}>
          Explore six design concepts, from a fashion store to a travel booking app.
        </p>

        {!reducedMotion && (
          <div style={{ marginTop: "12px" }}>
            <button
              type="button"
              className="chip"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? "Resume gallery" : "Pause gallery"}
            </button>
          </div>
        )}

        <div className="gallery-actions">
          <Link href="/concepts" className="pill pill-primary-dark pill-lg">
            View concepts
          </Link>
          <a href="#service-builder" className="pill pill-secondary pill-lg">
            Choose my services
          </a>
        </div>
      </div>
    </section>
  );
}
