import type { MetadataRoute } from "next";

const base = "https://cash-poten.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/missions", priority: 0.8 },
    { path: "/store", priority: 0.8 },
    { path: "/me", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
  ];
  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: route.priority,
  }));
}
