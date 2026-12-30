import React from "react";
import { PARTNERS_ROW_1, PARTNERS_ROW_2 } from "@/data/siteData";

function PartnerPill({ name }: { name: string }) {
  return (
    <div
      style={{
        minWidth: "210px",
        padding: "18px 26px",
        borderRadius: "16px",
        background: "#FFFFFF",
        border: "1px solid rgba(15, 23, 42, 0.08)",
        boxShadow: "0 6px 20px rgba(15, 23, 42, 0.04)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "15px",
        color: "#0F172A",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #0284C7, #00C2FF)",
          flexShrink: 0,
        }}
      />
      <span>{name}</span>
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section id="partners" className="partners-section">
      <div className="twj-container" style={{ marginBottom: "38px", textAlign: "center" }}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 800,
            letterSpacing: "0.2em",
            color: "#0284C7",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          Partners
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.85rem, 3.2vw, 2.7rem)",
            fontWeight: 800,
            color: "#0F172A",
            margin: 0,
          }}
        >
          Trusted By Innovative Teams Worldwide
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px", overflow: "hidden" }}>
        <div className="marquee-track marquee-left">
          {[...PARTNERS_ROW_1, ...PARTNERS_ROW_1].map((name, idx) => (
            <PartnerPill key={`r1-${idx}-${name}`} name={name} />
          ))}
        </div>

        <div className="marquee-track marquee-right">
          {[...PARTNERS_ROW_2, ...PARTNERS_ROW_2].map((name, idx) => (
            <PartnerPill key={`r2-${idx}-${name}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
