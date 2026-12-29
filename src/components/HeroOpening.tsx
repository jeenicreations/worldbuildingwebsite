"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ServiceObject } from "@/components/ServiceGlyphs";

const TOTAL_DURATION_MS = 14200;
const START_OFFSET_MS = 620;

interface HeroScene {
  id: string;
  label: string;
  startMs: number;
  endMs: number;
  copy: string;
}

const SCENES: HeroScene[] = [
  {
    id: "build",
    label: "BUILD",
    startMs: 0,
    endMs: 3000,
    copy: "Websites and apps built\naround your business.",
  },
  {
    id: "grow",
    label: "GROW",
    startMs: 3000,
    endMs: 5800,
    copy: "Turn searches and ads\ninto real enquiries.",
  },
  {
    id: "services",
    label: "FOUR SERVICES",
    startMs: 5800,
    endMs: 8400,
    copy: "Which service do you\nwant to start with?",
  },
  {
    id: "local",
    label: "LOCAL",
    startMs: 8400,
    endMs: 11200,
    copy: "Help local customers\nfind you on Google.",
  },
  {
    id: "tools",
    label: "TOOLS",
    startMs: 11200,
    endMs: 14200,
    copy: "Manage attendance and\nleads in one place.",
  },
];

function getSceneIndex(timeMs: number): number {
  const t = ((timeMs % TOTAL_DURATION_MS) + TOTAL_DURATION_MS) % TOTAL_DURATION_MS;
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (t >= SCENES[i].startMs) return i;
  }
  return 0;
}

