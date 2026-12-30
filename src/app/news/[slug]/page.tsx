import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import { NEWS_ITEMS } from "@/data/siteData";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ITEMS.find((n) => n.slug === slug);
  if (!article) {
    notFound();
  }

  return (
    <main>
      <PageHero
        eyebrow={`${article.tag} · ${article.date}`}
        title={article.title}
        subtitle={article.excerpt}
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "72px 0 96px" }}>
        <div className="twj-container" style={{ maxWidth: "820px" }}>
          <Link
            href="/#news"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              fontWeight: 700,
              color: "#0284C7",
              marginBottom: "28px",
            }}
          >
            <ArrowLeft size={16} /> Back to Recent News
          </Link>

          <article className="news-card" style={{ overflow: "hidden" }}>
            <div style={{ height: "280px", overflow: "hidden" }}>
              <img
                src={article.image}
                alt={article.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ padding: "40px" }}>
            <div style={{ display: "grid", gap: "18px", fontSize: "16.5px", lineHeight: 1.8, color: "#334155", marginBottom: "30px" }}>
              {article.content.map((para, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {para}
                </p>
              ))}
            </div>

            <div
              style={{
                padding: "24px",
                borderRadius: "16px",
                background: "#F1F5F9",
                marginBottom: "28px",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 800, letterSpacing: "0.14em", color: "#0284C7", textTransform: "uppercase", marginBottom: "12px" }}>
                Key Highlights
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                {article.highlights.map((h) => (
                  <div key={h} style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 600, fontSize: "14.5px", color: "#0F172A" }}>
                    <CheckCircle2 size={17} color="#0284C7" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/contact" className="primary-button" style={{ background: "#0F172A" }}>
              <span>Partner with TechWithJoshi</span>
              <span className="btn-circle-arrow">
                <ArrowRight size={15} color="#05080F" />
              </span>
            </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
