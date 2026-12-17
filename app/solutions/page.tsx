import type { Metadata } from "next";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";
import { solutions } from "../../lib/solutions";

export const metadata: Metadata = {
  title: "웹솔루션 — 온라인·SNS광고대행·웹사이트 제작·자동화 컨설팅",
  description: "애드블스의 웹솔루션: 네이버·구글·메타·당근 광고대행, 검색형 홈페이지·랜딩페이지·상세페이지와 ERP·회계 프로그램까지 잇는 붙박이형 그룹웨어를 만드는 웹사이트 제작, 반복 업무 자동화와 AI 상담 챗봇.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return <>
    <InnerHeader path="/solutions" eyebrow="WEB SOLUTIONS" title="광고·홈페이지·자동화를 한 팀에서" description="찾아오게 하고, 문의하게 하고, 그 뒤의 일을 줄이는 세 가지 솔루션입니다."/>
    <main className="content-shell solution-page">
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
