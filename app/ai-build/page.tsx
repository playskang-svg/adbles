import type { Metadata } from "next";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";
import { aiGuides } from "../../lib/ai-guides";

export const metadata: Metadata = {
  title: "AI로 웹페이지 만드는 법",
  description: "웹솔루션 인사이트를 보고 따라만 하시면 누구나 웹페이지를 만들 수 있습니다. AI 툴, 어사이드 브라우저, 코딩에이전트 프롬프트, 배포와 요금제까지 주제별로 정리했습니다.",
  alternates: { canonical: "/ai-build" },
};

export default function AiBuildIndex() {
  return (
    <>
      <InnerHeader path="/ai-build" eyebrow="웹솔루션 인사이트" title="셀프 제작 레시피 모음, 따라만 하세요" description="처음 하시는 분도 따라만 하시면 누구나 만들 수 있습니다. 주제별로 나눠 정리했으니 궁금한 것부터 보세요. 하다 막히는 것이 있으면 상담을 요청하세요." />
      <main className="content-shell">
        <ul>
          {aiGuides.map((g) => (
            <li key={g.slug}>
              <a href={`/ai-build/${g.slug}`}>{g.title}</a> — {g.summary}
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="primary-button" href="/solutions">포트폴리오·제작 페이지 먼저 보기 <span aria-hidden="true">→</span></a>
          <a className="text-button" href="https://web.adbles.com/#contact">막힌 부분 상담 요청하기</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
