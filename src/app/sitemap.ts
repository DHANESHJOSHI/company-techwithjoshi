import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://techwithjoshi.in";
  const routes = [
    "",
    "/life-at-twj",
    "/career",
    "/events",
    "/blog",
    "/blog-details",
    "/contact",
    "/news/ai-platform",
    "/news/web3-innovation",
    "/news/expansion",
    "/privacy-policy",
    "/terms-and-conditions",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
