"use client";

import React, { useState } from "react";
import { PHILOSOPHY_PILLARS, SITE_META } from "@/data/siteData";

export default function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="our-philosophy" className="virtue-philosophy-section">
      <div className="twj-container">
        <div
          data-reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            alignItems: "end",
            marginBottom: "52px",
          }}
        >
          <div>
            <div className="twj-eyebrow" style={{ marginBottom: "14px" }}>
              01 // Our Philosophy
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                margin: 0,
                color: "var(--ink)",
                textWrap: "balance",
              }}
            >
              Technology with{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--accent)" }}>
                Purpose.
              </span>
              <br />
              Progress with{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--accent-bright)" }}>
                Perspective.
              </span>
            </h2>
          </div>

          <div>
            <p
              style={{
                fontSize: "var(--step-0)",
                lineHeight: 1.7,
                color: "var(--ink-muted)",
                margin: "0 0 14px",
                maxWidth: "56ch",
              }}
            >
              At <strong style={{ color: "var(--ink)" }}>{SITE_META.companyName}</strong>, we believe
              technology should do more than solve a ticket. It should open possibilities, empower
              teams, and move businesses forward. Guided by{" "}
              <strong style={{ color: "var(--accent)" }}>{SITE_META.tagline}</strong>, our craft begins
              with understanding before execution.
            </p>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ink-muted)", letterSpacing: "0.1em" }}>
              ESSENCE // <strong style={{ color: "var(--ink)", letterSpacing: "0.22em" }}>T · W · J · P · L</strong>
            </div>
          </div>
        </div>

        {/* Interactive 5-Pillar Architectural Accordion */}
        <div data-reveal className="virtue-accordion-container">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={pillar.letter}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`virtue-accordion-card ${isActive ? "active" : ""}`}
              >
                <div className="virtue-card-collapsed">
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2rem, 3vw, 2.7rem)",
                      fontWeight: 700,
                      color: isActive ? "var(--accent)" : "var(--ink-muted)",
                      lineHeight: 1,
                      transition: "color 0.3s ease",
                    }}
                  >
                    {pillar.letter}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: isActive ? "var(--ink)" : "var(--ink-muted)",
                      textAlign: "center",
                    }}
                  >
                    {pillar.title.split(" ")[0]}
                  </span>
                </div>

                <div className="virtue-card-expanded">
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      marginBottom: "8px",
                    }}
                  >
                    {pillar.tagline}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--step-2)",
                      fontWeight: 700,
                      color: "var(--ink)",
                      margin: "0 0 12px",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14.5px",
                      lineHeight: 1.7,
                      color: "var(--ink-muted)",
                      margin: 0,
                      maxWidth: "48ch",
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
