import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import VirtualCoffeeSection from "@/components/VirtualCoffeeSection";
import { SITE_META } from "@/data/siteData";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const preselected = typeof sp.service === "string" ? sp.service : "";

  return (
    <main>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Turn Your Vision into Reality"
        subtitle={`Connect with ${SITE_META.companyName} at our Dahod, Gujarat office or online — ${SITE_META.tagline}.`}
      />

      {/* Offices & Direct Info Strip */}
      <section style={{ background: "#121316", padding: "64px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="twj-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {SITE_META.offices.map((office) => (
              <div
                key={office.role}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: "18px",
                  padding: "24px",
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.16em", color: "#00C2FF", textTransform: "uppercase", marginBottom: "8px" }}>
                  {office.role}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, color: "#FFFFFF", marginBottom: "8px" }}>
                  <MapPin size={16} color="#00C2FF" />
                  <span>{office.city}</span>
                </div>
                <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "rgba(226,232,240,0.7)", margin: 0 }}>
                  {office.address}
                </p>
              </div>
            ))}

            <div
              style={{
                background: "linear-gradient(145deg, rgba(0,194,255,0.12), rgba(0,242,254,0.04))",
                border: "1px solid rgba(0,194,255,0.3)",
                borderRadius: "18px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "14px",
              }}
            >
              <a
                href={`mailto:${SITE_META.email}`}
                style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", fontWeight: 700, color: "#FFFFFF" }}
              >
                <Mail size={17} color="#00F2FE" />
                <span>{SITE_META.email}</span>
              </a>
              <a
                href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
                style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", fontWeight: 700, color: "#FFFFFF" }}
              >
                <Phone size={17} color="#00F2FE" />
                <span>{SITE_META.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <VirtualCoffeeSection preselectedService={preselected} />
    </main>
  );
}
