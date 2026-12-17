import type { Metadata } from "next";
import { MascotTip } from "../components/Mascot";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";
import { Reveal } from "../components/Reveal";
import { siteCategories, siteNodes, sitesIn, sitePath } from "../../lib/site-map";
import { SITE_URL } from "../../lib/site";
import { SiteCard } from "./SiteCard";

export const metadata: Metadata = {
  title: "사이트 모음 — 애드블스가 만들고 운영하는 사이트",
  description: `애드블스가 만들고 운영하는 사이트 ${siteNodes.length}곳을 웹솔루션·생활비·집·가전·여행·건강·도구 분야별로 소개합니다. 사이트마다 무엇을 다루고 누구에게 맞는지 정리했습니다.`,
  alternates: { canonical: "/site" },
};

export default function SiteHubPage() {
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: "애드블스 사이트 모음", url: `${SITE_URL}/site`,
    mainEntity: { "@type": "ItemList", numberOfItems: siteNodes.length, itemListElement: siteNodes.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE_URL}${sitePath(s)}` })) } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <InnerHeader path="/site" eyebrow="SITES" title="애드블스가 만드는 사이트" description={`주제가 다르면 사이트를 나눠서 운영합니다. ${siteNodes.length}개 사이트를 분야별로 모았습니다. 카드를 누르면 사이트 소개 글로 이동합니다.`} />
    <main className="content-shell sx-shell">
      <MascotTip pose="wave">애드블스가 직접 만들고 운영하는 사이트들이에요. 분야를 고르거나 카드를 눌러 소개부터 보세요.</MascotTip>
      <nav className="blog-topic-chips sx-chips" aria-label="사이트 분야">
        {siteCategories.map((c) => <a key={c.slug} href={`/site/${c.slug}`}>{c.label} <small>{sitesIn(c.slug).length}</small></a>)}
      </nav>
      {siteCategories.map((c) => <section key={c.slug} className="sx-section" aria-labelledby={`sx-${c.slug}`}>
        <div className="sx-head"><div><h2 id={`sx-${c.slug}`}>{c.label}</h2><p>{c.description}</p></div><a href={`/site/${c.slug}`}>전체 {sitesIn(c.slug).length}곳 보기 →</a></div>
        <div className="sx-grid">{sitesIn(c.slug).map((s) => <SiteCard key={s.id} site={s} />)}</div>
      </section>)}
      <aside className="safety-note">
        <strong>애드블스가 직접 만들고 운영하는 사이트입니다</strong>
        <p>제3자 서비스를 추천하는 목록이 아닙니다. 수리위키·배터리콜은 다른 운영자와 함께 만들고, 재경로지스는 홈페이지·그룹웨어 제작을 지원한 회사입니다. 일부 사이트에는 제휴 링크가 있어 이용 시 수수료가 발생할 수 있으며, 자세한 내용은 <a href="/disclosure">광고·이용 안내</a>에 적어두었습니다.</p>
      </aside>
    </main>
    <Reveal selector=".sx-card" />
    <SiteFooter />
  </>;
}
