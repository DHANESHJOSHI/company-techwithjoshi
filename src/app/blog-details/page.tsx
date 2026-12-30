"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Bot, Calendar, Clock, Cpu, Tag, User } from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  AGENCY_AND_FALLBACK_NEWS,
  TECHNICAL_ARTICLES,
  UnifiedBlogItem,
} from "@/data/blogCatalog";

function BlogDetailsContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";
  const slug = searchParams.get("slug") || "";

  const [post, setPost] = useState<UnifiedBlogItem | null>(TECHNICAL_ARTICLES[0]);
  const [recentBlogs, setRecentBlogs] = useState<UnifiedBlogItem[]>(
    TECHNICAL_ARTICLES.slice(1, 5)
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const query = id
      ? `?id=${encodeURIComponent(id)}`
      : slug
        ? `?slug=${encodeURIComponent(slug)}`
        : "";

    Promise.all([
      fetch("/api/blogs")
        .then((r) => r.json())
        .catch(() => TECHNICAL_ARTICLES),
      fetch(`/api/news${query}`)
        .then((r) => r.json())
        .catch(() => ({ allNews: AGENCY_AND_FALLBACK_NEWS })),
    ])
      .then(([blogData, newsData]) => {
        if (!active) return;

        const blogList: UnifiedBlogItem[] = Array.isArray(blogData)
          ? blogData
          : TECHNICAL_ARTICLES;
        const newsList: UnifiedBlogItem[] = Array.isArray(newsData?.allNews)
          ? newsData.allNews
          : AGENCY_AND_FALLBACK_NEWS;
        const combined = [...blogList, ...newsList];

        let selected: UnifiedBlogItem | null = newsData?.article || null;
        if (!selected && id) {
          selected = combined.find((b) => String(b.id) === id) || null;
        }
        if (!selected && slug) {
          selected = combined.find((b) => b.slug === slug) || null;
        }
        if (!selected) {
          selected = combined[0] || TECHNICAL_ARTICLES[0];
        }

        setPost(selected);
        setRecentBlogs(
          combined.filter((b) => String(b.id) !== String(selected?.id)).slice(0, 5)
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, slug]);

  return (
    <main>
      <PageHero
        eyebrow={post?.category || "TechWithJoshi Engineering"}
        title={post ? post.title : "Tech Article Details"}
        subtitle={
          post?.excerpt ||
          "Architecture blueprints, cloud patterns, and engineering notes from TechWithJoshi Private Limited."
        }
      />

      <section style={{ background: "var(--bg)", color: "var(--ink)", padding: "64px 0 96px" }}>
        <div className="twj-container">
          <div style={{ marginBottom: "28px" }}>
            <Link
              href="/blog"
              className="twj-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--accent)",
                fontWeight: 700,
                fontSize: "13.5px",
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to All Publications</span>
            </Link>
          </div>

          {loading ? (
            <div style={{ padding: "48px 0", textAlign: "center", color: "var(--ink-muted)" }}>
              Loading architecture article...
            </div>
          ) : post ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 2fr) minmax(280px, 1fr)",
                gap: "40px",
                alignItems: "start",
              }}
            >
              {/* Main Article Column */}
              <div>
                {post.videoUrl ? (
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16 / 9",
                      borderRadius: "18px",
                      overflow: "hidden",
                      marginBottom: "28px",
                      border: "1px solid var(--line-strong)",
                    }}
                  >
                    <iframe
                      src={
                        post.videoUrl.includes("watch?v=")
                          ? post.videoUrl.replace("watch?v=", "embed/")
                          : post.videoUrl
                      }
                      title={post.title}
                      style={{ width: "100%", height: "100%", border: 0 }}
                      allowFullScreen
                    />
                  </div>
                ) : post.image ? (
                  <div
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                      marginBottom: "28px",
                      border: "1px solid var(--line)",
                    }}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      style={{ width: "100%", maxHeight: "440px", objectFit: "cover", display: "block" }}
                    />
                  </div>
                ) : null}

                {/* Meta Row */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "16px",
                    padding: "14px 0",
                    marginBottom: "28px",
                    borderTop: "1px solid var(--line)",
                    borderBottom: "1px solid var(--line)",
                    color: "var(--ink-muted)",
                    fontSize: "13px",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--ink)", fontWeight: 700 }}>
                    <User size={14} color="#00c2ff" />
                    {post.author}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <Calendar size={14} color="#00c2ff" />
                    {post.date}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={14} color="#00c2ff" />
                    {post.readTime}
                  </span>
                  {post.source && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        background: "rgba(0, 194, 255, 0.1)",
                        border: "1px solid rgba(0, 194, 255, 0.28)",
                        color: "var(--accent)",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      <Cpu size={13} />
                      {post.source}
                    </span>
                  )}
                </div>

                {/* Article Rich HTML */}
                <div
                  className="blog-rich-body"
                  dangerouslySetInnerHTML={{
                    __html: post.content || `<p>${post.excerpt || post.title}</p>`,
                  }}
                />

                {/* Tags */}
                {Array.isArray(post.tags) && post.tags.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "8px",
                      padding: "16px",
                      marginTop: "32px",
                      borderRadius: "14px",
                      background: "var(--bg-elev)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 700, color: "var(--ink)" }}>
                      <Tag size={14} color="#00c2ff" /> Tags:
                    </span>
                    {post.tags.map((t, i) => (
                      <span
                        key={i}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "var(--bg-soft)",
                          border: "1px solid rgba(0, 194, 255, 0.26)",
                          color: "var(--focus)",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Sticky Sidebar */}
              <aside style={{ display: "flex", flexDirection: "column", gap: "24px", position: "sticky", top: "96px" }}>
                <div
                  style={{
                    padding: "22px",
                    borderRadius: "18px",
                    background: "var(--bg-elev)",
                    border: "1px solid var(--line)",
                  }}
                >
                  <h4 style={{ margin: "0 0 16px", fontSize: "16px", fontWeight: 700, color: "var(--ink)" }}>
                    Recent Tech Articles
                  </h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {recentBlogs.map((b) => (
                      <Link
                        key={b.id}
                        href={`/blog-details?id=${encodeURIComponent(b.id)}&slug=${encodeURIComponent(b.slug || "")}`}
                        style={{
                          display: "flex",
                          gap: "12px",
                          textDecoration: "none",
                          alignItems: "center",
                        }}
                      >
                        <img
                          src={b.image}
                          alt={b.title}
                          style={{
                            width: "64px",
                            height: "64px",
                            objectFit: "cover",
                            borderRadius: "10px",
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--accent)" }}>{b.category}</div>
                          <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.35 }}>
                            {b.title}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    padding: "24px",
                    borderRadius: "18px",
                    textAlign: "center",
                    background: "linear-gradient(180deg, var(--bg-soft) 0%, var(--bg-elev) 100%)",
                    border: "1px solid rgba(0, 194, 255, 0.28)",
                  }}
                >
                  <h4 style={{ margin: "0 0 8px", fontSize: "17px", fontWeight: 700, color: "var(--ink)" }}>
                    Need Technical Advice?
                  </h4>
                  <p style={{ margin: "0 0 18px", fontSize: "13.5px", color: "var(--ink-muted)", lineHeight: 1.6 }}>
                    Chat instantly with TechWithJoshi AI or schedule a 30-minute consultation with Dhanesh Joshi.
                  </p>
                  <div style={{ display: "grid", gap: "10px" }}>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("twj:open-ai-chat"))}
                      style={{
                        width: "100%",
                        padding: "11px 16px",
                        borderRadius: "999px",
                        border: "none",
                        background: "var(--accent)",
                        color: "var(--accent-ink)",
                        fontWeight: 800,
                        fontSize: "13.5px",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}
                    >
                      <Bot size={16} />
                      <span>Ask TechWithJoshi AI</span>
                    </button>
                    <Link
                      href="/contact"
                      style={{
                        width: "100%",
                        padding: "10px 16px",
                        borderRadius: "999px",
                        border: "1px solid var(--line-strong)",
                        color: "var(--ink)",
                        fontWeight: 600,
                        fontSize: "13px",
                      }}
                    >
                      Book Discovery Call
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default function BlogDetailsPage() {
  return (
    <Suspense fallback={<div style={{ padding: "120px 24px", textAlign: "center", color: "var(--ink-muted)" }}>Loading article...</div>}>
      <BlogDetailsContent />
    </Suspense>
  );
}
