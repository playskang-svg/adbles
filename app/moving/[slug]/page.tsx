import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  MOVING_BASE_URL,
  MOVING_COMPANIES,
  MOVING_SPECIALTY_PRESETS,
  MOVING_TEMPLATE_MEDIA,
  buildMovingCompanyJsonLd,
  getMovingCompanyBySlug,
  getMovingPhoneHref,
} from "../../../lib/moving-companies";
import { MovingCompanyView } from "../../components/MovingCompanyView";
import "../moving.css";

export function generateStaticParams() {
  return MOVING_COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getMovingCompanyBySlug(slug);
  if (!company) return {};

  const preset = MOVING_SPECIALTY_PRESETS[company.specialty] || MOVING_SPECIALTY_PRESETS.general;
  const title = `${company.name} | ${company.region} ${company.industryLabel}`;
  const kwSummary =
    company.extraKeywords && company.extraKeywords.length > 0
      ? ` 주요 분야: ${company.extraKeywords.slice(0, 5).join(", ")}.`
      : "";
  const description = `${company.regionFull} ${company.name} — ${preset.label}. ${company.address} 위치·약도, 네이버 플레이스 및 전화 상담 안내.${kwSummary}`;
  const url = `${MOVING_BASE_URL}/${company.slug}`;

  const keywords = Array.from(
    new Set([
      company.name,
      `${company.region} ${company.name}`,
      `${company.region} 포장이사`,
      `${company.region} 이사업체`,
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
          url: `${MOVING_BASE_URL}${MOVING_TEMPLATE_MEDIA.ogImage}`,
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
      images: [`${MOVING_BASE_URL}${MOVING_TEMPLATE_MEDIA.ogImage}`],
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

export default async function MovingCompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getMovingCompanyBySlug(slug);
  if (!company) notFound();

  const preset = MOVING_SPECIALTY_PRESETS[company.specialty] || MOVING_SPECIALTY_PRESETS.general;
  const jsonLd = buildMovingCompanyJsonLd(company);
  const phoneHref = getMovingPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);

  const faqItems = [
    {
      q: `${company.name} 위치와 찾아오는 길은 어떻게 되나요?`,
      a: `${company.regionFull}에 위치한 ${company.name}의 공개 주소는 ${company.address}입니다.${company.roadGuide ? ` (${company.roadGuide})` : ""} 하단 약도와 네이버 플레이스 지도 링크에서 상세 위치를 확인하실 수 있습니다.`,
    },
    {
      q: `${company.name}의 등록 업종과 주요 이사 지역은 어디인가요?`,
      a: `네이버 플레이스 공개 정보 기준 등록 업종은 '${company.industry}'이며, ${company.regionFull}(${company.sido} ${company.sigungu})을 중심으로 ${extraKws.length > 0 ? extraKws.slice(0, 5).join(" · ") : preset.label} 상담과 이사 작업을 진행합니다.`,
    },
    {
      q: `${company.name} 이사 견적 상담 및 상세 정보는 어떻게 확인하나요?`,
      a: `${phoneHref ? "화면의 '전화 상담' 버튼을 누르면 바로 연결되며, " : ""}네이버 플레이스${company.blogUrl ? "와 공식 블로그" : ""}${company.instaUrl ? ", 인스타그램" : ""}에서 최신 안내와 위치 정보를 확인하실 수 있습니다.`,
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
      <MovingCompanyView company={company} faqItems={faqItems} />
    </>
  );
}
