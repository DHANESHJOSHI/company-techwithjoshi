import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Layers, Sparkles } from "lucide-react";
import { SITE_META } from "@/data/siteData";

export default function TeamSpotlightSection() {
  return (
    <section className="team-bonding1-section">
      <div className="twj-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          {/* Left Typography Column */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                background: "rgba(0, 149, 217, 0.08)",
                border: "1px solid rgba(0, 149, 217, 0.24)",
                color: "#0284C7",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              <Sparkles size={13} />
              <span>People &amp; Engineering Culture</span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#0F172A",
                margin: "0 0 22px",
              }}
            >
              Meet the brilliant minds{" "}
              <span style={{ color: "#0284C7" }}>behind our success.</span>
            </h2>

            <p
              style={{
                fontSize: "16.5px",
                lineHeight: 1.75,
                color: "#475569",
                margin: "0 0 26px",
                maxWidth: "540px",
              }}
            >
              At {SITE_META.companyName}, architects, AI researchers, product designers, growth
              strategists, and technical mentors collaborate as one unified studio—living{" "}
              <strong style={{ color: "#0F172A" }}>{SITE_META.tagline}</strong> in every sprint.
            </p>

            {/* Compact Studio Pillars */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "12px",
                marginBottom: "28px",
              }}
            >
              {[
                { icon: Code2, label: "60+ Product Engineers" },
                { icon: Cpu, label: "24/7 AI Research Pod" },
                { icon: Layers, label: "30+ UI/UX & Brand Creators" },
                { icon: Sparkles, label: "5,000+ Academy Alumni" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "12px",
                      background: "#F8FAFC",
                      border: "1px solid rgba(15,23,42,0.08)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#0F172A",
                    }}
                  >
                    <Icon size={16} color="#0284C7" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link
                href="/life-at-twj"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "13px 26px",
                  borderRadius: "999px",
                  background: "#0F172A",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "14.5px",
                }}
              >
                <span>Explore Life at TWJ</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/career"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "13px 24px",
                  borderRadius: "999px",
                  border: "1.5px solid rgba(15,23,42,0.18)",
                  color: "#0F172A",
                  fontWeight: 700,
                  fontSize: "14.5px",
                }}
              >
                <span>Join Our Team</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Photography Card */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: "28px",
                overflow: "hidden",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                boxShadow: "0 30px 60px rgba(15, 23, 42, 0.14)",
                position: "relative",
                aspectRatio: "4 / 3",
              }}
            >
              <img
                src="/images/team-spotlight.jpg"
                alt="TechWithJoshi Private Limited engineering and design team collaborating"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 55%, rgba(15, 23, 42, 0.72) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "22px",
                  right: "22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "#FFFFFF",
                }}
              >
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.14em", color: "#7DD3FC", textTransform: "uppercase" }}>
                    TechWithJoshi Studio
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 700 }}>
                    {SITE_META.tagline}
                  </div>
                </div>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: "999px",
                    background: "rgba(0, 194, 255, 0.2)",
                    border: "1px solid rgba(0, 242, 254, 0.5)",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  Dahod · Global
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
