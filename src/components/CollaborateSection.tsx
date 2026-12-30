import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_META } from "@/data/siteData";
import Scene3DCollaborate from "./Scene3DCollaborate";

const STEPS = [
  {
    num: "01",
    title: "Your Idea",
    desc: "Share your vision, product challenge, or growth target with our solution architects.",
  },
  {
    num: "02",
    title: "TWJ Vision",
    desc: "Where Imagination Meets Imagination—we co-design a scalable architecture, brand & roadmap.",
  },
  {
    num: "03",
    title: "Success",
    desc: "Rapid engineering execution, transparent milestones, and measurable market impact.",
  },
];

export default function CollaborateSection() {
  return (
    <section id="help-section" className="help-cta-section">
      <div className="twj-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          {/* Open Spatial Three.js 3D Core */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px" }}>
            <Scene3DCollaborate />
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--ink-muted)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              09 // Move cursor to tilt 3D core
            </div>
          </div>

          {/* Editorial Hairline Process List */}
          <div data-reveal>
            <div className="twj-eyebrow" style={{ marginBottom: "14px" }}>
              Let&apos;s Collaborate
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                margin: "0 0 36px",
                color: "var(--ink)",
              }}
            >
              Let&apos;s Build Your{" "}
              <span style={{ color: "var(--accent)" }}>Success Story.</span>
            </h2>

            <div style={{ borderTop: "1px solid var(--line)", marginBottom: "34px" }}>
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "20px",
                    padding: "20px 0",
                    borderBottom: "1px solid var(--line)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "var(--accent)",
                      lineHeight: 1.3,
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, color: "var(--ink)", marginBottom: "4px" }}>
                      {step.title}
                    </div>
                    <div style={{ fontSize: "14.5px", color: "var(--ink-muted)", lineHeight: 1.6 }}>
                      {step.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/#contact" className="primary-button" style={{ padding: "8px 8px 8px 24px", fontSize: "14.5px" }}>
              <span>Start a Conversation</span>
              <span className="btn-circle-arrow" style={{ width: "34px", height: "34px" }}>
                <ArrowRight size={16} color="#04101A" strokeWidth={2.5} />
              </span>
            </Link>

            <div style={{ marginTop: "16px", fontFamily: "var(--font-mono)", fontSize: "11.5px", color: "var(--ink-muted)" }}>
              {SITE_META.companyName} · {SITE_META.tagline}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
