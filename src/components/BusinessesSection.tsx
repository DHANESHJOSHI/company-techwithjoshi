"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Rotate3d } from "lucide-react";
import { VERTICALS_DATA } from "@/data/siteData";
import Scene3DEcosystem from "./Scene3DEcosystem";

export default function BusinessesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = VERTICALS_DATA[activeIdx];

  return (
    <section id="our-businesses" className="vert-ref-section">
      <div className="twj-container">
        {/* Header Row */}
        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "52px",
          }}
        >
          <div>
            <div className="twj-eyebrow" style={{ marginBottom: "12px" }}>
              05 // TechWithJoshi Ecosystem
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                margin: 0,
                color: "var(--ink)",
                lineHeight: 1.05,
              }}
            >
              Meet Our Businesses
            </h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }} role="tablist" aria-label="Our Verticals">
            {VERTICALS_DATA.map((v, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`vert-ref-tab-btn ${isActive ? "is-active" : ""}`}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>{v.num}</span>
                  <span>{v.brandName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Asymmetric Split: Editorial Left + Box-Free 3D Orbit Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div
            key={current.id}
            style={{
              animation: "fadeInPane 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
              borderLeft: `2px solid ${current.accentColor}`,
              paddingLeft: "clamp(20px, 3vw, 36px)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: current.accentColor,
                marginBottom: "12px",
              }}
            >
              {current.num} — {current.eyebrow}
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-3)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: "0 0 8px",
                color: "var(--ink)",
              }}
            >
              {current.brandName}
            </h3>

            <div style={{ fontSize: "15.5px", fontWeight: 600, color: "#7DD3FC", marginBottom: "18px" }}>
              {current.tagline}
            </div>

            <p
              style={{
                fontSize: "var(--step-0)",
                lineHeight: 1.7,
                color: "var(--ink-muted)",
                margin: "0 0 28px",
                maxWidth: "56ch",
              }}
            >
              {current.description}
            </p>

            {/* Key Services */}
            <div style={{ marginBottom: "30px" }}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  color: "var(--ink-muted)",
                  textTransform: "uppercase",
                  marginBottom: "12px",
                }}
              >
                Key Services
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {current.services.map((svc) => (
                  <span
                    key={svc}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "7px 14px",
                      borderRadius: "999px",
                      border: "1px solid var(--line)",
                      color: "var(--ink)",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={13} color={current.accentColor} />
                    <span>{svc}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics & Link */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "18px",
                paddingTop: "20px",
                borderTop: "1px solid var(--line)",
              }}
            >
              <div style={{ display: "flex", gap: "32px" }}>
                {current.highlights.map((h) => (
                  <div key={h.label}>
                    <div className="twj-tabular" style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 700, color: "var(--ink)" }}>
                      {h.metric}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--ink-muted)" }}>{h.label}</div>
                  </div>
                ))}
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(current.brandName)}`}
                className="twj-link"
                style={{ fontWeight: 700, fontSize: "14.5px", color: "var(--ink)" }}
              >
                <span>Engage {current.code}</span>
                <ArrowRight size={15} color={current.accentColor} />
              </Link>
            </div>
          </div>

          {/* Box-Free 3D WebGL Vertical Model */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            <Scene3DEcosystem verticalId={current.id} accentHex={current.accentColor} />
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}
            >
              <Rotate3d size={14} color={current.accentColor} />
              <span>Drag to rotate {current.code} 3D model</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
