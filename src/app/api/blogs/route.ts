import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { TECHNICAL_ARTICLES, getDynamicTechImage } from "@/data/blogCatalog";

export async function GET() {
  try {
    const db = await getDatabase();
    if (db) {
      const dbBlogs = await db.collection("blogs").find({}).sort({ date: -1 }).toArray();
      if (Array.isArray(dbBlogs) && dbBlogs.length > 0) {
        const normalized = dbBlogs.map((b, idx) => ({
          id: b._id ? b._id.toString() : String(b.id || `db-${idx}`),
          title: String(b.title || "Untitled Article"),
          slug: String(
            b.slug ||
              String(b.title || "article")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "")
          ),
          category: String(b.category || "Engineering"),
          date: String(b.date || "Recent"),
          readTime: String(b.readTime || "5 min read"),
          author: String(b.author || "TechWithJoshi Engineering"),
          image: getDynamicTechImage(
            { image: b.image as string | undefined, img: b.img as string | undefined, title: String(b.title || "") },
            idx
          ),
          excerpt: String(
            b.excerpt || "Engineering insights and software architecture deep-dive by TechWithJoshi Private Limited."
          ),
          content: String(b.content || b.details || `<p>${b.excerpt || b.title || ""}</p>`),
          source: String(b.source || "TechWithJoshi Engineering"),
          tags: Array.isArray(b.tags) ? b.tags : ["Engineering", "TechWithJoshi"],
          badgeText: "ARTICLE" as const,
          type: "article" as const,
          videoUrl: typeof b.videoUrl === "string" ? b.videoUrl : undefined,
        }));
        return NextResponse.json(normalized);
      }
    }
  } catch (err) {
    console.warn("GET /api/blogs DB lookup fell back to catalog:", err);
  }

  return NextResponse.json(TECHNICAL_ARTICLES);
}
