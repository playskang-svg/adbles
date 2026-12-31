import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  INTERIOR_BASE_URL,
  INTERIOR_COMPANIES,
  INTERIOR_SPECIALTY_PRESETS,
  INTERIOR_TEMPLATE_MEDIA,
  buildInteriorCompanyJsonLd,
  getInteriorCompanyBySlug,
  getInteriorPhoneHref,
} from "../../../lib/interior-companies";
import { InteriorCompanyChrome } from "../../components/InteriorCompanyChrome";
import { ProInteriorCompanyView } from "../../components/ProInteriorCompanyView";
import { StoreMultiInteriorView } from "../../components/StoreMultiInteriorView";
import "../interior.css";
import "../pro-interior.css";
import "../store-multi.css";

export function generateStaticParams() {
  return INTERIOR_COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getInteriorCompanyBySlug(slug);
  if (!company) return {};

  const preset = INTERIOR_SPECIALTY_PRESETS[company.specialty] || INTERIOR_SPECIALTY_PRESETS.general;
  const title = `${company.name} | ${company.region} ${company.industryLabel}`;
  const kwSummary =
    company.extraKeywords && company.extraKeywords.length > 0
      ? ` 전문 키워드: ${company.extraKeywords.slice(0, 5).join(", ")}.`
      : "";
  const description = `${company.regionFull} ${company.name} — ${preset.label}. ${company.address} 위치·약도, 네이버 플레이스 및 전화 상담 안내.${kwSummary}`;
  const url = `${INTERIOR_BASE_URL}/${company.slug}`;

  const keywords = Array.from(
    new Set([
      company.name,
      `${company.region} ${company.name}`,
      `${company.region} 인테리어`,
      `${company.region} 리모델링`,
      company.industry,
      preset.label,
      ...(company.extraKeywords || []),
    ]),
  );

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      type: "website",
      locale: "ko_KR",
      images: [
        {
          url: `${INTERIOR_BASE_URL}${INTERIOR_TEMPLATE_MEDIA.ogImage}`,
          width: 1200,
          height: 630,
          alt: `${company.name} — ${company.regionFull} ${preset.label}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${INTERIOR_BASE_URL}${INTERIOR_TEMPLATE_MEDIA.ogImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function InteriorCompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getInteriorCompanyBySlug(slug);
  if (!company) notFound();

  const preset = INTERIOR_SPECIALTY_PRESETS[company.specialty] || INTERIOR_SPECIALTY_PRESETS.general;
  const jsonLd = buildInteriorCompanyJsonLd(company);
  const phoneHref = getInteriorPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);

  const faqItems = [
    {
      q: `${company.name} 위치와 오시는 길은 어떻게 되나요?`,
      a: `${company.regionFull}에 위치한 ${company.name}의 공개 주소는 ${company.address}입니다.${company.roadGuide ? ` (${company.roadGuide})` : ""} 하단 지도와 네이버 플레이스 링크에서 정확한 위치를 확인하실 수 있습니다.`,
    },
    {
      q: `${company.name}의 전문 분야와 활동 지역은 어디인가요?`,
      a: `네이버 플레이스 공개 정보 기준 등록 업종은 '${company.industry}'이며, ${company.regionFull}(${company.sido} ${company.sigungu})을 중심으로 ${extraKws.length > 0 ? extraKws.slice(0, 5).join(" · ") : preset.label} 상담과 시공을 진행합니다.`,
    },
    {
      q: `${company.name} 견적 상담 및 실제 시공 사례는 어떻게 확인하나요?`,
      a: `${phoneHref ? "화면의 '전화 상담' 버튼을 누르면 바로 연결되며, " : ""}네이버 플레이스${company.blogUrl ? "와 공식 블로그" : ""}${company.instaUrl ? ", 인스타그램" : ""}에서 최신 시공 사진과 상세 안내를 확인하실 수 있습니다.`,
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const hasCoords = typeof company.lat === "number" && typeof company.lng === "number";
  const osmUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${(company.lng! - 0.006).toFixed(5)}%2C${(company.lat! - 0.004).toFixed(5)}%2C${(company.lng! + 0.006).toFixed(5)}%2C${(company.lat! + 0.004).toFixed(5)}&layer=mapnik&marker=${company.lat!.toFixed(5)}%2C${company.lng!.toFixed(5)}`
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {company.template === "pro-interior" ? (
        <ProInteriorCompanyView company={company} faqItems={faqItems} />
      ) : company.template === "store-multi" ? (
        <StoreMultiInteriorView company={company} faqItems={faqItems} />
      ) : (
        <InteriorCompanyChrome company={company}>
        <section className="hero" id="top" style={{ paddingBottom: 14 }}>
          <div className="frame">
            <video
              className="hv"
              data-hero
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={INTERIOR_TEMPLATE_MEDIA.heroPoster}
              aria-hidden="true"
            >
              <source src={INTERIOR_TEMPLATE_MEDIA.heroVideo} type="video/mp4" />
            </video>
            <div className="cap">
              <div>
                <p className="kicker">
                  {company.name} · {company.regionFull} · {preset.label}
                </p>
                <h1>
                  {preset.heroTop}
                  <br />
                  <span className="it">{preset.heroAccent}</span> {preset.heroBottom}
                </h1>
              </div>
              <div className="side">
                <p>{preset.heroLead}</p>
                <div className="cta-row">
                  {phoneHref ? (
                    <a className="cta-pri" href={phoneHref}>
                      전화 상담
                    </a>
                  ) : (
                    <a
                      className="cta-pri"
                      href={company.naverPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      네이버 플레이스 열기
                    </a>
                  )}
                  <a
                    className="cta-line"
                    href={company.naverPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    네이버 플레이스 ↗
                  </a>
                  {company.blogUrl ? (
                    <a
                      className="cta-line"
                      href={company.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      블로그 가기 ↗
                    </a>
                  ) : null}
                  {company.instaUrl ? (
                    <a
                      className="cta-line"
                      href={company.instaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      인스타그램 ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <p className="tag">About · {company.name}</p>
            <p className="lead" style={{ marginTop: 18 }}>
              {preset.aboutLead}
            </p>
            {extraKws.length > 0 ? (
              <div className="kw-chips" aria-label="전문 분야 키워드">
                {extraKws.map((kw) => (
                  <span key={kw} className="kw-chip">
                    #{kw}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <div className="hs" id="work" data-hs>
          <div className="st">
            <div className="ttl">
              <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)" }}>
                인테리어 스타일 <span className="it" style={{ color: "var(--clay)" }}>Works</span>
              </h2>
              <span className="tag">템플릿 예시 이미지 · 정식 제작 시 실제 시공 사례로 교체</span>
            </div>
            <div className="track">
              {INTERIOR_TEMPLATE_MEDIA.works.map((w) => (
                <a className="card" key={w.img} href="#location">
                  <div className="im">
                    <img src={w.img} alt={`${company.name} ${w.title}`} loading="lazy" width={800} height={1000} />
                  </div>
                  <h3>{w.title}</h3>
                  <span>{w.sub}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <section id="ba">
          <div className="wrap">
            <p className="tag">Before / After</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", margin: "14px 0 32px" }}>
              손잡이를 움직여 <span className="it" style={{ color: "var(--clay)" }}>비교</span>해 보세요
            </h2>
            <div className="ba" style={{ ["--p" as string]: "50%" }}>
              <img src={INTERIOR_TEMPLATE_MEDIA.beforeImg} alt="시공 전 예시 공간" loading="lazy" />
              <img className="af" src={INTERIOR_TEMPLATE_MEDIA.afterImg} alt="시공 후 예시 공간" loading="lazy" />
              <span className="lb l1">BEFORE</span>
              <span className="lb l2">AFTER</span>
              <span className="bar" aria-hidden="true" />
              <input type="range" min={0} max={100} defaultValue={50} aria-label="시공 전후 비교 위치" />
            </div>
            <p style={{ marginTop: 14, fontSize: 13, color: "var(--muted)" }}>
              예시 이미지입니다. 정식 제작 시 {company.name}의 실제 시공 전후 사진으로 교체됩니다.
            </p>
          </div>
        </section>

        <div className="scrub" id="process" data-scrub>
          <div className="st">
            <video muted playsInline preload="metadata" poster={INTERIOR_TEMPLATE_MEDIA.scrubPoster} aria-hidden="true">
              <source src={INTERIOR_TEMPLATE_MEDIA.scrubVideo} type="video/mp4" />
            </video>
            <div className="shade" />
            <div data-step>
              <b>STEP 01</b>
              <h3>현장 실측과 상담</h3>
              <p>현장 상태와 생활·운영 동선을 확인하고, 우선순위와 예산 방향을 함께 정리합니다.</p>
            </div>
            <div data-step>
              <b>STEP 02</b>
              <h3>설계와 항목별 견적</h3>
              <p>공간 구성과 자재 방향을 정하고, 공정별 투명한 견적 기준을 안내합니다.</p>
            </div>
            <div data-step>
              <b>STEP 03</b>
              <h3>공정표 기반 시공</h3>
              <p>철거부터 마감까지 순서대로 시공하며 현장 진행 상황을 꾸준히 공유합니다.</p>
            </div>
            <div data-step>
              <b>STEP 04</b>
              <h3>마감 점검과 사후 관리</h3>
              <p>입주·오픈 전 최종 마감 체크와 사용 중 필요한 점검까지 책임 있게 안내합니다.</p>
            </div>
            <div className="prog">
              <i />
            </div>
          </div>
        </div>

        <section id="service">
          <div className="wrap">
            <p className="tag">Service · {preset.label}</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", margin: "14px 0 32px" }}>전문 시공 분야</h2>
            <div className="svc">
              {preset.services.map((s) => (
                <div key={s.order}>
                  <b>{s.order}</b>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="tag">Estimate Guide</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", margin: "14px 0 32px" }}>
              견적 안내 <span className="it" style={{ color: "var(--clay)" }}>Guide</span>
            </h2>
            <div className="price">
              <div>
                <span className="tag">부분 시공</span>
                <strong>현장 확인 후 안내</strong>
                <ul>
                  <li>주방·욕실·도배·필름 등 부분 공정</li>
                  <li>필요한 범위만 합리적으로 구성</li>
                </ul>
              </div>
              <div className="hl">
                <span className="tag" style={{ color: "#f1c9a8" }}>전체 리모델링</span>
                <strong>실측 후 맞춤 견적</strong>
                <ul>
                  <li>설계·자재·공정 일괄 진행</li>
                  <li>항목별 상세 견적서 기반 협의</li>
                </ul>
              </div>
              <div>
                <span className="tag">상업 공간</span>
                <strong>업종별 맞춤 설계</strong>
                <ul>
                  <li>매장·오피스·병원·카페 등 맞춤 시공</li>
                  <li>오픈 일정에 맞춘 공정 계획</li>
                </ul>
              </div>
            </div>
            <p style={{ marginTop: 14, fontSize: 13, color: "var(--muted)" }}>
              실제 비용과 공사 기간은 평수·자재·현장 상태에 따라 달라지므로 {company.name} 전화 상담을 통해 확인해 주세요.
            </p>
          </div>
        </section>

        <section id="faq" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="tag">Local Info &amp; FAQ</p>
            <h2 style={{ fontSize: "clamp(26px, 3.6vw, 44px)", margin: "14px 0 24px" }}>
              {company.name} 자주 묻는 질문
            </h2>
            <div className="faq">
              {faqItems.map((item, idx) => (
                <details key={item.q} open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="location" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="contact">
              <div>
                <p className="tag">Location &amp; Contact</p>
                <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", margin: "14px 0 18px" }}>
                  오시는 길 · <span className="it" style={{ color: "var(--clay)" }}>상담 안내</span>
                </h2>
                <p style={{ color: "var(--muted)", fontSize: 15 }}>
                  <strong style={{ color: "var(--ink)" }}>{company.name}</strong> ({company.industry})
                  <br />
                  {company.address}
                  {company.roadGuide ? (
                    <>
                      <br />
                      {company.roadGuide}
                    </>
                  ) : null}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                  {phoneHref ? (
                    <a className="btn" href={phoneHref}>
                      전화 상담
                    </a>
                  ) : null}
                  <a
                    className="btn dark"
                    href={company.naverPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    네이버 플레이스 열기 ↗
                  </a>
                  {company.blogUrl ? (
                    <a
                      className="btn line"
                      href={company.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      블로그 가기 ↗
                    </a>
                  ) : null}
                  {company.instaUrl ? (
                    <a
                      className="btn line"
                      href={company.instaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      인스타그램 ↗
                    </a>
                  ) : null}
                </div>
              </div>
              <div>
                {osmUrl ? (
                  <iframe
                    title={`${company.name} 위치 약도`}
                    src={osmUrl}
                    style={{ width: "100%", aspectRatio: "4 / 3", border: 0, borderRadius: 18 }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "4 / 3",
                      borderRadius: 18,
                      background: "var(--bg)",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--muted)",
                      padding: 24,
                      textAlign: "center",
                    }}
                  >
                    <p>
                      {company.address}
                      <br />
                      네이버 플레이스 지도에서 상세 위치를 확인해 주세요.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </InteriorCompanyChrome>
      )}
    </>
  );
}
