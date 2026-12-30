import type { MetadataRoute } from "next";
import { blogPosts, closings, neighborhoods, posts } from "@/content/site";

const BASE = "https://www.staceyleahyhomes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly",
    priority,
  });

  return [
    page("", 1),
    ...["/home-search", "/buy", "/sell", "/book"].map((p) => page(p, 0.9)),
    ...["/neighborhoods", "/behind-the-deal", "/stacey-asks", "/blog", "/about", "/contact"].map((p) => page(p, 0.8)),
    ...neighborhoods.map((n) => page(`/neighborhoods/${n.slug}`, 0.7)),
    ...closings.map((c) => page(`/behind-the-deal/${c.slug}`, 0.6)),
    ...posts.map((p) => page(`/stacey-asks/${p.slug}`, 0.6)),
    ...blogPosts.map((p) => page(`/blog/${p.slug}`, 0.6)),
    page("/terms", 0.2),
  ];
}
