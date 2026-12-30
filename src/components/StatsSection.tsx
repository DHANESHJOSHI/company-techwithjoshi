"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STATS_DATA } from "@/data/siteData";

function AnimatedCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 26);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span className="twj-tabular">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="stats-counter-section">
      <div className="twj-container">
        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "28px",
            marginBottom: "56px",
          }}
        >
          <div>
            <div className="twj-eyebrow" style={{ marginBottom: "14px" }}>
              03 // Measured Impact
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                margin: "0 0 18px",
                textTransform: "uppercase",
                textWrap: "balance",
              }}
            >
              10+ Years.
              <br />
              <span style={{ color: "var(--accent)" }}>Thousands of Stories.</span>
              <br />
              One Journey.
            </h2>
            <p
              style={{
                fontSize: "var(--step-0)",
                lineHeight: 1.65,
                color: "var(--ink-muted)",
                maxWidth: "56ch",
                margin: 0,
              }}
            >
              From engineering and brands to skills and careers, TechWithJoshi Private Limited
              creates compounding impact across businesses, industries, and communities.
            </p>
          </div>

          <Link href="/contact" className="primary-button">
            <span>Get Started</span>
            <span className="btn-circle-arrow">
              <ArrowRight size={15} color="#04101A" strokeWidth={2.5} />
            </span>
          </Link>
        </div>

        {/* Architectural Hairline Tabular Grid (no heavy card boxes) */}
        <div
          data-reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          {STATS_DATA.map((item, idx) => (
            <div
              key={item.label}
              style={{
                padding: "32px 24px",
                borderRight: idx < STATS_DATA.length - 1 ? "1px solid var(--line)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.4rem, 3.8vw, 3.4rem)",
                  fontWeight: 700,
                  color: "var(--accent)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                <AnimatedCounter target={item.value} suffix={item.suffix} active={visible} />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--ink)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </div>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "var(--ink-muted)",
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
