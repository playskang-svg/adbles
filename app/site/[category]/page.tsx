import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHeader, SiteFooter } from "../../components/SiteChrome";
import { Reveal } from "../../components/Reveal";
import { siteCategories, siteCategory, sitesIn, sitePath } from "../../../lib/site-map";
import { SITE_URL } from "../../../lib/site";
import { SiteCard } from "../SiteCard";

export const dynamicParams = false;
export function generateStaticParams() { return siteCategories.map((c) => ({ category: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params; const c = siteCategory(category); if (!c) return {};
  return { title: `${c.label} 사이트 모음`, description: `${c.description}. 애드블스가 운영하는 ${c.label} 분야 사이트 ${sitesIn(c.slug).length}곳을 소개합니다.`, alternates: { canonical: `/site/${c.slug}` } };
}

export default async function SiteCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params; const c = siteCategory(category); if (!c) notFound();
  const list = sitesIn(c.slug);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", name: `${c.label} 사이트 모음`, url: `${SITE_URL}/site/${c.slug}`, mainEntity: { "@type": "ItemList", itemListElement: list.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE_URL}${sitePath(s)}` })) } },
    { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "사이트 모음", item: `${SITE_URL}/site` }, { "@type": "ListItem", position: 3, name: c.label, item: `${SITE_URL}/site/${c.slug}` } ] } ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <InnerHeader eyebrow="SITES" title={`${c.label} 사이트`} description={c.description} />
    <main className="content-shell sx-shell">
      <nav className="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span>›</span><a href="/site">사이트 모음</a><span>›</span><span aria-current="page">{c.label}</span></nav>
      <nav className="blog-topic-chips sx-chips" aria-label="사이트 분야">
        {siteCategories.map((o) => <a key={o.slug} href={`/site/${o.slug}`} aria-current={o.slug === c.slug ? "page" : undefined}>{o.label}</a>)}
      </nav>
      <div className="sx-grid">{list.map((s) => <SiteCard key={s.id} site={s} />)}</div>
    </main>
    <Reveal selector=".sx-card" />
    <SiteFooter />
  </>;
}