export function HeroOpening() {
  const stageRef = useRef<HTMLElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const [timeMs, setTimeMs] = useState(START_OFFSET_MS);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const timeRef = useRef(START_OFFSET_MS);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setIsPaused(true);
        timeRef.current = START_OFFSET_MS;
        setTimeMs(START_OFFSET_MS);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion || !inView || !pageVisible) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      } else {
        const dt = Math.min(now - lastFrameRef.current, 100);
        lastFrameRef.current = now;
        timeRef.current = (timeRef.current + dt) % TOTAL_DURATION_MS;
        setTimeMs(timeRef.current);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, reducedMotion, inView, pageVisible]);

  const activeIndex = getSceneIndex(timeMs);
  const scene = SCENES[activeIndex];
  const sceneDuration = scene.endMs - scene.startMs;
  const sceneProgress = Math.max(0, Math.min(1, (timeMs - scene.startMs) / sceneDuration));

  const goToScene = useCallback((idx: number, pause = true) => {
    const normalized = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
    const targetMs = SCENES[normalized].startMs + 220;
    timeRef.current = targetMs;
    setTimeMs(targetMs);
    if (pause) setIsPaused(true);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goToScene(activeIndex + 1, true);
      else goToScene(activeIndex - 1, true);
    }
  };

  const primaryCtaClass = "pill pill-primary-cream pill-lg pill-full";
  const counterText = `0${activeIndex + 1} / 05`;

  return (
    <section
      ref={stageRef}
      id="top"
      className="hero-stage"
      aria-label="WORLDBUILDING showcase"
      style={{ color: "#FFFFFF" }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onFocusCapture={(e) => {
        if ((e.target as HTMLElement).closest(".hero-service-col")) {
          setIsPaused(true);
        }
      }}
    >
      <SiteHeader variant="overlay" tone="cream" />

      {/* Accessible stable H1 */}
      <h1 className="sr-only">
        WORLDBUILDING — websites, apps, software and marketing for your business
      </h1>

      {/* Decorative animated elements over continuous matte-black dotted stage */}
      <div className="hero-bg-layer" aria-hidden="true">
        {activeIndex === 0 && (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg
              viewBox="0 0 360 640"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              style={{ position: "absolute", inset: 0 }}
            >
              <polygon
                points="36,126 62,110 56,144"
                fill="#408CFF"
                style={{ ["--r" as string]: "-10deg", animation: "floatSlow 4.2s ease-in-out infinite" }}
              />
              <polygon
                points="296,118 326,136 292,150"
                fill="#00B894"
                style={{ ["--r" as string]: "14deg", animation: "floatSlow 3.8s ease-in-out infinite" }}
              />
              <polygon
                points="58,342 84,328 76,360"
                fill="#FF5A13"
                style={{ ["--r" as string]: "8deg", animation: "floatSlow 4.6s ease-in-out infinite" }}
              />
              <polygon
                points="278,332 308,320 302,350"
                fill="#F3EEDC"
                style={{ ["--r" as string]: "-6deg", animation: "floatSlow 4s ease-in-out infinite" }}
              />
              <polygon
                points="162,112 180,96 184,120"
                fill="#FFD43B"
                style={{ ["--r" as string]: "12deg", animation: "floatSlow 5s ease-in-out infinite" }}
              />
              <polygon
                points="324,254 342,272 318,278"
                fill="#00C8FF"
                style={{ ["--r" as string]: "-14deg", animation: "floatSlow 4.4s ease-in-out infinite" }}
              />
            </svg>
          </div>
        )}

        {activeIndex === 1 && (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg viewBox="0 0 360 640" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <polygon points="-20,420 380,170 380,260 -20,510" fill="#00B894" opacity="0.22" />
              <line x1="-20" y1="398" x2="380" y2="148" stroke="#FF5A13" strokeWidth="3.5" />
              <line x1="-20" y1="528" x2="380" y2="278" stroke="#F3EEDC" strokeWidth="2.5" opacity="0.7" />
              <circle
                cx="180"
                cy="252"
                r="146"
                fill="none"
                stroke="#408CFF"
                strokeWidth="1.5"
                opacity="0.55"
                style={{ transformOrigin: "180px 252px", animation: "pulseRing 3.4s ease-in-out infinite" }}
              />
              <circle
                cx="180"
                cy="252"
                r="178"
                fill="none"
                stroke="#00C8FF"
                strokeWidth="1"
                opacity="0.32"
              />
            </svg>
          </div>
        )}

        {activeIndex === 3 && (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg viewBox="0 0 360 640" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <ellipse cx="180" cy="364" rx="146" ry="22" fill="none" stroke="#408CFF" strokeWidth="3" opacity="0.55" />
              <ellipse cx="180" cy="364" rx="108" ry="15" fill="none" stroke="#00B894" strokeWidth="3" opacity="0.7" />
              <ellipse cx="180" cy="364" rx="68" ry="9" fill="none" stroke="#F3EEDC" strokeWidth="2.5" opacity="0.65" />
            </svg>
          </div>
        )}

        {activeIndex === 4 && (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg viewBox="0 0 360 640" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <line x1="-10" y1="358" x2="370" y2="178" stroke="#FF5A13" strokeWidth="4" />
            </svg>
          </div>
        )}
      </div>

      {/* Center Display Stage */}
      {activeIndex === 2 ? (
        <div className="hero-services-grid" aria-label="Featured services">
          <Link
            href="/services/websites"
            className="hero-service-col"
            style={{ background: "linear-gradient(145deg, #181818, #0D0D0D)", color: "#FF5A13" }}
          >
            <span className="hero-service-col__word" style={{ color: "#FF5A13" }}>WEB</span>
            <ServiceObject id="websites" size={62} />
            <span className="hero-service-col__arrow" style={{ color: "#FF5A13" }} aria-hidden="true">↗</span>
          </Link>
          <Link
            href="/services/apps"
            className="hero-service-col"
            style={{ background: "linear-gradient(145deg, #161616, #0B0B0B)", color: "#408CFF" }}
          >
            <span className="hero-service-col__word" style={{ color: "#408CFF" }}>APPS</span>
            <ServiceObject id="apps" size={62} />
            <span className="hero-service-col__arrow" style={{ color: "#408CFF" }} aria-hidden="true">↗</span>
          </Link>
          <Link
            href="/services/seo"
            className="hero-service-col"
            style={{ background: "linear-gradient(145deg, #1A1A1A, #0D0D0D)", color: "#00B894" }}
          >
            <span className="hero-service-col__word" style={{ color: "#00B894" }}>SEO</span>
            <ServiceObject id="seo" size={62} />
            <span className="hero-service-col__arrow" style={{ color: "#00B894" }} aria-hidden="true">↗</span>
          </Link>
          <Link
            href="/services/marketing"
            className="hero-service-col"
            style={{ background: "linear-gradient(145deg, #171717, #0C0C0C)", color: "#FFD43B" }}
          >
            <span className="hero-service-col__word" style={{ color: "#FFD43B" }}>ADS</span>
            <ServiceObject id="marketing" size={62} />
            <span className="hero-service-col__arrow" style={{ color: "#FFD43B" }} aria-hidden="true">↗</span>
          </Link>
        </div>
      ) : (
        <div className="hero-word-anchor" aria-hidden="true">
          {activeIndex === 0 && (
            <div
              className="hero-display-word"
              style={{ fontSize: "clamp(4rem, 23vw, 11.5rem)", color: "#F3EEDC", gap: "0.02em" }}
            >
              <span>B</span>
              <span>U</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "0.56em",
                  marginInline: "0.02em",
                  transform: "rotate(-6deg)",
                  animation: "floatSlow 3.6s ease-in-out infinite",
                }}
              >
                <ServiceObject id="apps" size={96} />
              </span>
              <span>L</span>
              <span>D</span>
            </div>
          )}

          {activeIndex === 1 && (
            <div
              className="hero-display-word hero-grow-text"
              style={{ fontSize: "clamp(3.8rem, 22vw, 11rem)", gap: "0.01em", color: "#F3EEDC" }}
            >
              <span>G</span>
              <span>R</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "0.86em",
                  height: "0.86em",
                  borderRadius: "50%",
                  background: "#0D0D0D",
                  border: "4px solid #F3EEDC",
                  marginInline: "0.02em",
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "8px 8px 18px rgba(0,0,0,0.8)",
                }}
              >
                <svg
                  viewBox="0 0 80 80"
                  width="100%"
                  height="100%"
                  style={{ animation: "spinSlow 8s linear infinite" }}
                >
                  <circle cx="40" cy="40" r="36" fill="#0D0D0D" />
                  <ellipse cx="40" cy="40" rx="14" ry="36" fill="none" stroke="#408CFF" strokeWidth="2.5" opacity="0.95" />
                  <ellipse cx="40" cy="40" rx="28" ry="36" fill="none" stroke="#00B894" strokeWidth="2.5" opacity="0.85" />
                  <line x1="4" y1="40" x2="76" y2="40" stroke="#FFD43B" strokeWidth="2.5" />
                </svg>
              </span>
              <span>W</span>
            </div>
          )}

          {activeIndex === 3 && (
            <div
              className="hero-display-word"
              style={{ fontSize: "clamp(3.5rem, 20vw, 10rem)", color: "#F3EEDC", gap: "0.02em" }}
            >
              <span>L</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "0.88em",
                  height: "0.88em",
                  borderRadius: "50%",
                  background: "#408CFF",
                  border: "7px solid #00B894",
                  boxShadow: "inset 0 0 0 7px #F3EEDC, 8px 8px 18px rgba(0,0,0,0.75)",
                  marginInline: "0.02em",
                }}
              >
                <span
                  style={{
                    width: "36%",
                    height: "36%",
                    borderRadius: "50%",
                    background: "#0D0D0D",
                    display: "block",
                  }}
                />
              </span>
              <span>C</span>
              <span>A</span>
              <span>L</span>
            </div>
          )}

          {activeIndex === 4 && (
            <div
              className="hero-display-word"
              style={{ fontSize: "clamp(3.5rem, 20vw, 10rem)", color: "#F3EEDC", gap: "0.01em" }}
            >
              <span>T</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "0.82em",
                  height: "0.82em",
                  borderRadius: "50%",
                  background: "#408CFF",
                  border: "4px solid #0D0D0D",
                  boxShadow: "6px 6px 14px rgba(0,0,0,0.8)",
                  marginInline: "0.01em",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    width: "34%",
                    height: "34%",
                    borderRadius: "50%",
                    background: "#F3EEDC",
                    border: "2px solid #0D0D0D",
                  }}
                />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "0.82em",
                  height: "0.82em",
                  borderRadius: "50%",
                  background: "#00B894",
                  border: "4px solid #0D0D0D",
                  boxShadow: "6px 6px 14px rgba(0,0,0,0.8)",
                  marginInline: "0.01em",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    width: "34%",
                    height: "34%",
                    borderRadius: "50%",
                    background: "#F3EEDC",
                    border: "2px solid #0D0D0D",
                  }}
                />
              </span>
              <span>L</span>
              <span>S</span>
            </div>
          )}
        </div>
      )}

      {/* Bottom readable content and stable controls */}
      <div
        className="hero-content"
        style={
          activeIndex === 2
            ? {
                background: "linear-gradient(to top, rgba(13,13,13,0.96) 65%, rgba(13,13,13,0))",
                paddingTop: "32px",
              }
            : undefined
        }
      >
        <p className="hero-copy">{scene.copy}</p>

        <div className="hero-cta-wrap">
          <Link href="/plan" className={primaryCtaClass}>
            <span>Build my plan</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="hero-controls-row">
          <div className="hero-progress-group">
            <span className="hero-counter">{counterText}</span>
            <div className="hero-bars" role="group" aria-label="Opening slides">
              {SCENES.map((s, idx) => {
                const isDone = idx < activeIndex;
                const isCurrent = idx === activeIndex;
                const fillScale = isDone ? 1 : isCurrent ? sceneProgress : 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="hero-bar-btn"
                    aria-label={`Show slide ${idx + 1}: ${s.label}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => goToScene(idx, true)}
                  >
                    <span className="hero-bar-track">
                      <span
                        className="hero-bar-fill"
                        style={{ transform: `scaleX(${fillScale})` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hero-ctrl-buttons">
            <button
              type="button"
              className="hero-circle-btn"
              aria-label={isPaused ? "Play opening sequence" : "Pause opening sequence"}
              onClick={() => setIsPaused((p) => !p)}
            >
              {isPaused ? "▶" : "❚❚"}
            </button>
            <button
              type="button"
              className="hero-circle-btn"
              aria-label="Previous slide"
              onClick={() => goToScene(activeIndex - 1, true)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-circle-btn"
              aria-label="Next slide"
              onClick={() => goToScene(activeIndex + 1, true)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
