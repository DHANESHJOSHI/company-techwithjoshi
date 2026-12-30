import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        userSelect: "none",
      }}
    >
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="twjLogoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C2FF" />
            <stop offset="100%" stopColor="#00F2FE" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="#0F141E"
          stroke="url(#twjLogoGrad)"
          strokeWidth="2"
        />
        <path
          d="M12 16H26M19 16V33"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M27 16L31 32L35 21L38 32"
          stroke="url(#twjLogoGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="38" cy="14" r="2.4" fill="#00F2FE" />
      </svg>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.08 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: compact ? "16px" : "18px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
          }}
        >
          TechWith<span style={{ color: "#00C2FF" }}>Joshi</span>
        </span>
        <span
          style={{
            fontSize: "9.5px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.62)",
            marginTop: "2px",
          }}
        >
          Private Limited
        </span>
      </span>
    </span>
  );
}
