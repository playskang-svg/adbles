import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MascotTip } from "../../components/Mascot";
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
      { "@type": "Service", name: s.label, description: s.summary, url: `${SITE_URL}/solutions/${s.slug}`, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: "KR", ...(s.subs ? { hasOfferCatalog: { "@type": "OfferCatalog", name: `${s.label} 세부 서비스`, itemListElement: s.subs.map((w) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: w.label, description: w.summary, url: `${SITE_URL}/solutions/${s.slug}/${w.slug}` } })) } } : {}) },
      { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <InnerHeader path={`/solutions/${s.slug}`} eyebrow={s.label.toUpperCase()} title={s.title} description={s.summary}/>
    <main className="content-shell solution-detail">
      <figure className="solution-detail-hero"><img src={s.image} alt={s.imageAlt} width="1600" height="840" decoding="async"/></figure>
      {s.subs && <section className="sub-service-hub" aria-labelledby="sub-service-title">
        <h2 id="sub-service-title">{s.label} 세부 서비스</h2>
        <p className="sub-service-lead">필요한 것만 골라 맡기셔도 되고, 홈페이지부터 랜딩·상세페이지까지 한 흐름으로 맡기셔도 됩니다.</p>
        <ul className="sub-service-grid">{s.subs.map((w, i) => <li key={w.slug}><a href={`/solutions/${s.slug}/${w.slug}`}><span className="sub-no">{String(i + 1).padStart(2, "0")}</span><strong>{w.label}</strong><p>{w.summary}</p><b>자세히 보기 <span aria-hidden="true">→</span></b></a></li>)}</ul>
      </section>}
      <section>
        <h2>이런 분께 맞습니다</h2>
        <ul className="solution-checks">{s.forWhom.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      {s.mascot && <MascotTip pose="explain">{s.mascot.includes}</MascotTip>}
      <section>
        <h2>제공하는 일</h2>
        <div className="solution-includes">{s.includes.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.body}</p></div>)}</div>
      </section>
      <section>
        <h2>진행 순서</h2>
        <ol className="solution-steps">{s.process.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, "0")}</b>{p}</li>)}</ol>
      </section>
      <section>
        <h2>가격 안내</h2>
        <ul className="solution-checks">{s.price.map((t) => <li key={t}>{t}</li>)}</ul>
        <p>부가세 별도입니다. 연간 결제 시 15% 할인됩니다.</p>
      </section>
      <section>
        <h2>자주 묻는 질문</h2>
        {s.faq.map(([q, a]) => <details key={q} className="solution-faq"><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <div className="solution-cta">
        <div><strong>{s.label} 상담</strong><p>현재 상황을 알려 주시면 무엇부터 하면 좋을지 정리해 드립니다. 문의: <a href="mailto:contact@adbles.com">contact@adbles.com</a></p></div>
        <div className="solution-cta-actions">
          <a className="btn-primary" href={s.ctaHref} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{s.ctaLabel}</a>
          <a className="btn-ghost" href="/solutions">다른 솔루션 보기</a>
        </div>
      </div>
    </main>
    <SiteFooter/>
  </>;
}
