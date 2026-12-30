import React from "react";
import PageHero from "@/components/PageHero";
import { SITE_META } from "@/data/siteData";

export default function TermsAndConditionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        subtitle={`Terms governing the use of ${SITE_META.companyName} websites, platforms, and digital consulting services.`}
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "72px 0 96px" }}>
        <div className="twj-container" style={{ maxWidth: "840px" }}>
          <div className="news-card" style={{ padding: "40px", display: "grid", gap: "20px", lineHeight: 1.78, color: "#334155" }}>
            <p style={{ margin: 0 }}>
              <strong>Last Updated:</strong> January 1, 2026 · <strong>{SITE_META.companyName}</strong>
            </p>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                1. Acceptance of Terms
              </h2>
              <p style={{ margin: 0 }}>
                By accessing this website, you agree to comply with these Terms &amp; Conditions and all applicable laws governing software engineering, digital branding, training, and recruitment services offered by {SITE_META.companyName}.
              </p>
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                2. Intellectual Property
              </h2>
              <p style={{ margin: 0 }}>
                All trademarks, brand marks, visual compositions, and written content published on this platform remain the intellectual property of {SITE_META.companyName} unless otherwise agreed under signed client statements of work.
              </p>
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                3. Client Engagements
              </h2>
              <p style={{ margin: 0 }}>
                Project deliverables, timelines, service-level commitments, and intellectual property assignments for client engagements are governed by mutually executed Master Services Agreements (MSAs).
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
