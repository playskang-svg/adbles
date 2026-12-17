import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHeader, SiteFooter } from "../../components/SiteChrome";
import { getSolution, solutions } from "../../../lib/solutions";
import { SITE_URL } from "../../../lib/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.title, description: s.summary, images: [{ url: s.image, width: 1600, height: 840, alt: s.imageAlt }] },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const external = s.ctaHref.startsWith("http");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.label, description: s.summary, url: `${SITE_URL}/solutions/${s.slug}`, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: "KR" },
      { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <InnerHeader path={`/solutions/${s.slug}`} eyebrow={s.label.toUpperCase()} title={s.title} description={s.summary}/>
    <main className="content-shell solution-detail">
      <figure className="solution-detail-hero"><img src={s.image} alt={s.imageAlt} width="1600" height="840" decoding="async"/></figure>
      <section>
        <h2>이런 분께 맞습니다</h2>
        <ul className="solution-checks">{s.forWhom.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section>
        <h2>제공하는 일</h2>
        <div className="solution-includes">{s.includes.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.body}</p></div>)}</div>
      </section>
      <section>
        <h2>진행 순서</h2>
        <ol className="solution-steps">{s.process.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, "0")}</b>{p}</li>)}</ol>
      </section>
      <section>
        <h2>자주 묻는 질문</h2>
        {s.faq.map(([q, a]) => <details key={q} className="solution-faq"><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <div className="solution-cta">
        <div><strong>{s.label} 상담</strong><p>현재 상황을 알려 주시면 무엇부터 하면 좋을지 정리해 드립니다. 문의: <a href="mailto:master@adbles.com">master@adbles.com</a></p></div>
        <div className="solution-cta-actions">
          <a className="btn-primary" href={s.ctaHref} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{s.ctaLabel}</a>
          <a className="btn-ghost" href="/solutions">다른 솔루션 보기</a>
        </div>
      </div>
    </main>
    <SiteFooter/>
  </>;
}
