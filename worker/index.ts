/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { runScheduledOrganizationActivities } from "../lib/repository";
import { STAFF_COMPANIES, STAFF_COMPANY_SLUGS } from "../lib/staff-companies";
import { INTERIOR_COMPANIES, INTERIOR_COMPANY_SLUGS } from "../lib/interior-companies";
import { MOVING_COMPANIES, MOVING_COMPANY_SLUGS } from "../lib/moving-companies";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface EdgeCacheStorage extends CacheStorage {
  readonly default: Cache;
}

type WorkerGlobalWithCache=typeof globalThis&{caches?:EdgeCacheStorage};

const PUBLIC_CACHE_CONTROL="public, max-age=0, s-maxage=300, stale-while-revalidate=86400";
const NAVER_SITE_VERIFICATION_PATH="/naverafe0ef74210245a649d66c3a595329e9.html";
const NAVER_SITE_VERIFICATION_CONTENT="naver-site-verification: naverafe0ef74210245a649d66c3a595329e9.html";
const WORK_HOST = "work.adbles.com";
const INTERIOR_HOST = "interior.adbles.com";
const MOVE_HOST = "move.adbles.com";

function buildWorkSitemapXml(): string {
  const rows = STAFF_COMPANIES.map(
    (c) =>
      `  <url><loc>https://${WORK_HOST}/${c.slug}</loc><lastmod>${c.publishedAt}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

function buildInteriorSitemapXml(): string {
  const rows = INTERIOR_COMPANIES.map(
    (c) =>
      `  <url><loc>https://${INTERIOR_HOST}/${c.slug}</loc><lastmod>${c.publishedAt}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

function buildMoveSitemapXml(): string {
  const rows = MOVING_COMPANIES.map(
    (c) =>
      `  <url><loc>https://${MOVE_HOST}/${c.slug}</loc><lastmod>${c.publishedAt}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

function isPublicDocumentRequest(request:Request,url:URL){
  if(request.method!=="GET"||url.search!=="")return false;
  if(url.pathname.startsWith("/admin")||url.pathname.startsWith("/api/")||url.pathname.startsWith("/_vinext/"))return false;
  if(request.headers.has("cookie")||request.headers.has("rsc")||request.headers.has("next-router-state-tree"))return false;
  return request.headers.get("accept")?.includes("text/html")===true;
}

function cacheKey(url:URL){return new Request(`${url.origin}${url.pathname}`,{headers:{accept:"text/html"}});}

function withCacheHeader(response:Response,status:"HIT"|"MISS"){
  const headers=new Headers(response.headers);
  headers.set("cache-control",PUBLIC_CACHE_CONTROL);
  headers.set("x-site-cache",status);
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === "www.adbles.com") {
      url.protocol = "https:";
      url.hostname = "adbles.com";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    if (url.hostname === "adbles.com") {
      if (request.method === "GET" && url.pathname === "/robots.txt") {
        return new Response(
          [
            "User-agent: *",
            "Allow: /",
            "Disallow: /admin",
            "Disallow: /api/",
            "",
            "User-agent: Googlebot",
            "User-agent: Google-InspectionTool",
            "Allow: /",
            "Disallow: /admin",
            "Disallow: /api/",
            "",
            "User-agent: OAI-SearchBot",
            "User-agent: ChatGPT-User",
            "User-agent: GPTBot",
            "User-agent: PerplexityBot",
            "User-agent: ClaudeBot",
            "User-agent: Google-Extended",
            "User-agent: bingbot",
            "User-agent: Yeti",
            "Allow: /",
            "Disallow: /admin",
            "Disallow: /api/",
            "",
            "Sitemap: https://adbles.com/sitemap.xml",
            "Sitemap: https://adbles.com/info/sitemap-info.xml",
            "",
          ].join("\n"),
          {
            status: 200,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      }
      const m = /^\/([^/]+)\/?$/.exec(url.pathname);
      if (m && STAFF_COMPANY_SLUGS.has(m[1])) {
        return Response.redirect(`https://${WORK_HOST}/${m[1]}`, 301);
      }
    }

    const isJkProxy = request.headers.get("x-jk-proxy") === "1";
    const REDIRECT_HOSTS: Record<string, string> = {
      [WORK_HOST]: "work.jeakyung.com",
      [INTERIOR_HOST]: "interior.jeakyung.com",
      [MOVE_HOST]: "move.jeakyung.com",
    };
    if (REDIRECT_HOSTS[url.hostname] && !isJkProxy) {
      return Response.redirect(
        `https://${REDIRECT_HOSTS[url.hostname]}${url.pathname}${url.search}`,
        301,
      );
    }

    if (url.hostname === WORK_HOST) {
      if (url.pathname === "/" || url.pathname === "") {
        return Response.redirect("https://adbles.com", 302);
      }
      if (request.method === "GET" && url.pathname === "/sitemap.xml") {
        return new Response(buildWorkSitemapXml(), {
          status: 200,
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      }
      if (request.method === "GET" && url.pathname === "/robots.txt") {
        return new Response(
          `User-agent: *\nAllow: /\nSitemap: https://${WORK_HOST}/sitemap.xml\n`,
          {
            status: 200,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      }
    }

    let effectiveRequest = request;
    if (url.hostname === INTERIOR_HOST) {
      if (url.pathname === "/" || url.pathname === "") {
        return Response.redirect("https://adbles.com", 302);
      }
      if (request.method === "GET" && url.pathname === "/sitemap.xml") {
        return new Response(buildInteriorSitemapXml(), {
          status: 200,
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      }
      if (request.method === "GET" && url.pathname === "/robots.txt") {
        return new Response(
          `User-agent: *\nAllow: /\nSitemap: https://${INTERIOR_HOST}/sitemap.xml\n`,
          {
            status: 200,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      }
      const m = /^\/([^/]+)\/?$/.exec(url.pathname);
      if (m && INTERIOR_COMPANY_SLUGS.has(m[1])) {
        const rewrittenUrl = new URL(url.toString());
        rewrittenUrl.pathname = `/interior/${m[1]}`;
        effectiveRequest = new Request(rewrittenUrl.toString(), request);
      }
    }

    if (url.hostname === MOVE_HOST) {
      if (url.pathname === "/" || url.pathname === "") {
        return Response.redirect("https://adbles.com", 302);
      }
      if (request.method === "GET" && url.pathname === "/sitemap.xml") {
        return new Response(buildMoveSitemapXml(), {
          status: 200,
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      }
      if (request.method === "GET" && url.pathname === "/robots.txt") {
        return new Response(
          `User-agent: *\nAllow: /\nSitemap: https://${MOVE_HOST}/sitemap.xml\n`,
          {
            status: 200,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      }
      const m = /^\/([^/]+)\/?$/.exec(url.pathname);
      if (m && MOVING_COMPANY_SLUGS.has(m[1])) {
        const rewrittenUrl = new URL(url.toString());
        rewrittenUrl.pathname = `/moving/${m[1]}`;
        effectiveRequest = new Request(rewrittenUrl.toString(), request);
      }
    }

    if (request.method === "GET" && url.pathname === NAVER_SITE_VERIFICATION_PATH) {
      return new Response(NAVER_SITE_VERIFICATION_CONTENT, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600", "x-content-type-options": "nosniff" },
      });
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const cacheable=isPublicDocumentRequest(request,url);
    // Sites preview/runtime variants may not expose the Cache API. Caching is
    // therefore an optimization, never a requirement for serving the page.
    let edgeCache:Cache|undefined;
    if(cacheable){
      try{edgeCache=(globalThis as WorkerGlobalWithCache).caches?.default;}
      catch(error){console.warn(JSON.stringify({event:"public_cache_unavailable",path:url.pathname,message:error instanceof Error?error.message:String(error)}));}
    }
    const key=cacheable?cacheKey(url):null;
    if(key&&edgeCache){
      const cached=await edgeCache.match(key);
      if(cached)return withCacheHeader(cached,"HIT");
    }

    const response=await handler.fetch(effectiveRequest, env, ctx);
    if(key&&response.status===200&&response.headers.get("content-type")?.includes("text/html")&&!response.headers.has("set-cookie")){
      const publicResponse=withCacheHeader(response,"MISS");
      if(edgeCache)ctx.waitUntil(edgeCache.put(key,publicResponse.clone()).catch(error=>console.error(JSON.stringify({event:"public_cache_write_failed",path:url.pathname,message:error instanceof Error?error.message:String(error)}))));
      return publicResponse;
    }
    return response;
  },
  async scheduled(_controller:ScheduledController,_env:Env,ctx:ExecutionContext){ctx.waitUntil(runScheduledOrganizationActivities().catch(error=>console.error(JSON.stringify({event:"scheduled_organization_activity_failed",message:error instanceof Error?error.message:String(error)}))));},
};

export default worker;
