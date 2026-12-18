import type { Metadata } from "next";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";
import { solutions } from "../../lib/solutions";
import { siteNodes } from "../../lib/site-map";

export const metadata: Metadata = {
  title: "포트폴리오 — 직접 만들어 운영하는 사이트",
  description: "애드블스가 직접 만들어 운영하는 사이트 포트폴리오. 재경로지스, 블루헬프, 비즈헬프, 놀러가, 팁스피디아 등 운영 중인 사이트를 직접 들어가 경험해 보세요.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return <>
    <InnerHeader path="/solutions" eyebrow="포트폴리오" title="직접 만들어 운영하는 사이트" description="말로만 설명하지 않습니다. 지금 운영 중인 사이트를 직접 들어가 보고, 고객이 찾고 문의하는 구조를 경험해 보세요."/>
    <main className="content-shell solution-page">
      <section aria-labelledby="operating-sites" style={{marginBottom:48}}>
        <h2 id="operating-sites" style={{wordBreak:"keep-all"}}>운영 중인 사이트, 직접 경험해 보세요</h2>
        <p style={{lineHeight:1.7,wordBreak:"keep-all"}}>아래 사이트는 지금 실제로 운영 중입니다. 눌러서 들어가 보시면 어떤 구조로 고객을 만나고 있는지 확인하실 수 있습니다.</p>
        <div className="solution-grid">
          {siteNodes.filter((n) => ["jeakyung","bizhelp","noluga","tipspedia"].includes(n.id)).map((n) => (
            <a className="solution-card" href={n.href} target="_blank" rel="noopener" key={n.id}>
              <figure><img src={n.image} alt={`${n.name} 첫 화면`} width="1280" height="800" loading="lazy" decoding="async"/></figure>
              <div><span className="solution-index">{n.ownership} · 운영 중</span><h3>{n.name} {n.domain}</h3><p>{n.summary}</p><strong>{n.domain} 경험하기 <span aria-hidden="true">→</span></strong></div>
            </a>
          ))}
          <a className="solution-card" href="https://bluehelp.kr" target="_blank" rel="noopener">
            <div><span className="solution-index">운영 중</span><h3>블루헬프 bluehelp.kr</h3><p>대구·경북 건물·시설 수리 사이트. 작업·지역 검색으로 들어온 고객이 사진과 증상으로 상담을 시작하는 구조입니다.</p><strong>bluehelp.kr 경험하기 <span aria-hidden="true">→</span></strong></div>
          </a>
          <a className="solution-card" href="https://m.bizhelp.kr" target="_blank" rel="noopener">
            <div><span className="solution-index">자사 운영 · 운영 중</span><h3>비즈헬프 홈페이지 제작 m.bizhelp.kr</h3><p>업종별 포트폴리오를 보고 고르는 소상공인 홈페이지 제작 신청 사이트입니다.</p><strong>m.bizhelp.kr 경험하기 <span aria-hidden="true">→</span></strong></div>
          </a>
        </div>
      </section>
      <div className="solution-grid">
        {solutions.map((s, i) => (
          <a className="solution-card" href={`/solutions/${s.slug}`} key={s.slug}>
            <figure><img src={s.image} alt={s.imageAlt} width="1600" height="840" loading="lazy" decoding="async"/></figure>
            <div><span className="solution-index">0{i + 1}</span><h3>{s.label}</h3><p>{s.summary}</p>{s.subs && <ul className="solution-card-subs" aria-label={`${s.label} 세부 서비스`}>{s.subs.map((w) => <li key={w.slug}>{w.label}</li>)}</ul>}<strong>자세히 보기 <span aria-hidden="true">→</span></strong></div>
          </a>
        ))}
      </div>
    </main>
    <SiteFooter/>
  </>;
}
