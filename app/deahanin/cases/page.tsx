import type { Metadata } from "next";
import Link from "next/link";
import { DeahaninCasesGallery } from "../components/DeahaninCasesGallery";

export const metadata: Metadata = {
  title: "현장 운영 사례",
  description:
    "건설현장 신호수 배치부터 산업단지 인력 아웃소싱, 공공·기업 시설 환경관리, 작업 전 안전 점검까지 대한인력 주식회사의 현장 운영 모습을 소개합니다.",
  alternates: { canonical: "/deahanin/cases" },
};

export default function DeahaninCasesPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">현장 운영 사례 / 03</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>현장 운영 사례</b>
        </nav>
        <h1>
          현장마다 다른 조건을
          <br />
          <em>안정적인 운영으로 연결합니다.</em>
        </h1>
        <p className="dh-subhero-lead">
          건설현장 신호수 실사 사진을 비롯해 인력 아웃소싱, 환경관리, 안전 점검 등 대한인력이
          수행하는 주요 현장 운영 모습을 확인하실 수 있습니다.
        </p>
      </header>

      <DeahaninCasesGallery />

      <section className="dh-close dh-shell dh-reveal">
        <div>
          <p className="dh-section-no">현장 맞춤 제안</p>
          <h2>
            비슷한 현장의 인력 배치나
            <br />
            환경관리 운영이 필요하신가요?
          </h2>
        </div>
        <div className="dh-close-actions">
          <Link href="/deahanin/contact" className="dh-solid-btn">
            현장 상담 신청 <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
