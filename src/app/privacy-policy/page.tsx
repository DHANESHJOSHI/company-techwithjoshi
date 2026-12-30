import React from "react";
import PageHero from "@/components/PageHero";
import { SITE_META } from "@/data/siteData";

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        subtitle={`How ${SITE_META.companyName} protects and manages client, visitor, and partner information.`}
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "72px 0 96px" }}>
        <div className="twj-container" style={{ maxWidth: "840px" }}>
          <div className="news-card" style={{ padding: "40px", display: "grid", gap: "20px", lineHeight: 1.78, color: "#334155" }}>
            <p style={{ margin: 0 }}>
              <strong>Effective Date:</strong> January 1, 2026 · <strong>{SITE_META.companyName}</strong>
            </p>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                1. Information We Collect
              </h2>
              <p style={{ margin: 0 }}>
                We collect only the contact and project inquiry information you voluntarily submit through our consultation, career, newsletter, or event registration forms, including your name, email address, phone number, and service preferences.
              </p>
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                2. How We Use Information
              </h2>
              <p style={{ margin: 0 }}>
                Submitted details are used exclusively to respond to consultation requests, process career applications, deliver requested technical resources, and improve our digital consulting services across our four business verticals.
              </p>
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "#0F172A", margin: "0 0 8px" }}>
                3. Data Security &amp; Contact
              </h2>
              <p style={{ margin: 0 }}>
                We adhere to strict organizational security controls and modern data-protection practices. For privacy inquiries or data removal requests, email us at{" "}
                <a href={`mailto:${SITE_META.email}`} style={{ color: "#0284C7", fontWeight: 700 }}>
                  {SITE_META.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
