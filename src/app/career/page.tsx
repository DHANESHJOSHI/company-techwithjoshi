"use client";

import React, { useState } from "react";
import { ArrowRight, Briefcase, CheckCircle2, MapPin, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import { JOB_ROLES, JobRole, SITE_META } from "@/data/siteData";

const DEPARTMENTS = ["All", "Engineering", "AI & Data", "Design & Brand", "Training & HR"] as const;

export default function CareerPage() {
  const [dept, setDept] = useState<(typeof DEPARTMENTS)[number]>("All");
  const [applyingRole, setApplyingRole] = useState<JobRole | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filtered = dept === "All" ? JOB_ROLES : JOB_ROLES.filter((r) => r.department === dept);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <PageHero
        eyebrow="Careers at TechWithJoshi"
        title="Build the Future with Us"
        subtitle={`Join ${SITE_META.companyName} and collaborate with high-craft engineers, AI architects, and brand builders.`}
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "72px 0 96px" }}>
        <div className="twj-container">
          {/* Department Filter Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
            {DEPARTMENTS.map((d) => {
              const active = dept === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "999px",
                    border: active ? "1px solid #0284C7" : "1px solid rgba(15,23,42,0.14)",
                    background: active ? "#0284C7" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#334155",
                    fontWeight: 700,
                    fontSize: "13.5px",
                    cursor: "pointer",
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>

          <div style={{ display: "grid", gap: "20px" }}>
            {filtered.map((role) => (
              <article
                key={role.id}
                className="news-card"
                style={{
                  padding: "28px 30px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <div style={{ maxWidth: "740px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        letterSpacing: "0.12em",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        background: "rgba(2, 132, 199, 0.1)",
                        color: "#0284C7",
                        textTransform: "uppercase",
                      }}
                    >
                      {role.department}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#64748B", fontWeight: 600 }}>
                      <MapPin size={14} /> {role.location}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#64748B", fontWeight: 600 }}>
                      <Briefcase size={14} /> {role.experience} · {role.type}
                    </span>
                  </div>

                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, margin: "0 0 8px", color: "#0F172A" }}>
                    {role.title}
                  </h2>
                  <p style={{ fontSize: "14.5px", lineHeight: 1.65, color: "#475569", margin: "0 0 14px" }}>
                    {role.summary}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {role.skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          padding: "4px 10px",
                          borderRadius: "8px",
                          background: "#F1F5F9",
                          color: "#334155",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setApplyingRole(role);
                    setSubmitted(false);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 24px",
                    borderRadius: "999px",
                    border: "none",
                    background: "#0F172A",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  <span>Apply Now</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {applyingRole && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setApplyingRole(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(5, 8, 15, 0.78)",
            backdropFilter: "blur(6px)",
            zIndex: 9998,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#FFFFFF",
              color: "#0F172A",
              borderRadius: "24px",
              padding: "34px",
              maxWidth: "520px",
              width: "100%",
              boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span style={{ fontSize: "12px", fontWeight: 800, color: "#0284C7", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                Apply for Role
              </span>
              <button
                type="button"
                aria-label="Close application modal"
                onClick={() => setApplyingRole(null)}
                style={{ background: "#F1F5F9", border: "none", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              >
                <X size={16} />
              </button>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 800, margin: "0 0 18px" }}>
              {applyingRole.title}
            </h3>

            {submitted ? (
              <div style={{ padding: "24px", borderRadius: "16px", background: "#F0FDF4", border: "1px solid #86EFAC", color: "#14532D" }}>
                <CheckCircle2 size={28} color="#16A34A" style={{ marginBottom: "8px" }} />
                <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "6px" }}>Application Submitted!</div>
                <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6 }}>
                  Thanks {applicantName}! Our TWJ Talent team will review your profile and reach out at {applicantEmail}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} style={{ display: "grid", gap: "14px" }}>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full Name *"
                  style={modalInput}
                />
                <input
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="Email Address *"
                  style={modalInput}
                />
                <input
                  type="url"
                  required
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="LinkedIn / GitHub / Portfolio URL *"
                  style={modalInput}
                />
                <button
                  type="submit"
                  style={{
                    marginTop: "6px",
                    padding: "13px 24px",
                    borderRadius: "999px",
                    border: "none",
                    background: "#0284C7",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

const modalInput: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "12px",
  border: "1px solid rgba(15,23,42,0.18)",
  fontSize: "14.5px",
  fontFamily: "inherit",
};
