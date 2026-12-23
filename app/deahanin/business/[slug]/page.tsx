import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS_AREAS, DEAHANIN } from "../../../../lib/deahanin-data";

export function generateStaticParams() {
  return BUSINESS_AREAS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const biz = BUSINESS_AREAS.find((b) => b.slug === slug);
  if (!biz) return { title: "사업분야" };
  return {
    title: `${biz.title} — 사업분야`,
    description: `${biz.summary} 천안 인력공급·환경관리 전문 대한인력 주식회사.`,
    alternates: { canonical: `/deahanin/business/${biz.slug}` },
  };
}

export default async function DeahaninBusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const biz = BUSINESS_AREAS.find((b) => b.slug === slug);
  if (!biz) notFound();

  const others = BUSINESS_AREAS.filter((b) => b.slug !== biz.slug);

  return (
    <article>
      <header className="dh-detail-hero dh-shell">
        <div className="dh-detail-copy">
          <p className="dh-eyebrow">
            <i aria-hidden="true" />
            <span>사업분야 · {biz.order}</span>
            <b>{biz.category}</b>
          </p>
          <h1>{biz.title}</h1>
          <p style={{ fontSize: 17, color: "var(--dh-slate)" }}>{biz.summary}</p>

          <dl>
            <div>
              <dt>주요 대상</dt>
              <dd>{biz.target}</dd>
            </div>
            <div>
              <dt>수행 범위</dt>
              <dd>{biz.scope}</dd>
            </div>
            <div>
              <dt>운영 기준</dt>
              <dd>{biz.standard}</dd>
            </div>
          </dl>

          <div className="dh-close-actions" style={{ marginTop: 24 }}>
            <Link href="/deahanin/contact" className="dh-solid-btn">
              {biz.title} 상담 신청 <span>↗</span>
            </Link>
            <a href={DEAHANIN.phoneHref} className="dh-line-btn">
              전화 {DEAHANIN.phone} <span>→</span>
            </a>
          </div>
        </div>

        <figure className={biz.slug === "field-care" ? "is-portrait" : undefined}>
          <img src={biz.image} alt={biz.imageAlt} loading="eager" />
          <figcaption>
            <strong>{biz.title}</strong> · {biz.shortDesc}
          </figcaption>
        </figure>
      </header>

      <section className="dh-scope dh-shell dh-reveal">
        <header>
          <p className="dh-section-no">01 / 운영 원칙</p>
          <h2 style={{ fontSize: "clamp(26px, 2.7vw, 36px)" }}>
            현장 조건에 맞춘
            <br />
            책임 운영 체계
          </h2>
        </header>
        <div>
          <p style={{ marginTop: 0 }}>{biz.detailIntro}</p>
          <blockquote>“{biz.quote}”</blockquote>
        </div>
      </section>

      <section className="dh-sequence dh-reveal" aria-label={`${biz.title} 진행 순서`}>
        {biz.sequence.map((s) => (
          <div key={s.step}>
            <b>{s.step}</b>
            <span>{s.tag}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </section>

      <section className="dh-scope dh-shell dh-reveal">
        <header>
          <p className="dh-section-no">02 / 세부 수행 항목</p>
          <h2 style={{ fontSize: "clamp(24px, 2.5vw, 32px)" }}>{biz.title} 주요 범위</h2>
        </header>
        <div className="dh-table-wrap">
          <table className="dh-table">
            <tbody>
              {biz.checklist.map((row) => (
                <tr key={row.label}>
                  <th>{row.label}</th>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dh-shell dh-reveal" style={{ borderTop: "1px solid var(--dh-line)", paddingTop: 36 }}>
        <p className="dh-section-no">다른 사업분야 보기</p>
        <div className="dh-business-list">
          {others.map((o) => (
            <article key={o.slug}>
              <span className="dh-biz-no">{o.order}</span>
              <h3>
                <Link href={`/deahanin/business/${o.slug}`}>{o.title}</Link>
              </h3>
              <p>{o.shortDesc}</p>
              <Link href={`/deahanin/business/${o.slug}`} className="dh-biz-link">
                상세 보기 ↗
              </Link>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
