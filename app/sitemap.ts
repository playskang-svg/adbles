import type { MetadataRoute } from "next";
import { getPublishedPosts } from "../lib/repository";
import { SITE_URL } from "../lib/site";
import { siteCategories, siteNodes, sitePath } from "../lib/site-map";
import { getThumbnailSeo } from "../lib/article-enrichment";
import { isNoindexPost } from "../lib/indexing";
import { webServices } from "../lib/web-services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const staticPages = [
    "",
    "/blog",
    "/topics",
    "/solutions",
    "/solutions/ads",
    "/solutions/homepage",
    "/solutions/automation",
    "/solutions/notion-erp",
    "/challenge",
    "/official-info",
    "/ai-build",
    "/hanjuso-office",
    "/deahanin",
    "/deahanin/company",
    "/deahanin/business",
    "/deahanin/business/outsourcing",
    "/deahanin/business/environment",
    "/deahanin/business/employment",
    "/deahanin/business/field-care",
    "/deahanin/cases",
    "/deahanin/safety",
    "/deahanin/recruit",
    "/deahanin/contact",
    "/deahanin/location",
    "/deahanin/notice",
    "/ai-build/recipe-website",
    "/ai-build/recipe-landing",
    "/ai-build/recipe-detail",
    "/ai-build/recipe-groupware",
    "/ai-build/tools",
    "/ai-build/prompts",
    "/ai-build/pricing",
    "/ai-build/deploy",
    "/ai-build/help",
    "/ai-build/aside-browser",
    "/tools",
    "/tools/website-cost",
    "/tools/quote-checklist",
    "/tools/website-planning",
    "/tools/ad-budget",
    "/tools/sales",
    "/tools/ads-check",
    "/tools/subscription",
    "/tools/quote",
    "/health",
    "/about",
    "/cases",
    "/pricing",
    "/plans",
    "/contact",
    "/privacy",
  ];
  return [
    ...staticPages.map((path, index) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(path.startsWith("/deahanin") ? "2026-12-23" : "2026-12-17"),
      changeFrequency: (index === 0 || path === "/deahanin" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority:
        index === 0
          ? 1
          : ["/solutions", "/ai-build", "/hanjuso-office", "/deahanin", "/tools", "/pricing"].includes(path)
            ? 0.9
            : path.startsWith("/deahanin/") || path.includes("/tools/")
              ? 0.8
              : 0.6,
    })),
    ...webServices.map((w) => ({
      url: `${SITE_URL}/solutions/homepage/${w.slug}`,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...siteCategories.map((c) => ({
      url: `${SITE_URL}/site/${c.slug}`,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...siteNodes.map((n) => ({
      url: `${SITE_URL}${sitePath(n)}`,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [`${SITE_URL}${n.image}`],
    })),
    ...posts
      .filter((p) => !isNoindexPost(p.slug))
      .map((p) => {
        const image = getThumbnailSeo(p);
        return {
          url: `${SITE_URL}/posts/${p.slug}`,
          lastModified: new Date(p.publishedAt),
          changeFrequency: "monthly" as const,
          priority: 0.8,
          images: [`${SITE_URL}${image.src}`],
        };
      }),
  ];
}
