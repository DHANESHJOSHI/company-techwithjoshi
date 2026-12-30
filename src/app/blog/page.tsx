"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Cpu, User } from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  AGENCY_AND_FALLBACK_NEWS,
  TECHNICAL_ARTICLES,
  UnifiedBlogItem,
  getDynamicTechImage,
} from "@/data/blogCatalog";

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState<"all" | "articles" | "news">("all");
  const [blogs, setBlogs] = useState<UnifiedBlogItem[]>(TECHNICAL_ARTICLES);
  const [news, setNews] = useState<UnifiedBlogItem[]>(AGENCY_AND_FALLBACK_NEWS);
  const [syncing, setSyncing] = useState(true);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      fetch("/api/blogs")
        .then((r) => r.json())
        .catch(() => TECHNICAL_ARTICLES),
      fetch("/api/news")
        .then((r) => r.json())
        .catch(() => ({ allNews: AGENCY_AND_FALLBACK_NEWS })),
    ])
      .then(([blogData, newsData]) => {
        if (!isMounted) return;
        if (Array.isArray(blogData) && blogData.length > 0) {
          setBlogs(
            blogData.map((b, idx) => ({
              ...b,
              image: getDynamicTechImage(b, idx),
              badgeText: "ARTICLE",
              type: "article",
            }))
          );
        }
        if (Array.isArray(newsData?.allNews) && newsData.allNews.length > 0) {
          setNews(
            newsData.allNews.map((n: UnifiedBlogItem, idx: number) => ({
              ...n,
              image: getDynamicTechImage(n, idx + TECHNICAL_ARTICLES.length),
              badgeText: n.isLiveApi ? "OPEN SOURCE" : "AGENCY NEWS",
              type: "news",
            }))
          );
        }
      })
      .finally(() => {
        if (isMounted) setSyncing(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const items = useMemo(() => {
    if (activeTab === "articles") return blogs;
    if (activeTab === "news") return news;

    const combined: UnifiedBlogItem[] = [];
    const maxLen = Math.max(blogs.length, news.length);
    for (let i = 0; i < maxLen; i++) {
      if (blogs[i]) combined.push(blogs[i]);
      if (news[i]) combined.push(news[i]);
    }
    return combined;
  }, [activeTab, blogs, news]);

  return (
    <main>
      <PageHero
        eyebrow="TechWithJoshi Blogs"
        title="Open Source & Enterprise Engineering Insights"
        subtitle="Technical articles, architecture blueprints, and live open-source stories from TechWithJoshi Private Limited."
      />

      <section style={{ background: "var(--paper)", color: "var(--paper-ink)", padding: "76px 0 104px" }}>
        <div className="twj-container">
          {/* 3-Mode Publication Filter Pills aligned to --paper & --accent */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "48px" }}>
            <div
              style={{
                display: "inline-flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "6px",
                padding: "6px",
                borderRadius: "999px",
                background: "var(--paper-elev)",
                border: "1px solid var(--paper-line)",
                boxShadow: "0 10px 30px rgba(12, 18, 30, 0.06)",
              }}
            >
              {[
                { id: "all" as const, label: `All Publications (${blogs.length + news.length})` },
                { id: "articles" as const, label: `Technical Articles (${blogs.length})` },
                { id: "news" as const, label: `Open Source Tech (${news.length})`, isCpu: true },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      border: "none",
                      background: active ? "var(--paper-ink)" : "transparent",
                      color: active ? "#FFFFFF" : "var(--paper-muted)",
                      fontWeight: 700,
                      fontSize: "13px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    {tab.isCpu && <Cpu size={14} color={active ? "#33d6ff" : "#0284C7"} />}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {syncing && (
            <div style={{ textAlign: "center", fontSize: "12.5px", color: "var(--paper-muted)", marginBottom: "24px" }}>
              Syncing live IT news &amp; open-source articles...
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "26px" }}>
            {items.map((item, idx) => {
              const href = `/blog-details?id=${encodeURIComponent(item.id)}&slug=${encodeURIComponent(item.slug || "")}`;
              return (
                <article
                  key={`${item.id}-${idx}`}
                  className="news-card"
                  style={{
                    background: "var(--paper-elev)",
                    border: "1px solid var(--paper-line)",
                    borderRadius: "18px",
                    boxShadow: "0 12px 32px rgba(12, 18, 30, 0.05)",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                  }}
                >
                  <div>
                    <Link
                      href={href}
                      style={{
                        display: "block",
                        position: "relative",
                        height: "200px",
                        borderRadius: "12px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "12px",
                          left: "12px",
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: item.type === "article" ? "#0C121E" : "#0284C7",
                          color: "#FFFFFF",
                          fontSize: "10.5px",
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                        }}
                      >
                        {item.badgeText}
                      </span>
                    </Link>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        marginTop: "16px",
                        marginBottom: "10px",
                        fontSize: "12px",
                      }}
                    >
                      <span style={{ color: "var(--paper-muted)" }}>{item.date}</span>
                      <span
                        style={{
                          color: "#0284C7",
                          fontWeight: 700,
                          maxWidth: "160px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.category}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "19px",
                        fontWeight: 700,
                        lineHeight: 1.35,
                        margin: "0 0 10px",
                        color: "var(--paper-ink)",
                      }}
                    >
                      <Link href={href} style={{ color: "inherit", textDecoration: "none" }}>
                        {item.title}
                      </Link>
                    </h2>

                    <p style={{ fontSize: "14px", lineHeight: 1.62, color: "var(--paper-muted)", margin: 0 }}>
                      {item.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: "14px",
                      borderTop: "1px solid var(--paper-line)",
                    }}
                  >
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "12px", color: "var(--paper-muted)" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                        <User size={13} color="#0284C7" />
                        {item.author}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <Clock size={13} />
                        {item.readTime}
                      </span>
                    </div>

                    <Link
                      href={href}
                      className="twj-link"
                      style={{
                        color: "#0284C7",
                        fontWeight: 700,
                        fontSize: "13px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span>Read Article</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
