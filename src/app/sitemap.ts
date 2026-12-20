import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { locations } from "@/content/locations";
import { posts } from "@/content/posts";
import { services } from "@/content/services";
import { CONTENT_UPDATED, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

type Entry = MetadataRoute.Sitemap[number];

const entry = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly", lastModified = CONTENT_UPDATED): Entry => ({
  url: absoluteUrl(path),
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", 1, "monthly", "2026-12-04"),
    entry("/services", 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9, "monthly", s.updated ?? CONTENT_UPDATED)),
    entry("/work", 0.8),
    ...caseStudies.map((c) => entry(`/work/${c.slug}`, 0.7, "monthly", c.updated ?? CONTENT_UPDATED)),
    entry("/hire", 0.8),
    ...locations.map((l) => entry(`/hire/${l.slug}`, 0.8, "monthly", l.updated ?? CONTENT_UPDATED)),
    entry("/pricing", 0.8),
    entry("/blog", 0.7, "weekly"),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.6, "yearly", p.updated)),
    entry("/about", 0.6),
    entry("/contact", 0.7),
    entry("/privacy-policy", 0.3, "yearly", "2026-12-20"),
    entry("/terms", 0.3, "yearly", "2026-12-20"),
    entry("/editorial-policy", 0.3, "yearly", "2026-12-20"),
  ];
}
