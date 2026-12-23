import type { Metadata } from "next";
import Link from "next/link";
import { DEAHANIN } from "../../../lib/deahanin-data";
import { DeahaninContactForm } from "../components/DeahaninContactForm";

export const metadata: Metadata = {
  title: "상담 신청",
  description:
    "인력 아웃소싱, 환경관리, 고용 연계, 구직 상담까지 — 대한인력 주식회사에 온라인으로 간편하게 문의하세요. 대표전화 010-7102-4129.",
  alternates: { canonical: "/deahanin/contact" },
};

export default async function DeahaninContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const sp = await searchParams;
  const defaultType = sp?.type === "recruit" ? "구직·채용 상담" : "인력 아웃소싱";

  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">상담 신청 / 06</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>상담 신청</b>
        </nav>
        <h1>
          현장 조건을 세 단계로
          <br />
          <em>간단히 남겨주세요.</em>
        </h1>
        <p className="dh-subhero-lead">
          확정되지 않은 항목은 비워두셔도 괜찮습니다. 접수 내용을 확인한 뒤 담당자가 빠르게
          연락드리며, 급한 일정은 대표번호({DEAHANIN.phone})로 바로 통화하실 수 있습니다.
        </p>
      </header>

      <section className="dh-shell">
        <DeahaninContactForm defaultType={defaultType} />
      </section>
    </>
  );
}
