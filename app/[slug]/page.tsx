import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  STAFF_BASE_URL,
  STAFF_BUSINESS_AREAS,
  STAFF_COMPANIES,
  STAFF_TEMPLATE_MEDIA,
  buildStaffCompanyJsonLd,
  getPhoneHref,
  getStaffCompanyBySlug,
} from "../../lib/staff-companies";
import { StaffCompanyChrome } from "../components/StaffCompanyChrome";
import { StaffMapSection } from "../components/StaffMapSection";
import "../deahanin/deahanin.css";

export function generateStaticParams() {
  return STAFF_COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getStaffCompanyBySlug(slug);
  if (!company) return {};

  const title = `${company.name} | ${company.region} ${company.industryLabel}`;
  const kwSummary =
    company.extraKeywords && company.extraKeywords.length > 0
      ? ` 주요 분야: ${company.extraKeywords.slice(0, 4).join(", ")}.`
      : "";
  const description = `${company.regionFull} ${company.name} — ${company.industryLabel}. ${company.address} 위치·약도, 네이버 플레이스 및 전화 상담 안내.${kwSummary}`;
  const url = `${STAFF_BASE_URL}/${company.slug}`;

  const keywords = Array.from(
    new Set([
      company.name,
      `${company.region} ${company.name}`,
      `${company.region} 인력사무소`,
      `${company.region} 인력`,
      `${company.region} 인력공급`,
      company.industry,
      company.industryLabel,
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
          url: STAFF_TEMPLATE_MEDIA.ogImage,
          width: 1200,
          height: 630,
          alt: `${company.name} — ${company.regionFull} ${company.industryLabel}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [STAFF_TEMPLATE_MEDIA.ogImage],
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

export default async function StaffCompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getStaffCompanyBySlug(slug);
  if (!company) notFound();

  const jsonLd = buildStaffCompanyJsonLd(company);
  const phoneHref = getPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);
  const faqItems = [
    {
      q: `${company.name} 위치와 찾아오는 길은 어떻게 되나요?`,
      a: `${company.regionFull}에 위치한 ${company.name}의 공개 주소는 ${company.address}입니다.${company.roadGuide ? ` (${company.roadGuide})` : ""} 페이지 하단의 약도와 네이버 플레이스 지도 링크에서 상세 위치를 확인할 수 있습니다.`,
    },
    {
      q: `${company.name}의 등록 업종과 주요 활동 지역은 어디인가요?`,
      a: `네이버 플레이스 공개 정보 기준 등록 업종은 '${company.industry}'이며, ${company.regionFull}(${company.sido} ${company.sigungu})을 중심으로 ${extraKws.length > 0 ? extraKws.slice(0, 4).join(" · ") : "건설·생산·물류·현장 인력"} 관련 인력 공급 및 고용 연계 상담을 진행합니다.`,
    },
    {
      q: `${company.name} 전화 상담 및 상세 정보는 어떻게 확인하나요?`,
      a: `${phoneHref ? "화면의 '전화 상담' 버튼을 누르면 바로 전화로 연결되며, " : ""}네이버 플레이스${company.blogUrl ? "와 등록된 블로그" : ""}에서 최신 안내와 위치 정보를 확인하실 수 있습니다.`,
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
      <StaffCompanyChrome company={company}>
        <section className="pv-hero" id="top">
          <video
            className="pv-bg"
            data-pv
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={STAFF_TEMPLATE_MEDIA.heroPoster}
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src={STAFF_TEMPLATE_MEDIA.heroVideo} type="video/mp4" />
          </video>
          <div className="pv-shade" aria-hidden="true" />
          <div className="pv-in">
            <p className="pv-k">
              {company.name} · {company.regionFull}
            </p>
            <h1>
              <span className="ln">
                <span>현장에 꼭 맞는</span>
              </span>
              <span className="ln">
                <span>사람, 끝까지</span>
              </span>
              <span className="ln">
                <span>
                  책임지는 <em>관리</em>
                </span>
              </span>
            </h1>
            <p className="pv-lead">
              {company.regionFull} 건설·생산·물류·기업 현장의 인력 공급과 고용 연계, 배치 이후 현장
              소통까지 함께합니다.
            </p>
            <div className="pv-cta">
              {phoneHref ? (
                <a className="btn pri" href={phoneHref}>
                  전화 상담
                </a>
              ) : (
                <a
                  className="btn pri"
                  href={company.naverPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  네이버 플레이스 열기
                </a>
              )}
              <a
                className="btn line"
                href={company.naverPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 플레이스 보기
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
            </div>
            <div className="pv-foot">
              <ul className="pv-facts">
                <li>
                  <b>4개 분야</b>
                  <span>인력·건설·생산·현장케어</span>
                </li>
                <li>
                  <b>{company.regionFull}</b>
                  <span>주요 활동 지역</span>
                </li>
                <li>
                  <b>{company.industry}</b>
                  <span>등록 업종</span>
                </li>
                <li>
                  <b>위치 · 약도</b>
                  <span>하단 지도 및 플레이스 연결</span>
                </li>
              </ul>
              <p className="pv-cue" aria-hidden="true">
                <i />
                SCROLL
              </p>
            </div>
          </div>
        </section>

        <section className="sec" id="business">
          <div className="wrap">
            <span className="eye">BUSINESS</span>
            <h2>네 가지 방식으로 운영해요</h2>
            <p className="lead">현장 성격에 맞는 인력 운영 방식을 먼저 같이 정합니다.</p>
            <div className="fld">
              {STAFF_BUSINESS_AREAS.map((biz) => (
                <div key={biz.order}>
                  <p className="num">{biz.order}</p>
                  <h3>{biz.title}</h3>
                  <p>{biz.shortDesc}</p>
                </div>
              ))}
            </div>
            <a
              className="next"
              href={company.naverPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{company.name} 네이버 플레이스에서 상세 정보 보기</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="pv-scene" aria-label="현장 운영 장면">
          <div className="pv-stick">
            <div className="pv-frame">
              <video
                data-pv
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={STAFF_TEMPLATE_MEDIA.scenePoster}
                aria-hidden="true"
                tabIndex={-1}
              >
                <source src={STAFF_TEMPLATE_MEDIA.sceneVideo} type="video/mp4" />
              </video>
            </div>
            <div className="pv-st">
              <p className="pv-k">현장 운영</p>
              <h2>
                사람을 보내는 데서
                <br />
                끝나지 않습니다
              </h2>
              <p>
                출근 확인, 결원 대응, 안전 안내를 현장 담당이 챙기고 발주처와 끊기지 않게
                소통합니다.
              </p>
            </div>
          </div>
        </section>

        <section className="sec alt" id="management">
          <div className="wrap grid g2" style={{ gap: 44, alignItems: "center" }}>
            <div className="ph" style={{ aspectRatio: "4/3" }}>
              <img
                src={STAFF_TEMPLATE_MEDIA.fieldPhoto}
                alt={`${company.name} 현장 인력 운영 및 안전 관리 이미지`}
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <span className="eye">MANAGEMENT</span>
              <h2>현장마다 담당이 있어요</h2>
              <p className="lead">
                출근 확인, 결원 충원, 안전 안내를 담당이 챙기고 발주처와 구직자 모두 편하게
                소통할 수 있도록 지원합니다.
              </p>
              <ul style={{ paddingLeft: 18, color: "var(--muted)" }}>
                <li>결원 시 대체 인력 신속 연락</li>
                <li>근태·현장 상태 정기 공유</li>
                <li>투입 전 안전 안내 이수 확인</li>
              </ul>
              <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {phoneHref ? (
                  <a className="btn pri" href={phoneHref}>
                    전화 상담
                  </a>
                ) : null}
                <a
                  className="btn line"
                  href={company.naverPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ink)" }}
                >
                  네이버 플레이스 ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="location">
          <div className="wrap">
            <span className="eye">LOCATION</span>
            <h2>오시는 길 · 약도</h2>
            <p className="lead">
              {company.address}
              {company.roadGuide ? ` (${company.roadGuide})` : ""}. 방문 전 전화 상담으로 미리
              연락해 주세요.
            </p>
            <StaffMapSection company={company} />
          </div>
        </section>

        <section className="sec alt faq" id="faq">
          <div className="wrap">
            <span className="eye">LOCAL INFO &amp; FAQ</span>
            <h2>{company.name} 지역 안내 · 자주 묻는 질문</h2>
            <p className="lead">
              {company.regionFull}({company.sido} {company.sigungu}) {company.industry} ·{" "}
              {company.address} 공개 정보 기준 안내입니다.
            </p>
            {extraKws.length > 0 ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {extraKws.map((kw) => (
                  <span key={kw} className="tag">
                    #{kw}
                  </span>
                ))}
              </div>
            ) : null}
            <div>
              {faqItems.map((item, idx) => (
                <details key={item.q} open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </StaffCompanyChrome>
    </>
  );
}
