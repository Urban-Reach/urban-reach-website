import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { DRAFT_PAGES, PAGE_SEO } from "@/lib/seo";
import { cities } from "@/data/cities";
import { caseStudies } from "@/data/proof";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const priorities: Record<string, number> = {
    "/": 1.0,
    "/contact": 0.8,
    "/privacy-policy": 0.2,
  };

  const core = (Object.keys(PAGE_SEO) as (keyof typeof PAGE_SEO)[])
    .filter((key) => !DRAFT_PAGES.includes(key))
    .map((key) => ({ path: PAGE_SEO[key].path, priority: priorities[PAGE_SEO[key].path] ?? 0.5 }));

  const extra = [
    ...services.filter((s) => !s.draft).map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...cities.filter((c) => !c.draft).map((c) => ({ path: `/service-area/${c.slug}`, priority: 0.6 })),
    ...caseStudies.filter((c) => c.published).map((c) => ({ path: `/projects/${c.slug}`, priority: 0.7 })),
  ];

  return [...core, ...extra].map(({ path, priority }) => ({
    url: new URL(path, site.url).toString(),
    lastModified,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority,
  }));
}
