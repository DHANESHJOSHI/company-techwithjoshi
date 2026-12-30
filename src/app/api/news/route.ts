import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import {
  AGENCY_AND_FALLBACK_NEWS,
  TECHNICAL_ARTICLES,
  UnifiedBlogItem,
  getDynamicTechImage,
} from "@/data/blogCatalog";

function sanitizeDevtoHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  const slug = searchParams.get("slug") || "";

  let db = null;
  try {
    db = await getDatabase();
  } catch {
    db = null;
  }

  // Single-article resolution when ?id= or ?slug= is provided
  if (id || slug) {
    if (id.startsWith("devto-")) {
      const rawId = id.replace("devto-", "");
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 3500);
        const devRes = await fetch(`https://dev.to/api/articles/${encodeURIComponent(rawId)}`, {
          signal: controller.signal,
          headers: { "User-Agent": "TechWithJoshi-Platform/1.0" },
        });
        clearTimeout(timer);

        if (devRes.ok) {
          const item = await devRes.json();
          const article: UnifiedBlogItem = {
            id: `devto-${item.id}`,
            title: item.title,
            slug: item.slug,
            category:
              Array.isArray(item.tag_list) && item.tag_list[0]
                ? String(item.tag_list[0]).toUpperCase()
                : "OPEN SOURCE",
            date: item.readable_publish_date || "Recent",
            readTime: `${item.reading_time_minutes || 5} min read`,
            author: item.user?.name || "Open Source Contributor",
            image: item.cover_image || item.social_image || getDynamicTechImage({ title: item.title }, Number(item.id) || 0),
            excerpt: item.description || "Open-source software architecture deep-dive.",
            content: sanitizeDevtoHtml(item.body_html || `<p>${item.description || item.title}</p>`),
            source: `Open Source Community (${item.user?.name || "Dev.to"})`,
            tags: Array.isArray(item.tag_list) ? item.tag_list : ["OpenSource", "Engineering"],
            badgeText: "OPEN SOURCE",
            type: "news",
            isLiveApi: true,
          };
          return NextResponse.json({ success: true, article, allNews: AGENCY_AND_FALLBACK_NEWS });
        }
      } catch {
        // Fall through to local catalog / DB
      }
    }

    const catalogMatch = [...TECHNICAL_ARTICLES, ...AGENCY_AND_FALLBACK_NEWS].find(
      (n) => (id && String(n.id) === id) || (slug && n.slug === slug)
    );
    if (catalogMatch) {
      return NextResponse.json({ success: true, article: catalogMatch, allNews: AGENCY_AND_FALLBACK_NEWS });
    }

    if (db) {
      try {
        let doc = null;
        if (id && ObjectId.isValid(id)) {
          doc = await db.collection("news").findOne({ _id: new ObjectId(id) });
          if (!doc) doc = await db.collection("blogs").findOne({ _id: new ObjectId(id) });
        } else if (slug) {
          doc = await db.collection("news").findOne({ slug });
          if (!doc) doc = await db.collection("blogs").findOne({ slug });
        }
        if (doc) {
          const article: UnifiedBlogItem = {
            id: doc._id ? doc._id.toString() : String(doc.id || id),
            title: String(doc.title || "TechWithJoshi Article"),
            slug: String(doc.slug || slug),
            category: String(doc.category || "IT News"),
            date: String(doc.date || "Recent"),
            readTime: String(doc.readTime || "5 min read"),
            author: String(doc.author || "TechWithJoshi Newsroom"),
            image: getDynamicTechImage({ image: doc.image as string | undefined, title: String(doc.title || "") }, 0),
            excerpt: String(doc.excerpt || ""),
            content: sanitizeDevtoHtml(String(doc.content || `<p>${doc.excerpt || doc.title}</p>`)),
            source: String(doc.source || "TechWithJoshi Newsroom"),
            tags: Array.isArray(doc.tags) ? doc.tags : ["TechWithJoshi"],
            badgeText: "AGENCY NEWS",
            type: "news",
            isLiveApi: false,
            videoUrl: typeof doc.videoUrl === "string" ? doc.videoUrl : undefined,
          };
          return NextResponse.json({ success: true, article, allNews: AGENCY_AND_FALLBACK_NEWS });
        }
      } catch {
        // Ignore DB error cleanly
      }
    }
  }

  // Feed mode: custom MongoDB news + live Dev.to open-source feed + curated fallback
  let customNews: UnifiedBlogItem[] = [];
  if (db) {
    try {
      const docs = await db.collection("news").find({}).sort({ order: 1, createdAt: -1 }).limit(10).toArray();
      customNews = docs.map((n, idx) => ({
        id: n._id ? n._id.toString() : String(n.id || `mongo-news-${idx}`),
        title: String(n.title || "TechWithJoshi Update"),
        slug: String(
          n.slug ||
            String(n.title || "update")
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
        ),
        category: String(n.category || "AGENCY NEWS"),
        date: String(n.date || "Recent"),
        readTime: String(n.readTime || "5 min read"),
        author: String(n.author || "TechWithJoshi Newsroom"),
        image: getDynamicTechImage({ image: n.image as string | undefined, title: String(n.title || "") }, idx),
        excerpt: String(n.excerpt || ""),
        content: String(n.content || `<p>${n.excerpt || n.title}</p>`),
        source: String(n.source || "TechWithJoshi Newsroom"),
        tags: Array.isArray(n.tags) ? n.tags : ["Agency News"],
        badgeText: "AGENCY NEWS",
        type: "news",
        isLiveApi: false,
      }));
    } catch {
      customNews = [];
    }
  }

  let liveNews: UnifiedBlogItem[] = [];
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const apiRes = await fetch("https://dev.to/api/articles?tag=opensource&per_page=10", {
      signal: controller.signal,
      headers: { "User-Agent": "TechWithJoshi-Platform/1.0" },
      next: { revalidate: 1800 },
    });
    clearTimeout(timer);

    if (apiRes.ok) {
      const apiData = await apiRes.json();
      if (Array.isArray(apiData)) {
        liveNews = apiData
          .filter((item) => item?.title && !/[\u0600-\u06FF]/.test(String(item.title)))
          .map((item, idx) => ({
            id: `devto-${item.id}`,
            title: String(item.title),
            slug: String(item.slug || `devto-${item.id}`),
            category:
              Array.isArray(item.tag_list) && item.tag_list[0]
                ? String(item.tag_list[0]).toUpperCase()
                : "OPEN SOURCE",
            date: String(item.readable_publish_date || "Recent"),
            readTime: `${item.reading_time_minutes || 5} min read`,
            author: String(item.user?.name || "Open Source Maintainer"),
            image: String(
              item.cover_image ||
                item.social_image ||
                getDynamicTechImage({ title: String(item.title), id: String(item.id) }, idx)
            ),
            excerpt: String(item.description || "Latest open-source software engineering and cloud trends."),
            content: `<p>${item.description || item.title}</p>`,
            source: `Open Source Community (${item.user?.name || "Tech Author"})`,
            tags: Array.isArray(item.tag_list) ? item.tag_list : ["OpenSource"],
            badgeText: "OPEN SOURCE" as const,
            type: "news" as const,
            isLiveApi: true,
          }));
      }
    }
  } catch {
    // Fallback below
  }

  const resolvedCustom = customNews.length > 0 ? customNews : [AGENCY_AND_FALLBACK_NEWS[0]];
  const resolvedLive = liveNews.length > 0 ? liveNews : AGENCY_AND_FALLBACK_NEWS.slice(1);
  const allNews = [...resolvedCustom, ...resolvedLive];

  return NextResponse.json({
    success: true,
    customNews: resolvedCustom,
    liveNews: resolvedLive,
    allNews,
  });
}
