"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Briefcase, Cpu } from "lucide-react";
import { NEWS_ITEMS } from "@/data/siteData";
import {
  AGENCY_AND_FALLBACK_NEWS,
  TECHNICAL_ARTICLES,
  UnifiedBlogItem,
  getDynamicTechImage,
} from "@/data/blogCatalog";

export default function NewsSection() {
  const leadNews = NEWS_ITEMS[0];
  const [filter, setFilter] = useState<"all" | "articles" | "news">("all");
  const [articles, setArticles] = useState<UnifiedBlogItem[]>(TECHNICAL_ARTICLES);
  const [newsFeed, setNewsFeed] = useState<UnifiedBlogItem[]>(AGENCY_AND_FALLBACK_NEWS);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/blogs")
        .then((r) => r.json())
        .catch(() => TECHNICAL_ARTICLES),
      fetch("/api/news")
        .then((r) => r.json())
        .catch(() => ({ allNews: AGENCY_AND_FALLBACK_NEWS })),
    ]).then(([blogData, newsData]) => {
      if (!active) return;
      if (Array.isArray(blogData) && blogData.length > 0) {
        setArticles(
          blogData.map((b, idx) => ({
            ...b,
            image: getDynamicTechImage(b, idx),
            badgeText: "ARTICLE",
            type: "article",
          }))
        );
      }
      if (Array.isArray(newsData?.allNews) && newsData.allNews.length > 0) {
        setNewsFeed(
          newsData.allNews.map((n: UnifiedBlogItem, idx: number) => ({
            ...n,
            image: getDynamicTechImage(n, idx + TECHNICAL_ARTICLES.length),
            badgeText: n.isLiveApi ? "OPEN SOURCE" : "AGENCY NEWS",
            type: "news",
          }))
        );
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const displayedItems = useMemo(() => {
    if (filter === "articles") return articles.slice(0, 3);
    if (filter === "news") return newsFeed.slice(0, 3);

    const combined: UnifiedBlogItem[] = [];
    const maxLen = Math.max(articles.length, newsFeed.length);
    for (let i = 0; i < maxLen && combined.length < 3; i++) {
      if (articles[i]) combined.push(articles[i]);
      if (combined.length < 3 && newsFeed[i]) combined.push(newsFeed[i]);
    }
    return combined;
  }, [filter, articles, newsFeed]);

  return (
    <section id="news" className="news-section">
      <div className="twj-container">
        {/* Editorial Header */}
        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px",
            paddingBottom: "28px",
            borderBottom: "1px solid var(--paper-line)",
            marginBottom: "clamp(28px, 4vw, 48px)",
          }}
        >
          <div>
            <div
              className="twj-eyebrow"
              style={{ color: "#0284C7", marginBottom: "10px" }}
            >
              04 // Updates, Blogs &amp; Milestones
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "var(--paper-ink)",
                margin: 0,
              }}
            >
              Recent News{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "#0284C7" }}>
                &amp; Tech Blogs
              </span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="twj-link"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--paper-ink)",
            }}
          >
            <span>Explore All Publications</span>
            <ArrowRight size={15} color="#0284C7" />
          </Link>
        </div>

        {/* Asymmetric 12-Col Awwwards Editorial Spread */}
        <div className="news-editorial-grid" data-reveal>
          <article className="news-editorial-item" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <Link
              href={`/news/${leadNews.slug}`}
              style={{
                display: "block",
                overflow: "hidden",
                borderRadius: "var(--radius-s)",
                aspectRatio: "16 / 10",
                position: "relative",
              }}
            >
              <img
                src={leadNews.image}
                alt={leadNews.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </Link>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11.5px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#0284C7",
                }}
              >
                {leadNews.tag}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--paper-muted)",
                }}
              >
                {leadNews.date} · {leadNews.readTime}
              </span>
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-2)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "var(--paper-ink)",
                margin: 0,
                textWrap: "balance",
              }}
            >
              <Link href={`/news/${leadNews.slug}`}>{leadNews.title}</Link>
            </h3>

            <p
              style={{
                fontSize: "var(--step-0)",
                lineHeight: 1.65,
                color: "var(--paper-muted)",
                margin: 0,
                maxWidth: "56ch",
              }}
            >
              {leadNews.excerpt}
            </p>

            <div>
              <Link
                href={`/news/${leadNews.slug}`}
                className="twj-link"
                style={{ fontWeight: 700, fontSize: "14.5px", color: "var(--paper-ink)" }}
              >
                <span>Read Press Release</span>
                <ArrowUpRight size={16} color="#0284C7" />
              </Link>
            </div>
          </article>

          <div style={{ borderTop: "1px solid var(--paper-line)" }}>
            <article
              className="news-editorial-item"
              style={{
                padding: "26px 0",
                borderBottom: "1px solid var(--paper-line)",
                display: "grid",
                gridTemplateColumns: "116px minmax(0, 1fr)",
                gap: "20px",
                alignItems: "start",
              }}
            >
              <Link
                href="/news/web3-innovation"
                style={{
                  display: "block",
                  overflow: "hidden",
                  borderRadius: "var(--radius-s)",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src="/images/hero-studio.jpg"
                  alt="TechWithJoshi Industry Excellence"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Award size={14} color="#0284C7" />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#0284C7",
                    }}
                  >
                    Milestone · 2025–2026
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "20px",
                    fontWeight: 700,
                    lineHeight: 1.28,
                    letterSpacing: "-0.015em",
                    color: "var(--paper-ink)",
                    margin: 0,
                  }}
                >
                  <Link href="/news/web3-innovation">
                    Best AI Product &amp; Digital Engineering Solution
                  </Link>
                </h3>

                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--paper-muted)", margin: 0 }}>
                  Autonomous software systems, real-time telemetry, and measurable client ROI across enterprise deployments.
                </p>

                <div style={{ paddingTop: "4px" }}>
                  <Link
                    href="/news/web3-innovation"
                    className="twj-link"
                    style={{ fontWeight: 700, fontSize: "13.5px", color: "var(--paper-ink)" }}
                  >
                    <span>Read Milestone Story</span>
                    <ArrowRight size={14} color="#0284C7" />
                  </Link>
                </div>
              </div>
            </article>

            <article
              className="news-editorial-item"
              style={{
                padding: "26px 0",
                borderBottom: "1px solid var(--paper-line)",
                display: "grid",
                gridTemplateColumns: "116px minmax(0, 1fr)",
                gap: "20px",
                alignItems: "start",
              }}
            >
              <Link
                href="/career"
                style={{
                  display: "block",
                  overflow: "hidden",
                  borderRadius: "var(--radius-s)",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src="/images/team-spotlight.jpg"
                  alt="Careers at TechWithJoshi Private Limited"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Briefcase size={14} color="#0284C7" />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#0284C7",
                    }}
                  >
                    Careers · Open Roles
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "20px",
                    fontWeight: 700,
                    lineHeight: 1.28,
                    letterSpacing: "-0.015em",
                    color: "var(--paper-ink)",
                    margin: 0,
                  }}
                >
                  <Link href="/career">Join Our Growing Engineering &amp; Design Studio</Link>
                </h3>

                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--paper-muted)", margin: 0 }}>
                  Hiring full-stack engineers, AI researchers, product designers, and technical mentors across Dahod &amp; remote pods.
                </p>

                <div style={{ paddingTop: "4px" }}>
                  <Link
                    href="/career"
                    className="twj-link"
                    style={{ fontWeight: 700, fontSize: "13.5px", color: "var(--paper-ink)" }}
                  >
                    <span>Explore Open Positions</span>
                    <ArrowRight size={14} color="#0284C7" />
                  </Link>
                </div>
              </div>
            </article>

            <article
              className="news-editorial-item"
              style={{
                padding: "26px 0",
                borderBottom: "1px solid var(--paper-line)",
                display: "grid",
                gridTemplateColumns: "116px minmax(0, 1fr)",
                gap: "20px",
                alignItems: "start",
              }}
            >
              <Link
                href="/news/expansion"
                style={{
                  display: "block",
                  overflow: "hidden",
                  borderRadius: "var(--radius-s)",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src="/images/collab-office.png"
                  alt="TechWithJoshi Academy and Talent Expansion"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#0284C7",
                  }}
                >
                  Company Update · June 2026
                </span>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "20px",
                    fontWeight: 700,
                    lineHeight: 1.28,
                    letterSpacing: "-0.015em",
                    color: "var(--paper-ink)",
                    margin: 0,
                  }}
                >
                  <Link href="/news/expansion">
                    Expanding TechWithJoshi Academy &amp; Talent Ecosystem
                  </Link>
                </h3>

                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--paper-muted)", margin: 0 }}>
                  Scaling hands-on engineering cohorts and technical hiring pipelines across India.
                </p>

                <div style={{ paddingTop: "4px" }}>
                  <Link
                    href="/news/expansion"
                    className="twj-link"
                    style={{ fontWeight: 700, fontSize: "13.5px", color: "var(--paper-ink)" }}
                  >
                    <span>Read Announcement</span>
                    <ArrowRight size={14} color="#0284C7" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Light Paper Editorial Blog & Open-Source Feed (aligned to site theme) */}
        <div
          style={{
            marginTop: "56px",
            paddingTop: "44px",
            borderTop: "1px solid var(--paper-line)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div>
              <div
                className="twj-eyebrow"
                style={{ color: "#0284C7", marginBottom: "6px" }}
              >
                IT News &amp; Architecture Articles
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(22px, 2.6vw, 30px)",
                  fontWeight: 700,
                  color: "var(--paper-ink)",
                  margin: 0,
                }}
              >
                Live Tech Blogs &amp; Open Source Insights
              </h3>
            </div>

            <div
              style={{
                display: "inline-flex",
                flexWrap: "wrap",
                gap: "4px",
                padding: "4px",
                borderRadius: "999px",
                background: "var(--paper-elev)",
                border: "1px solid var(--paper-line)",
              }}
            >
              {[
                { id: "all" as const, label: "All Insights" },
                { id: "articles" as const, label: `Tech Articles (${articles.length})` },
                { id: "news" as const, label: `Open Source Tech (${newsFeed.length})`, isCpu: true },
              ].map((t) => {
                const active = filter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFilter(t.id)}
                    style={{
                      padding: "8px 15px",
                      borderRadius: "999px",
                      border: "none",
                      background: active ? "var(--paper-ink)" : "transparent",
                      color: active ? "#FFFFFF" : "var(--paper-muted)",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    {t.isCpu && <Cpu size={13} color={active ? "#33d6ff" : "#0284C7"} />}
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "24px",
            }}
          >
            {displayedItems.map((item, idx) => {
              const href = `/blog-details?id=${encodeURIComponent(item.id)}&slug=${encodeURIComponent(item.slug || "")}`;
              return (
                <article
                  key={`${item.id}-${idx}`}
                  className="news-card"
                  style={{
                    background: "var(--paper-elev)",
                    color: "var(--paper-ink)",
                    borderRadius: "16px",
                    border: "1px solid var(--paper-line)",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "16px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        marginBottom: "12px",
                      }}
                    >
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "rgba(2, 132, 199, 0.1)",
                          border: "1px solid rgba(2, 132, 199, 0.25)",
                          color: "#0284C7",
                          fontSize: "10.5px",
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                        }}
                      >
                        {item.badgeText}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--paper-muted)", fontWeight: 500 }}>
                        {item.date} · {item.category}
                      </span>
                    </div>

                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "18px",
                        fontWeight: 700,
                        lineHeight: 1.35,
                        margin: "0 0 8px",
                        color: "var(--paper-ink)",
                      }}
                    >
                      <Link href={href} style={{ color: "inherit", textDecoration: "none" }}>
                        {item.title}
                      </Link>
                    </h4>

                    <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--paper-muted)", margin: 0 }}>
                      {item.excerpt}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={href}
                      style={{
                        display: "block",
                        height: "170px",
                        borderRadius: "var(--radius-s)",
                        overflow: "hidden",
                        marginBottom: "14px",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </Link>

                    <Link
                      href={href}
                      className="twj-link"
                      style={{
                        color: "#0284C7",
                        fontSize: "13.5px",
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <span>Read Architecture Article</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
