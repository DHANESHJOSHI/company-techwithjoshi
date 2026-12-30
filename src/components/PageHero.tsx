import React from "react";
import { Sparkles } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section
      style={{
        position: "relative",
        padding: "148px 0 80px",
        background:
          "radial-gradient(circle at 50% 25%, rgba(0, 194, 255, 0.14), transparent 55%), #0A0C10",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
      }}
    >
      <div className="hero4-bg-grid" aria-hidden="true" />
      <div className="twj-container" style={{ position: "relative", zIndex: 2, maxWidth: "900px", textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "7px 15px",
            borderRadius: "999px",
            background: "rgba(0, 194, 255, 0.1)",
            border: "1px solid rgba(0, 194, 255, 0.3)",
            color: "#7DD3FC",
            fontSize: "12px",
            fontWeight: 800,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            marginBottom: "18px",
          }}
        >
          <Sparkles size={13} />
          <span>{eyebrow}</span>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            color: "#FFFFFF",
            margin: "0 0 18px",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: "clamp(15px, 1.4vw, 18px)",
            lineHeight: 1.7,
            color: "rgba(226,232,240,0.76)",
            margin: "0 auto",
            maxWidth: "680px",
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
