import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHeader, SiteFooter } from "../../components/SiteChrome";
import { aiGuides, getAiGuide } from "../../../lib/ai-guides";
import { walkthroughs } from "../../../lib/ai-walkthroughs";
import { RecipeWalkthrough } from "../../components/RecipeWalkthrough";

export function generateStaticParams() {
  return aiGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getAiGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/ai-build/${guide.slug}` },
  };
}

export default async function AiGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getAiGuide(slug);
  if (!guide) notFound();
  const others = aiGuides.filter((g) => g.slug !== guide.slug);
  const walk = walkthroughs[guide.slug];
  return (
    <>
      <InnerHeader path={`/ai-build/${guide.slug}`} eyebrow="웹솔루션 인사이트" title={guide.title} description={guide.summary} />
      <main className="content-shell">
        {walk && <RecipeWalkthrough walk={walk} />}
        {walk ? (
          <details className="rw-text-more">
            <summary>글로 읽기 (자세한 설명)</summary>
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h3>{s.heading}</h3>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}
          </details>
        ) : guide.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
        <h2>다른 주제도 보세요</h2>
        <ul>
          {others.map((g) => (
            <li key={g.slug}>
              <a href={`/ai-build/${g.slug}`}>{g.title}</a>
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="primary-button" href="/solutions">포트폴리오·제작 페이지 보러 가기 <span aria-hidden="true">→</span></a>
          <a className="text-button" href="/contact?service=consult">막힌 부분 상담 요청하기</a>
          <a className="text-button" href="/ai-build">주제 목록으로</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
