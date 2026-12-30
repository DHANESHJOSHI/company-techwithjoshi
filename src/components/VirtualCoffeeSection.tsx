"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Coffee, ShieldCheck } from "lucide-react";
import { SITE_META, VERTICALS_DATA } from "@/data/siteData";

const SERVICE_OPTIONS = [
  "Software & AI Engineering (TWJ Labs)",
  "Web3, Metaverse & Smart Manufacturing",
  "Branding & Digital Growth (TWJ Studio)",
  "IT Skill Training & Corporate Workshops (TWJ Academy)",
  "Placement & Technical Recruitment (TWJ Talent)",
  "Dedicated Offshore Product Team",
];

export default function VirtualCoffeeSection({ preselectedService = "" }: { preselectedService?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(preselectedService || "");
  const [dateTime, setDateTime] = useState("");
  const [notes, setNotes] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Deterministic simple verification challenge (4 + 5 = 9)
  const expectedAnswer = "9";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !service) {
      setError("Please fill in your name, email, and select a service.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (captchaInput.trim() !== expectedAnswer) {
      setError("Human verification check failed: please enter the sum of 4 + 5.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-ref-section">
      {/* Top Running Marquee */}
      <div
        style={{
          overflow: "hidden",
          borderTop: "1px solid rgba(15,23,42,0.08)",
          borderBottom: "1px solid rgba(15,23,42,0.08)",
          padding: "14px 0",
          marginBottom: "56px",
          background: "#FFFFFF",
        }}
      >
        <div className="contact-marquee-strip">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "14px",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#0F172A",
                paddingRight: "40px",
                whiteSpace: "nowrap",
              }}
            >
              {SITE_META.shortName} <span style={{ color: "#0284C7" }}>•</span> {SITE_META.tagline}{" "}
              <span style={{ color: "#0284C7" }}>•</span> Reach out to {SITE_META.shortName}
            </span>
          ))}
        </div>
      </div>

      <div className="twj-container" style={{ maxWidth: "880px" }}>
        <div className="contact-ref-card">
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "7px 14px",
                borderRadius: "999px",
                background: "rgba(2, 132, 199, 0.08)",
                color: "#0284C7",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              <Coffee size={15} />
              <span>Consultation &amp; Discovery</span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.3vw, 2.55rem)",
                fontWeight: 800,
                color: "#0F172A",
                margin: "0 0 10px",
              }}
            >
              Join Us For a Virtual Coffee
            </h2>
            <p style={{ fontSize: "15.5px", color: "#475569", margin: 0 }}>
              Where connections are brewed, ideas percolate, and imagination meets imagination!
            </p>
          </div>

          {submitted ? (
            <div
              style={{
                padding: "32px",
                borderRadius: "20px",
                background: "#F0FDF4",
                border: "1px solid #86EFAC",
                textAlign: "center",
                color: "#14532D",
              }}
            >
              <CheckCircle2 size={40} color="#16A34A" style={{ marginBottom: "12px" }} />
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 800, margin: "0 0 8px" }}>
                Virtual Coffee Request Received!
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.65, margin: "0 0 20px" }}>
                Thank you, <strong>{name}</strong>. Our solution team at{" "}
                <strong>{SITE_META.companyName}</strong> will follow up at{" "}
                <strong>{email}</strong> regarding <strong>{service}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setPhone("");
                  setService("");
                  setDateTime("");
                  setNotes("");
                  setCaptchaInput("");
                }}
                style={{
                  padding: "11px 22px",
                  borderRadius: "999px",
                  border: "none",
                  background: "#0F172A",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "18px" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "16px",
                }}
              >
                <div>
                  <label style={labelStyle} htmlFor="vc-name">
                    Full Name *
                  </label>
                  <input
                    id="vc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Joshi"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle} htmlFor="vc-email">
                    Work Email *
                  </label>
                  <input
                    id="vc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "16px",
                }}
              >
                <div>
                  <label style={labelStyle} htmlFor="vc-phone">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="vc-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle} htmlFor="vc-service">
                    Select your service *
                  </label>
                  <select
                    id="vc-service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="">Select your service *</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {VERTICALS_DATA.map((v) => (
                      <option key={v.id} value={v.brandName}>
                        {v.brandName} — {v.eyebrow}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "16px",
                }}
              >
                <div>
                  <label style={labelStyle} htmlFor="vc-datetime">
                    Preferred date and time (optional)
                  </label>
                  <input
                    id="vc-datetime"
                    type="datetime-local"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle} htmlFor="vc-captcha">
                    Security Check: What is 4 + 5? *
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      id="vc-captcha"
                      type="text"
                      required
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Enter answer (e.g. 9)"
                      style={{ ...inputStyle, paddingLeft: "40px" }}
                    />
                    <ShieldCheck
                      size={16}
                      color="#0284C7"
                      style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label style={labelStyle} htmlFor="vc-notes">
                  Tell us about your project or idea
                </label>
                <textarea
                  id="vc-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share goals, timeline, or how TechWithJoshi can help..."
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>

              {error && (
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background: "#FEF2F2",
                    border: "1px solid #FECACA",
                    color: "#B91C1C",
                    fontSize: "13.5px",
                    fontWeight: 600,
                  }}
                >
                  {error}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "center", paddingTop: "8px" }}>
                <button
                  type="submit"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 10px 10px 28px",
                    borderRadius: "999px",
                    border: "none",
                    background: "#0F172A",
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 12px 26px rgba(15, 23, 42, 0.22)",
                  }}
                >
                  <span>Get Started</span>
                  <span className="btn-circle-arrow" style={{ width: "36px", height: "36px" }}>
                    <ArrowRight size={16} color="#05080F" strokeWidth={2.6} />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: "#334155",
  marginBottom: "7px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 15px",
  borderRadius: "12px",
  border: "1px solid rgba(15, 23, 42, 0.16)",
  background: "#F8FAFC",
  color: "#0F172A",
  fontSize: "14.5px",
  outline: "none",
  fontFamily: "inherit",
};
