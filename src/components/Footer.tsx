"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { SITE_META, VERTICALS_DATA } from "@/data/siteData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="main-footer">
      <div className="twj-container">
        {/* Top Brand Banner */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "36px",
            paddingBottom: "48px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            alignItems: "center",
          }}
        >
          <div>
            <BrandLogo />
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)",
                fontWeight: 700,
                color: "#FFFFFF",
                margin: "20px 0 12px",
                lineHeight: 1.2,
              }}
            >
              {SITE_META.tagline}.{" "}
              <span style={{ color: "#00C2FF" }}>{SITE_META.secondaryTagline}</span>
            </h3>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.7,
                color: "rgba(226,232,240,0.72)",
                maxWidth: "560px",
                margin: 0,
              }}
            >
              Headquartered in <strong style={{ color: "#FFFFFF" }}>Dahod, Gujarat, India</strong>,{" "}
              {SITE_META.companyName} powers businesses worldwide with{" "}
              <strong style={{ color: "#FFFFFF" }}>scalable, future-ready tech solutions</strong>.
              Wherever you are, we&apos;re ready to build with you.
            </p>
          </div>

          {/* Newsletter Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "20px",
              padding: "28px",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: "#00C2FF",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Subscribe to Newsletter
            </div>
            <p style={{ fontSize: "14px", color: "rgba(226,232,240,0.72)", margin: "0 0 16px" }}>
              Monthly insights on AI engineering, product design, and digital growth.
            </p>
            {subscribed ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: "rgba(16,185,129,0.14)",
                  border: "1px solid rgba(16,185,129,0.35)",
                  color: "#6EE7B7",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={18} />
                <span>Subscribed! Welcome to TechWithJoshi updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Newsletter email address"
                  style={{
                    flex: "1 1 200px",
                    padding: "12px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.16)",
                    background: "rgba(10,10,12,0.8)",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "12px 20px",
                    borderRadius: "999px",
                    border: "none",
                    background: "linear-gradient(135deg, #00C2FF 0%, #00F2FE 100%)",
                    color: "#05080F",
                    fontWeight: 700,
                    fontSize: "14px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span>Subscribe</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            )}
            {error && (
              <div style={{ marginTop: "8px", fontSize: "12.5px", color: "#FCA5A5" }}>
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Middle Columns: Offices, Verticals, Quick Links, Direct Contact */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "32px",
            padding: "44px 0",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <h4 style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#00C2FF", margin: "0 0 18px" }}>
              Office Address
            </h4>
            <div style={{ display: "grid", gap: "14px" }}>
              {SITE_META.offices.map((office) => (
                <div key={office.role} style={{ fontSize: "13.5px", lineHeight: 1.55 }}>
                  <div style={{ fontWeight: 700, color: "#FFFFFF", display: "flex", alignItems: "center", gap: "6px" }}>
                    <MapPin size={13} color="#00C2FF" />
                    <span>{office.role}: {office.city}</span>
                  </div>
                  <div style={{ color: "rgba(226,232,240,0.62)", paddingLeft: "19px" }}>
                    {office.address}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#00C2FF", margin: "0 0 18px" }}>
              Our Businesses
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "11px" }}>
              {VERTICALS_DATA.map((v) => (
                <li key={v.id}>
                  <Link href="/#our-businesses" style={{ fontSize: "14px", color: "rgba(226,232,240,0.8)" }}>
                    {v.brandName} — <span style={{ color: "rgba(226,232,240,0.52)" }}>{v.eyebrow}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#00C2FF", margin: "0 0 18px" }}>
              Company
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "11px" }}>
              {[
                { href: "/life-at-twj", label: "Life at TechWithJoshi" },
                { href: "/career", label: "Careers & Open Roles" },
                { href: "/events", label: "Events & Summits" },
                { href: "/blog", label: "Insights & Blog" },
                { href: "/contact", label: "Book a Virtual Coffee" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: "14px", color: "rgba(226,232,240,0.8)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#00C2FF", margin: "0 0 18px" }}>
              Connect
            </h4>
            <div style={{ display: "grid", gap: "14px" }}>
              <a
                href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
                style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14.5px", color: "#FFFFFF", fontWeight: 600 }}
              >
                <Phone size={15} color="#00C2FF" />
                <span>{SITE_META.phone}</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14.5px", color: "#FFFFFF", fontWeight: 600 }}
              >
                <Mail size={15} color="#00C2FF" />
                <span>{SITE_META.email}</span>
              </a>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "rgba(226,232,240,0.58)", lineHeight: 1.6 }}>
                Software Engineering · Branding &amp; Growth · Skill Training · Talent Solutions
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          style={{
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "13px",
            color: "rgba(226,232,240,0.6)",
          }}
        >
          <div>
            © {new Date().getFullYear()} {SITE_META.companyName}. All Rights Reserved.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Link href="/privacy-policy" style={{ color: "rgba(226,232,240,0.75)" }}>
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms-and-conditions" style={{ color: "rgba(226,232,240,0.75)" }}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
