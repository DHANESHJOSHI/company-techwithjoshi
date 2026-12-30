import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Coffee, HeartHandshake, Rocket, Sparkles, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";
import { SITE_META } from "@/data/siteData";

const PERKS = [
  {
    icon: Rocket,
    title: "High-Ownership Engineering",
    desc: "Work directly on AI systems, cloud platforms, and category-defining digital products from day one.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning Culture",
    desc: "Sponsored certifications, internal architecture guilds, and direct mentorship across TWJ Labs and Academy.",
  },
  {
    icon: HeartHandshake,
    title: "Flexible & People-First",
    desc: "Hybrid flexibility, transparent growth paths, wellness support, and respectful engineering sprints.",
  },
  {
    icon: Coffee,
    title: "Hackathons & Buildathons",
    desc: "Quarterly innovation sprints where engineers, designers, and strategists turn wild ideas into live demos.",
  },
  {
    icon: Trophy,
    title: "Merit & Recognition",
    desc: "Performance spotlights, spotlight awards, and fast-track leadership opportunities for builders who ship.",
  },
  {
    icon: Sparkles,
    title: "Where Imagination Meets Imagination",
    desc: "A collaborative studio atmosphere where creative ideas and technical rigor push each other forward.",
  },
];

export default function LifeAtTwjPage() {
  return (
    <main>
      <PageHero
        eyebrow="Life at TechWithJoshi"
        title="Where Builders, Thinkers & Creators Thrive"
        subtitle={`Inside ${SITE_META.companyName} — a culture built on curiosity, ownership, and the shared spirit of ${SITE_META.tagline}.`}
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "84px 0" }}>
        <div className="twj-container">
          {/* Culture Photo Gallery */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
              marginBottom: "48px",
            }}
          >
            {[
              { src: "/images/team-spotlight.jpg", alt: "TechWithJoshi collaborative studio" },
              { src: "/images/hero-studio.jpg", alt: "TechWithJoshi evening architecture review" },
              { src: "/images/collab-office.png", alt: "TechWithJoshi engineering workspace" },
            ].map((img) => (
              <div
                key={img.src}
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  height: "240px",
                  boxShadow: "0 16px 36px rgba(15,23,42,0.08)",
                }}
              >
                <img src={img.src} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "24px",
              marginBottom: "56px",
            }}
          >
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="news-card"
                  style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(2, 132, 199, 0.1)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={22} color="#0284C7" />
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, margin: 0 }}>
                    {perk.title}
                  </h2>
                  <p style={{ fontSize: "14.5px", lineHeight: 1.68, color: "#475569", margin: 0 }}>
                    {perk.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            style={{
              background: "#0F172A",
              color: "#FFFFFF",
              borderRadius: "24px",
              padding: "44px 36px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 800, margin: "0 0 8px" }}>
                Ready to shape what&apos;s next?
              </h3>
              <p style={{ color: "rgba(226,232,240,0.75)", margin: 0, fontSize: "15.5px" }}>
                Explore open engineering, design, AI, and talent roles at TechWithJoshi Private Limited.
              </p>
            </div>
            <Link href="/career" className="primary-button">
              <span>View Open Positions</span>
              <span className="btn-circle-arrow">
                <ArrowRight size={15} color="#05080F" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
