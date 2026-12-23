import type { Metadata } from "next";
import Link from "next/link";
import { DEAHANIN } from "../../../lib/deahanin-data";
import { DeahaninMapSection } from "../components/DeahaninMapSection";

export const metadata: Metadata = {
  title: "오시는 길",
  description:
    "대한인력 주식회사 오시는 길 — 충청남도 천안시 서북구 성환읍 성환1로 267-1, 1층 (1호선 성환역 1번 출구 도보 약 5분). 전화 010-7102-4129.",
  alternates: { canonical: "/deahanin/location" },
};

export default function DeahaninLocationPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">오시는 길 / 07</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>오시는 길</b>
        </nav>
        <h1>
          1호선 성환역 1번 출구 도보 5분,
          <br />
          <em>대한인력 주식회사로 오시는 길</em>
        </h1>
        <p className="dh-subhero-lead">
          방문 상담 및 구직 문의 전 대표번호({DEAHANIN.phone})로 미리 연락해 주시면 대기 없이
          원활하게 안내해 드립니다.
        </p>
      </header>

      <DeahaninMapSection />

      <section className="dh-route dh-shell dh-reveal" aria-label="교통편 안내">
        <article>
          <b>01</b>
          <h3>지하철 · 기차 이용</h3>
          <p>
            수도권 전철 1호선 성환역 1번 출구로 나와 성환1로 방면으로 약 351m(도보 약 5분)
            이동하시면 1층에 대한인력 주식회사가 있습니다.
          </p>
        </article>
        <article>
          <b>02</b>
          <h3>승용차 이용</h3>
          <p>
            내비게이션에 &ldquo;대한인력&rdquo; 또는 &ldquo;충남 천안시 서북구 성환읍 성환1로
            267-1&rdquo;을 검색하시면 정확하게 안내됩니다.
          </p>
        </article>
        <article>
          <b>03</b>
          <h3>현장 방문 미팅</h3>
          <p>
            건설 현장이나 사업장 실사가 필요한 경우 전화({DEAHANIN.phone}) 또는 온라인 상담으로
            일정을 잡아 주시면 담당자가 직접 방문합니다.
          </p>
        </article>
      </section>
    </>
  );
}
