"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, MapPin, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { SITE_META, VERTICALS_DATA } from "@/data/siteData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        id="main-site-header"
        className={`main-site-header ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="twj-container">
          <div className="header-row">
            <Link href="/" aria-label={SITE_META.companyName} className="header-logo">
              <BrandLogo />
            </Link>

            <nav className="header-center-nav" aria-label="Primary">
              {[
                { href: "/#our-businesses", label: "Businesses" },
                { href: "/#3d-studio", label: "3D Lab" },
                { href: "/#our-creations", label: "Creations" },
                { href: "/blog", label: "Blog" },
                { href: "/life-at-twj", label: "Culture" },
                { href: "/career", label: "Careers" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="twj-link"
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    color: pathname === item.href ? "var(--accent)" : "rgba(242, 245, 250, 0.8)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="header-actions">
              <Link href="/contact" className="primary-button">
                <span>Get Started</span>
                <span className="btn-circle-arrow" aria-hidden="true">
                  <ArrowRight size={15} color="#05080F" strokeWidth={2.6} />
                </span>
              </Link>

              <button
                type="button"
                className="menu-circle-btn"
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Drawer */}
      <div
        className={`fs-menu-overlay ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1360px",
            margin: "0 auto",
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <BrandLogo />
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="primary-button"
            >
              <span>Book Virtual Coffee</span>
              <span className="btn-circle-arrow">
                <ArrowRight size={15} color="#05080F" strokeWidth={2.6} />
              </span>
            </Link>
            <button
              type="button"
              className="menu-circle-btn"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: "1360px",
            margin: "0 auto",
            padding: "44px 28px 64px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "48px",
            flex: 1,
          }}
        >
          {/* Left column: Company & Direct Contacts */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "32px" }}>
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#00C2FF",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                {SITE_META.companyName}
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  margin: "0 0 18px",
                  color: "#FFFFFF",
                }}
              >
                {SITE_META.tagline}.
              </h2>
              <p
                style={{
                  fontSize: "15.5px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.68)",
                  maxWidth: "420px",
                  margin: 0,
                }}
              >
                Four integrated technology verticals empowering enterprises, startups, and learners across software engineering, brand transformation, skill education, and talent acquisition.
              </p>
            </div>

            <div style={{ display: "grid", gap: "18px" }}>
              <div>
                <div style={{ fontSize: "11px", letterSpacing: "0.18em", color: "#90909A", textTransform: "uppercase", marginBottom: "6px" }}>
                  Appointment &amp; Inquiries
                </div>
                <a
                  href={`mailto:${SITE_META.email}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 600, color: "#FFFFFF" }}
                >
                  <Mail size={16} color="#00C2FF" />
                  <span>{SITE_META.email}</span>
                </a>
              </div>

              <div>
                <div style={{ fontSize: "11px", letterSpacing: "0.18em", color: "#90909A", textTransform: "uppercase", marginBottom: "6px" }}>
                  Headquarters
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px", color: "rgba(255,255,255,0.82)" }}>
                  <MapPin size={16} color="#00C2FF" />
                  <span>{SITE_META.offices[0].city}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle column: Our Verticals */}
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.2em",
                color: "#00C2FF",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Our Verticals
            </div>
            <div style={{ display: "grid", gap: "18px" }}>
              {VERTICALS_DATA.map((v) => (
                <Link
                  key={v.id}
                  href={`/#our-businesses`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "16px 18px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "17px", fontWeight: 700, color: "#FFFFFF" }}>
                      {v.brandName}
                    </span>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#00C2FF", letterSpacing: "0.1em" }}>
                      {v.num}
                    </span>
                  </div>
                  <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.62)", lineHeight: 1.5 }}>
                    {v.services.slice(0, 4).join(" · ")}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right column: Pages */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px" }}>
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#00C2FF",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                Explore
              </div>
              <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { href: "/", label: "HOME" },
                  { href: "/#3d-studio", label: "3D STUDIO" },
                  { href: "/life-at-twj", label: "LIFE AT TWJ" },
                  { href: "/career", label: "CAREER" },
                  { href: "/events", label: "EVENTS" },
                  { href: "/blog", label: "BLOG" },
                  { href: "/contact", label: "CONTACT US" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.35rem, 2.2vw, 1.9rem)",
                      fontWeight: 700,
                      color: pathname === item.href ? "#00C2FF" : "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={18} color="#00C2FF" />
                  </Link>
                ))}
              </nav>
            </div>

            <div style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.5)" }}>
              © {new Date().getFullYear()} {SITE_META.companyName}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
