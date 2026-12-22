import type { MetadataRoute } from "next";
import { getPublishedPosts } from "../lib/repository";
import { SITE_URL } from "../lib/site";
import { siteCategories, siteNodes, sitePath } from "../lib/site-structure";
import { getThumbnailSeo } from "../lib/article-thumbnail";
import { isNoindexPost } from "../lib/indexing";
import { webServices } from "../lib/web-services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const staticPages = [
    "/",
    "/about",
    "/ai-build",
    "/hanjuso-office",
    "/diagnosis",
    "/examples",
    "/plans",
    "/solutions",
    "/cases",
    "/pricing",
    "/privacy",
    "/contact",
  ];
  const servicePages = webServices.map((service) => `/services/${service.slug}`);
  const categoryPages = siteCategories.map((category) => sitePath(category));
  const nodePages = siteNodes.map((node) => sitePath(node));

  const staticRoutes: MetadataRoute.Sitemap = [
    ...staticPages,
    ...servicePages,
    ...categoryPages,
    ...nodePages,
  ].map((path) => ({
    url: SITE_URL + (path === "/" ? "" : path),
    lastModified: path === "/" ? new Date() : new Date("2026-12-22"),
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority:
      path === "/"
        ? 1
        : ["/ai-build", "/hanjuso-office", "/diagnosis", "/pricing"].includes(path)
          ? 0.9
          : path.startsWith("/services/")
            ? 0.85
            : 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => !isNoindexPost(post))
    .map((post) => {
      const thumbnail = getThumbnailSeo(post);
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.7,
        images: thumbnail.src ? [SITE_URL + thumbnail.src] : undefined,
      };
    });

  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const route of [...staticRoutes, ...articleRoutes]) {
    if (!deduped.has(route.url)) deduped.set(route.url, route);
  }
  return Array.from(deduped.values());
}
