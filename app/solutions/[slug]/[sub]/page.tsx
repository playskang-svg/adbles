import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MascotTip } from "../../../components/Mascot";
import { InnerHeader, SiteFooter } from "../../../components/SiteChrome";
import { getSolution, solutions } from "../../../../lib/solutions";
import { siteById, sitePath } from "../../../../lib/site-map";
import { SITE_URL } from "../../../../lib/site";

// 웹사이트 제작의 하위 서비스 페이지: /solutions/homepage/<sub>
export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.flatMap((s) => (s.subs ?? []).map((w) => ({ slug: s.slug, sub: w.slug })));
}

function find(slug: string, sub: string) {
  const parent = getSolution(slug);
  const item = parent?.subs?.find((w) => w.slug === sub);
  return parent && item ? { parent, item } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; sub: string }> }): Promise<Metadata> {
  const { slug, sub } = await params;
  const f = find(slug, sub);
  if (!f) return {};
  const path = `/solutions/${f.parent.slug}/${f.item.slug}`;
  return {
    title: f.item.title,
    description: f.item.summary,
    alternates: { canonical: path },
    openGraph: { title: f.item.title, description: f.item.summary, url: `${SITE_URL}${path}`, images: [{ url: f.parent.image, width: 1600, height: 840, alt: f.parent.imageAlt }] },
  };
}

export default async function SubServicePage({ params }: { params: Promise<{ slug: string; sub: string }> }) {
  const { slug, sub } = await params;
  const f = find(slug, sub);
  if (!f) notFound();
  const { parent, item } = f;
  const path = `/solutions/${parent.slug}/${item.slug}`;
  const example = item.example ? siteById(item.example.siteId) : undefined;
  const siblings = (parent.subs ?? []).filter((w) => w.slug !== item.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: item.label, serviceType: item.label, description: item.summary, url: `${SITE_URL}${path}`, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: "KR", isRelatedTo: { "@type": "Service", name: parent.label, url: `${SITE_URL}/solutions/${parent.slug}` } },
      { "@type": "FAQPage", mainEntity: item.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <InnerHeader path={path} crumbs={[{ name: parent.label, href: `/solutions/${parent.slug}` }]} crumbLabel={item.label} eyebrow={parent.label} title={item.title} description={item.summary}/>
    <main className="content-shell solution-detail sub-service">
      <section>
        <h2>이런 분께 맞습니다</h2>
        <ul className="solution-checks">{item.forWhom.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <MascotTip pose="explain">{item.mascot}</MascotTip>
      <section>
        <h2>제공하는 일</h2>
        <div className="solution-includes">{item.includes.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.body}</p></div>)}</div>
      </section>
      {example && <section className="sub-example">
        <h2>직접 만든 사례</h2>
        <a href={sitePath(example)} className="sub-example-card">
          <figure><img src={example.image} alt={`${example.name} 첫 화면`} width="1200" height="750" loading="lazy" decoding="async"/></figure>
          <div><strong>{example.name}</strong><span>{example.domain}</span><p>{item.example!.caption}</p><b>사례 자세히 보기 <span aria-hidden="true">→</span></b></div>
        </a>
      </section>}
      <section>
        <h2>진행 순서</h2>
        <ol className="solution-steps">{item.process.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, "0")}</b>{p}</li>)}</ol>
      </section>
      <section>
        <h2>자주 묻는 질문</h2>
        {item.faq.map(([q, a]) => <details key={q} className="solution-faq"><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <nav className="sub-service-siblings" aria-label={`${parent.label}의 다른 서비스`}>
        <h2>{parent.label}의 다른 서비스</h2>
        <ul>
          {siblings.map((w) => <li key={w.slug}><a href={`/solutions/${parent.slug}/${w.slug}`}><strong>{w.label}</strong><span>{w.summary}</span></a></li>)}
          <li><a href={`/solutions/${parent.slug}`} className="sub-all"><strong>{parent.label} 전체</strong><span>서비스를 한눈에 보고 비교하기</span></a></li>
        </ul>
      </nav>
      <div className="solution-cta">
        <div><strong>{item.label} 상담</strong><p>지금 상황을 알려 주시면 무엇부터 하면 좋을지 정리해 드립니다. 문의: <a href="mailto:contact@adbles.com">contact@adbles.com</a></p></div>
        <div className="solution-cta-actions">
          <a className="btn-primary" href="/contact?service=consult">무료 상담 요청하기</a>
          <a className="btn-ghost" href={`/solutions/${parent.slug}`}>{parent.label} 전체 보기</a>
        </div>
      </div>
    </main>
    <SiteFooter/>
  </>;
}
