import type { Metadata } from "next";
import Link from "next/link";
import { DeahaninBusinessCatalog } from "../components/DeahaninBusinessCatalog";

export const metadata: Metadata = {
  title: "사업분야",
  description:
    "인력 아웃소싱, 환경관리, 고용 연계, 현장 케어 — 건설·공공기관·기업 현장의 조건에 맞춘 대한인력 주식회사 4대 사업분야를 안내합니다.",
  alternates: { canonical: "/deahanin/business" },
};

export default function DeahaninBusinessPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">사업분야 / 02</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>사업분야</b>
        </nav>
        <h1>
          인력 공급보다 먼저
          <br />
          <em>현장의 운영 조건을 읽습니다.</em>
        </h1>
        <p className="dh-subhero-lead">
          인력 아웃소싱, 환경관리, 고용 연계, 현장 케어까지 — 발주처의 작업 흐름과 안전 기준에
          맞춰 네 가지 전문 분야를 유기적으로 운영합니다.
        </p>
      </header>

      <DeahaninBusinessCatalog />

      <section className="dh-sequence dh-reveal" aria-label="현장 검토 4대 기준">
        <div>
          <b>01</b>
          <span>현장 특성</span>
          <h3>작업 동선·직무 파악</h3>
          <p>건설·제조·공공시설 등 업종별 작업 강도와 필요 역량을 먼저 정리합니다.</p>
        </div>
        <div>
          <b>02</b>
          <span>인력 선발</span>
          <h3>적합 인력 매칭</h3>
          <p>성실도와 직무 적합성을 기준으로 현장에 오래 함께할 인력을 연결합니다.</p>
        </div>
        <div>
          <b>03</b>
          <span>안전 기준</span>
          <h3>사전 안전 안내</h3>
          <p>보호구 착용, 신호체계, 현장 유의사항을 배치 전 철저히 안내합니다.</p>
        </div>
        <div>
          <b>04</b>
          <span>지속 케어</span>
          <h3>배치 후 소통 관리</h3>
          <p>투입 후에도 근태 확인과 신속한 현장 대응으로 공백을 줄입니다.</p>
        </div>
      </section>

      <section className="dh-close dh-shell dh-reveal">
        <div>
          <p className="dh-section-no">맞춤 상담</p>
          <h2>
            현장에 필요한 인력 구성과
            <br />
            환경관리 방안을 함께 검토해 드립니다.
          </h2>
        </div>
        <div className="dh-close-actions">
          <Link href="/deahanin/contact" className="dh-solid-btn">
            상담 신청하기 <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
