"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, X } from "lucide-react";
import { COLLABS_DATA, CollabProject } from "@/data/siteData";

export default function CollabsSection() {
  const [selected, setSelected] = useState<CollabProject | null>(null);

  return (
    <section id="our-creations" className="collabs-section">
      <div className="twj-container">
        <div data-reveal style={{ textAlign: "center", maxWidth: "740px", margin: "0 auto 52px" }}>
          <div className="twj-eyebrow" style={{ marginBottom: "12px" }}>
            07 // Our Creations
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.1rem, 4vw, 3.4rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              margin: "0 0 14px",
            }}
          >
            Our <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "#00C2FF" }}>Collabs</span>
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.7, color: "rgba(226,232,240,0.75)", margin: 0 }}>
            Discover the digital experiences, AI platforms, and scalable enterprise ecosystems
            engineered by TechWithJoshi Private Limited.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {COLLABS_DATA.map((item) => (
            <article
              key={item.id}
              className="collab-card"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-l)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.45s var(--ease-out), border-color 0.45s var(--ease-out)",
              }}
            >
              {/* Project Preview Image */}
              <div style={{ position: "relative", height: "195px", overflow: "hidden" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(10,12,16,0.12) 0%, rgba(18,19,22,0.88) 100%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "16px",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    background: "rgba(10,12,16,0.78)",
                    border: `1px solid ${item.accent}66`,
                    color: item.accent,
                    backdropFilter: "blur(6px)",
                  }}
                >
                  {item.category}
                </span>
                <Layers
                  size={18}
                  color={item.accent}
                  style={{ position: "absolute", top: "16px", right: "16px" }}
                />
              </div>

              <div style={{ padding: "22px 26px 26px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "23px",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      margin: "0 0 5px",
                    }}
                  >
                    {item.name}
                  </h3>
                  <div style={{ fontSize: "13.5px", fontWeight: 600, color: item.accent, marginBottom: "10px" }}>
                    {item.tagline}
                  </div>
                  <p style={{ fontSize: "14.5px", lineHeight: 1.65, color: "rgba(226,232,240,0.75)", margin: 0 }}>
                    {item.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: "11.5px",
                          padding: "4px 10px",
                          borderRadius: "8px",
                          background: "rgba(255,255,255,0.06)",
                          color: "rgba(255,255,255,0.82)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: "14px",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#94A3B8" }}>
                      {item.metrics}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      style={{
                        background: "transparent",
                        border: "none",
                        padding: 0,
                        color: "#FFFFFF",
                        fontWeight: 700,
                        fontSize: "13.5px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        cursor: "pointer",
                      }}
                    >
                      <span>Case Study</span>
                      <ExternalLink size={14} color={item.accent} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(5, 8, 15, 0.82)",
            backdropFilter: "blur(8px)",
            zIndex: 9998,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#12151E",
              border: `1px solid ${selected.accent}55`,
              borderRadius: "24px",
              overflow: "hidden",
              maxWidth: "580px",
              width: "100%",
              color: "#FFFFFF",
              boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ position: "relative", height: "210px" }}>
              <img src={selected.image} alt={selected.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  background: "rgba(10,12,16,0.78)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  width: "36px",
                  height: "36px",
                  color: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={17} />
              </button>
            </div>
            <div style={{ padding: "30px" }}>
              <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.16em", color: selected.accent, marginBottom: "8px" }}>
                {selected.category}
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, margin: "0 0 8px" }}>
                {selected.name}
              </h3>
              <p style={{ color: selected.accent, fontWeight: 600, fontSize: "15px", margin: "0 0 14px" }}>
                {selected.tagline}
              </p>
              <p style={{ color: "rgba(226,232,240,0.82)", lineHeight: 1.7, fontSize: "15px", margin: "0 0 20px" }}>
                {selected.description}
              </p>
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: "14px",
                  background: "rgba(0, 194, 255, 0.08)",
                  border: "1px solid rgba(0, 194, 255, 0.25)",
                  marginBottom: "22px",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Verified Impact: {selected.metrics}
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(`Similar to ${selected.name}`)}`}
                onClick={() => setSelected(null)}
                className="primary-button"
              >
                <span>Build a Similar Solution</span>
                <span className="btn-circle-arrow">
                  <ArrowRight size={15} color="#05080F" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
