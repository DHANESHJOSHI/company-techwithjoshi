import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_META } from "@/data/siteData";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "88vh",
        background: "radial-gradient(circle at 50% 35%, rgba(0, 194, 255, 0.14), transparent 55%), #0A0C10",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        padding: "130px 24px 80px",
      }}
    >
      <div
        className="twj-container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "48px",
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "0.2em",
              color: "#00C2FF",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            {SITE_META.companyName}
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.2rem, 8vw, 6.5rem)",
              fontWeight: 900,
              lineHeight: 0.95,
              margin: "0 0 18px",
              background: "linear-gradient(180deg, #FFFFFF, #7DD3FC)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            404
          </h1>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 700, margin: "0 0 12px" }}>
            Page Not Found
          </h2>
          <p style={{ fontSize: "15.5px", lineHeight: 1.7, color: "rgba(226,232,240,0.75)", margin: "0 0 28px", maxWidth: "460px" }}>
            The page you are looking for doesn&apos;t exist or has moved. Explore our four technology verticals or return home.
          </p>
          <Link href="/" className="primary-button">
            <span>Back to Home</span>
            <span className="btn-circle-arrow">
              <ArrowRight size={15} color="#05080F" />
            </span>
          </Link>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "24px",
            padding: "36px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, marginBottom: "8px", color: "#00F2FE" }}>
            {SITE_META.tagline}
          </div>
          <p style={{ fontSize: "14px", color: "rgba(226,232,240,0.7)", margin: 0, lineHeight: 1.6 }}>
            Software Engineering · Branding &amp; Marketing · Skill Training · Placement &amp; Recruitment
          </p>
        </div>
      </div>
    </main>
  );
}
