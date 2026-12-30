"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Layers, Monitor, Rotate3d, Sparkles } from "lucide-react";
import { HERO_CAPABILITIES, SITE_META } from "@/data/siteData";
import Scene3DHeroStage, { HERO_VIBES, HeroVibeId } from "./Scene3DHeroStage";

const HERO_SLIDES = [
  "/images/hero-studio.jpg",
  "/images/hero-ai-lab.jpg",
];

export default function HeroSection() {
  const [capIndex, setCapIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [vibe, setVibe] = useState<HeroVibeId>("cyber");
  const [exploded, setExploded] = useState(false);
  const [screenFeedIndex, setScreenFeedIndex] = useState(0);
  const [lastInteraction, setLastInteraction] = useState<string | null>(null);

  useEffect(() => {
    const capTimer = setInterval(() => {
      setCapIndex((prev) => (prev + 1) % HERO_CAPABILITIES.length);
    }, 2600);
    const bgTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5600);
    return () => {
      clearInterval(capTimer);
      clearInterval(bgTimer);
    };
  }, []);

  const handlePartClick = (partName: string) => {
    setScreenFeedIndex((prev) => prev + 1);
    setLastInteraction(`${partName} ⚡`);
  };

  const activeAccent = HERO_VIBES[vibe].accent;

  return (
    <section className="hero4-container" aria-label="Hero">
      {/* Full-Bleed Photographic Backdrop Slider */}
      {HERO_SLIDES.map((src, i) => (
        <div
          key={src}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: bgIndex === i ? 0.34 : 0,
            transform: bgIndex === i ? "scale(1.01)" : "scale(1.06)",
            transition: "opacity 1.3s cubic-bezier(0.22, 1, 0.36, 1), transform 6s cubic-bezier(0.22, 1, 0.36, 1)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Scrim & Architectural Grid */}
      <div className="hero4-bg-overlay" aria-hidden="true" />
      <div className="hero4-bg-grid" aria-hidden="true" />

      {/* Full-Bleed Interactive GLSL + Three.js Stage */}
      <Scene3DHeroStage
        vibe={vibe}
        exploded={exploded}
        screenFeedIndex={screenFeedIndex}
        onPartClick={handlePartClick}
        onToggleExplode={() => setExploded((v) => !v)}
      />

      {/* Corner Metadata */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "92px",
          left: "var(--gutter)",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          letterSpacing: "0.16em",
          color: "rgba(242, 245, 250, 0.45)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      >
        00 // DAHOD · GLOBAL
      </div>

      {/* Main Split Content (Right Side stays completely open for floating 3D Computer) */}
      <div className="twj-container hero4-split-grid" style={{ pointerEvents: "none" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
            pointerEvents: "auto",
          }}
        >
          <div className="twj-eyebrow" style={{ color: activeAccent }}>
            {SITE_META.tagline}
          </div>

          <h1 className="hero4-title">
            TechWith
            <span style={{ color: activeAccent, transition: "color 0.35s ease" }}>Joshi</span>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-mono)",
                fontSize: "clamp(0.85rem, 1.25vw, 1.05rem)",
                fontWeight: 500,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginTop: "14px",
              }}
            >
              Private Limited
            </span>
          </h1>

          {/* Kinetic Capability Strip */}
          <div style={{ minHeight: "30px", display: "flex", alignItems: "center" }}>
            <div key={capIndex} className="hero4-slider-txt" style={{ color: activeAccent }}>
              {HERO_CAPABILITIES[capIndex]}
            </div>
          </div>

          <p
            style={{
              maxWidth: "48ch",
              margin: 0,
              fontSize: "var(--step-0)",
              lineHeight: 1.65,
              color: "rgba(242, 245, 250, 0.84)",
              textWrap: "pretty",
            }}
          >
            End-to-end digital engineering, autonomous AI systems, brand transformation,
            industry skill training, and technical talent solutions built to scale your ambition.
          </p>

          {/* Action Row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              marginTop: "2px",
            }}
          >
            <Link href="/#contact" className="primary-button" style={{ padding: "8px 8px 8px 24px", fontSize: "14.5px" }}>
              <span>Get Started</span>
              <span className="btn-circle-arrow" style={{ width: "34px", height: "34px", background: activeAccent }}>
                <ArrowRight size={16} color="#04101A" strokeWidth={2.4} />
              </span>
            </Link>

            <Link
              href="/#our-businesses"
              className="twj-link"
              style={{
                padding: "10px 8px",
                fontSize: "14.5px",
                fontWeight: 600,
                color: "var(--ink)",
              }}
            >
              <span>Explore Verticals</span>
              <ArrowRight size={15} color={activeAccent} />
            </Link>
          </div>

          {/* Interactive Gen-Z 3D Control Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              paddingTop: "8px",
            }}
          >
            {(Object.keys(HERO_VIBES) as HeroVibeId[]).map((id) => {
              const item = HERO_VIBES[id];
              const isSelected = vibe === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setVibe(id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    minHeight: "34px",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    border: isSelected ? `1px solid ${item.accent}` : "1px solid var(--line)",
                    background: isSelected ? "rgba(255,255,255,0.08)" : "rgba(7,9,13,0.5)",
                    color: isSelected ? "var(--ink)" : "var(--ink-muted)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: item.accent,
                      boxShadow: `0 0 8px ${item.accent}`,
                    }}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "34px",
                padding: "5px 12px",
                borderRadius: "999px",
                border: exploded ? `1px solid ${activeAccent}` : "1px solid var(--line)",
                background: exploded ? "rgba(0,194,255,0.16)" : "rgba(7,9,13,0.5)",
                color: "var(--ink)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                cursor: "pointer",
              }}
            >
              <Layers size={12} color={activeAccent} />
              <span>{exploded ? "Assemble 3D" : "Explode 3D"}</span>
            </button>

            <button
              type="button"
              onClick={() => setScreenFeedIndex((n) => n + 1)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "34px",
                padding: "5px 12px",
                borderRadius: "999px",
                border: "1px solid var(--line)",
                background: "rgba(7,9,13,0.5)",
                color: "var(--ink-muted)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                cursor: "pointer",
              }}
            >
              <Monitor size={12} color={activeAccent} />
              <span>Next Feed</span>
            </button>
          </div>
        </div>

        {/* Open Spatial Stage Right Column */}
        <div
          style={{
            minHeight: "360px",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Bottom Corner Affordances */}
      <a
        href="#our-philosophy"
        aria-label="Scroll to Our Philosophy"
        style={{
          position: "absolute",
          bottom: "22px",
          left: "var(--gutter)",
          zIndex: 4,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-mono)",
          color: "var(--ink-muted)",
          fontSize: "11px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          animation: "scrollBtnFloat 2.4s ease-in-out infinite",
        }}
      >
        <ArrowDown size={15} color={activeAccent} />
        <span>Scroll to Explore</span>
      </a>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "22px",
          right: "var(--gutter)",
          zIndex: 4,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "var(--ink-muted)",
          pointerEvents: "none",
        }}
      >
        {lastInteraction ? <Sparkles size={14} color={activeAccent} /> : <Rotate3d size={14} color={activeAccent} />}
        <span>{lastInteraction ? `${lastInteraction} · Drag or Double-Click` : "Drag, Click Parts or Double-Click 3D"}</span>
      </div>
    </section>
  );
}
