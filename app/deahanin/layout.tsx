import type { Metadata } from "next";
import { DEAHANIN, buildDeahaninJsonLd } from "../../lib/deahanin-data";
import { DeahaninChrome } from "./components/DeahaninChrome";
import "./deahanin.css";

export const metadata: Metadata = {
  title: {
    default: "대한인력 주식회사 | 천안 인력공급·환경관리·인력 아웃소싱",
    template: "%s | 대한인력 주식회사",
  },
  description:
    "건설·공공기관·기업의 환경관리와 인력 아웃소싱, 고용 연계를 인증을 바탕으로 운영하는 충남 천안 대한인력 주식회사입니다. 성환역 도보 5분, 상담 010-7102-4129.",
  keywords: [...DEAHANIN.keywords],
  alternates: { canonical: "/deahanin" },
  openGraph: {
    title: "대한인력 주식회사 | 현장에 꼭 맞는 사람, 끝까지 책임지는 관리",
    description:
      "건설·공공기관·기업의 환경관리와 인력 아웃소싱을 인증을 바탕으로 운영하는 천안 인력공급 전문 기업 대한인력 주식회사.",
    url: DEAHANIN.siteUrl,
    siteName: DEAHANIN.name,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/deahanin/og-deahanin.jpg",
        width: 1200,
        height: 630,
        alt: "대한인력 주식회사 — 건설·공공기관·기업 인력 아웃소싱 및 환경관리",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "대한인력 주식회사 | 천안 인력공급·환경관리·인력 아웃소싱",
    description:
      "현장에 꼭 맞는 사람, 끝까지 책임지는 관리. 신뢰·책임·상생의 대한인력 주식회사.",
    images: ["/deahanin/og-deahanin.jpg"],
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

export default function DeahaninLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildDeahaninJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DeahaninChrome>{children}</DeahaninChrome>
    </>
  );
}
