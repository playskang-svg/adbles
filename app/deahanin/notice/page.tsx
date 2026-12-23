import type { Metadata } from "next";
import Link from "next/link";
import { DEAHANIN, NOTICES } from "../../../lib/deahanin-data";

export const metadata: Metadata = {
  title: "공지사항",
  description:
    "대한인력 주식회사의 공식 소식과 인력·환경관리 상담, 상시 구직 접수 안내를 확인하세요.",
  alternates: { canonical: "/deahanin/notice" },
};

export default function DeahaninNoticePage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">공지사항 / 08</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>공지사항</b>
        </nav>
        <h1>
          대한인력 주식회사
          <br />
          <em>공지 및 안내 사항</em>
        </h1>
      </header>

      <section className="dh-shell dh-notice-list">
        {NOTICES.map((item) => (
          <article key={item.no} className="dh-reveal">
            <div className="dh-notice-meta">
              <span className="dh-notice-tag">{item.tag}</span>
              <span>NO. {item.no}</span>
              <time dateTime={item.date.replace(/\./g, "-")}>{item.date}</time>
            </div>
            <h2>{item.title}</h2>
            <p style={{ color: "var(--dh-slate)", fontSize: 15 }}>{item.summary}</p>
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px dashed var(--dh-line)" }}>
              {item.body.map((line, i) => (
                <p key={i} style={{ fontSize: 15, margin: "8px 0" }}>
                  {line}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="dh-close dh-shell dh-reveal">
        <div>
          <p className="dh-section-no">문의 안내</p>
          <h2>추가로 궁금하신 사항은 편하게 문의해 주세요.</h2>
        </div>
        <div className="dh-close-actions">
          <Link href="/deahanin/contact" className="dh-solid-btn">
            상담 신청 <span>↗</span>
          </Link>
          <a href={DEAHANIN.phoneHref} className="dh-line-btn">
            전화 {DEAHANIN.phone} <span>→</span>
          </a>
        </div>
      </section>
    </>
  );
}
