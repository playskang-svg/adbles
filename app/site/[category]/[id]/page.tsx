import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MascotTip } from "../../../components/Mascot";
import { InnerHeader, SiteFooter } from "../../../components/SiteChrome";
import { Reveal } from "../../../components/Reveal";
import { siteCategory, siteNodes, sitesIn, siteById, sitePath } from "../../../../lib/site-map";
import { SITE_URL } from "../../../../lib/site";
import { SiteCard } from "../../SiteCard";

export const dynamicParams = false;
export function generateStaticParams() { return siteNodes.map((s) => ({ category: s.category, id: s.id })); }

function load(category: string, id: string) { const s = siteById(id); return s && s.category === category ? s : null; }

export async function generateMetadata({ params }: { params: Promise<{ category: string; id: string }> }): Promise<Metadata> {
  const { category, id } = await params; const s = load(category, id); if (!s) return {};
  const title = `${s.name}(${s.domain}) — ${s.summary}`;
  return { title, description: s.intro.slice(0, 155), keywords: [s.name, s.domain, ...s.highlights], alternates: { canonical: sitePath(s) },
    openGraph: { title, description: s.summary, url: `${SITE_URL}${sitePath(s)}`, images: [{ url: s.image, width: 800, height: 500, alt: `${s.name} 첫 화면` }], type: "article" } };
}

export default async function SiteIntroPage({ params }: { params: Promise<{ category: string; id: string }> }) {
  const { category, id } = await params; const s = load(category, id); if (!s) notFound();
  const c = siteCategory(s.category)!;
  const others = sitesIn(s.category).filter((o) => o.id !== s.id);
  const url = `${SITE_URL}${sitePath(s)}`;
  const faq = [
    { q: `${s.name}은(는) 어떤 사이트인가요?`, a: s.intro },
    { q: `${s.name}은(는) 누구에게 맞나요?`, a: `${s.audience}에게 맞습니다.` },
    { q: `${s.name}은(는) 누가 운영하나요?`, a: s.ownership === "공동 운영" ? "애드블스가 다른 운영자와 함께 만드는 사이트입니다." : s.ownership === "제작 지원" ? "해당 회사가 운영하며, 애드블스가 홈페이지·그룹웨어 제작을 지원했습니다." : "애드블스가 직접 만들고 운영합니다." },
  ];
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: `${s.name} 소개`, description: s.intro, inLanguage: "ko-KR", primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${s.image}` },
      about: { "@type": "WebSite", name: s.name, url: s.href, description: s.summary }, isPartOf: { "@id": `${SITE_URL}/#website` },
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".sx-lead", ".sx-faq"] } },
    { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "사이트 모음", item: `${SITE_URL}/site` }, { "@type": "ListItem", position: 3, name: c.label, item: `${SITE_URL}/site/${c.slug}` }, { "@type": "ListItem", position: 4, name: s.name, item: url } ] },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <InnerHeader eyebrow={`SITES · ${c.label}`} title={s.name} description={s.summary} />
    <main className="content-shell sx-shell">
      <nav className="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span>›</span><a href="/site">사이트 모음</a><span>›</span><a href={`/site/${c.slug}`}>{c.label}</a><span>›</span><span aria-current="page">{s.name}</span></nav>
      <article className="sx-article">
        <div className="sx-hero">
          <a className="sx-shot" href={s.href} target="_blank" rel="noopener">
            <span className="sx-browser"><i /><i /><i /><b>{s.domain}</b></span>
            <img src={s.image} alt={`${s.name}(${s.domain}) 첫 화면`} width="800" height="500" />
          </a>
          <div className="sx-hero-text">
            <p className="sx-domain">{s.domain} · {s.ownership}</p>
            <p className="sx-lead">{s.intro}</p>
            <a className="sx-visit" href={s.href} target="_blank" rel="noopener">{s.name} 바로가기 ↗</a>
          </div>
        </div>
        <section><h2>이런 분께 맞습니다</h2><p>{s.audience}</p></section>
        <section><h2>{s.name}에서 볼 수 있는 것</h2><ul className="sx-points">{s.highlights.map((h) => <li key={h}>{h}</li>)}</ul></section>
        <MascotTip pose="point" side="right">{`${s.name}이(가) 궁금하다면 직접 열어 보는 게 가장 빨라요. 위 화면을 누르면 사이트로 이동해요.`}</MascotTip>
        <section className="sx-faq"><h2>자주 묻는 질문</h2>{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
        <p className="sx-note">소개 내용은 {s.name} 첫 화면의 안내 문구를 기준으로 정리했습니다(2026년 12월 확인). 가격·조건은 사이트에서 최신 내용을 확인하세요.</p>
      </article>
      {others.length > 0 && <section className="sx-section" aria-labelledby="sx-others"><div className="sx-head"><div><h2 id="sx-others">{c.label} 분야 다른 사이트</h2></div><a href="/site">사이트 모음 전체 →</a></div><div className="sx-grid">{others.map((o) => <SiteCard key={o.id} site={o} />)}</div></section>}
    </main>
    <Reveal selector=".sx-card" />
    <SiteFooter />
  </>;
}
