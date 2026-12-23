import type { Metadata } from "next";
import Link from "next/link";
import { DEAHANIN, SAFETY_LEVELS } from "../../../lib/deahanin-data";

export const metadata: Metadata = {
  title: "안전관리 · 교육",
  description:
    "배치 전 안전 안내, 보호구 및 신호체계 확인, 위험 시 작업 중지 우선 원칙까지 — 대한인력 주식회사의 현장 안전관리 기준을 소개합니다.",
  alternates: { canonical: "/deahanin/safety" },
};

export default function DeahaninSafetyPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">안전관리 · 교육 / 04</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>안전관리 · 교육</b>
        </nav>
        <h1>
          작업을 시작하기 전에
          <br />
          <em>안전할 기준부터 확인합니다.</em>
        </h1>
        <p className="dh-subhero-lead">
          건설 현장과 산업·공공시설에서 가장 중요한 기준은 근로자와 발주처 모두의 안전입니다.
          대한인력은 배치 전 안내부터 작업 중 점검까지 기본 수칙을 지킵니다.
        </p>
      </header>

      <section className="dh-safety-command dh-shell dh-reveal">
        <aside>
          <span>현장 안전 최우선 원칙</span>
          <strong>STOP</strong>
          <p>
            안전 조건이 확보되지 않거나 위험 요인이 발견되면 작업을 멈추고 현장 담당자와 먼저
            협의합니다.
          </p>
        </aside>

        <div className="dh-safety-rows">
          {SAFETY_LEVELS.map((lv) => (
            <article key={lv.code}>
              <code>{lv.code}</code>
              <h2>{lv.title}</h2>
              <p>{lv.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dh-proof dh-shell dh-reveal">
        <figure>
          <img
            src="/deahanin/safety-briefing.jpg"
            alt="작업 전 안전 교육과 보호구 착용 상태를 확인하는 한국인 현장 근로자들"
            loading="lazy"
          />
          <figcaption>작업 전 안전 교육(TBM) 및 보호구·신호체계 확인</figcaption>
        </figure>
        <div className="dh-proof-copy">
          <p className="dh-section-no">현장 안전 교육</p>
          <h2 style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}>
            보호구 착용과 동선 확인을
            <br />
            매일의 습관으로 만듭니다.
          </h2>
          <p>
            특히 건설현장 신호수 및 현장 인력은 진출입 차량 동선, 사각지대, 보행자 통로 확보가
            핵심입니다. 안전모·안전조끼·신호봉 등 필수 장비를 갖추고 현장의 안전 수칙을 준수합니다.
          </p>
          <div className="dh-close-actions" style={{ marginTop: 22 }}>
            <Link href="/deahanin/contact" className="dh-solid-btn">
              현장 안전·인력 상담 <span>↗</span>
            </Link>
            <a href={DEAHANIN.phoneHref} className="dh-line-btn">
              전화 {DEAHANIN.phone} <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="dh-sequence dh-reveal" aria-label="안전관리 4단계 순환">
        <div>
          <b>01</b>
          <span>사전 파악</span>
          <h3>현장 위험 요소 확인</h3>
          <p>투입 전 작업 구역, 차량 동선, 기상 및 시설별 유의사항을 먼저 파악합니다.</p>
        </div>
        <div>
          <b>02</b>
          <span>사전 안내</span>
          <h3>배치 전 안전 교육</h3>
          <p>필수 보호구 착용 기준과 비상 연락 체계를 근로자에게 명확히 안내합니다.</p>
        </div>
        <div>
          <b>03</b>
          <span>현장 준수</span>
          <h3>작업 중 상태 유지</h3>
          <p>신호체계, 작업 구역 정리, 보호구 착용 상태를 꾸준히 점검합니다.</p>
        </div>
        <div>
          <b>04</b>
          <span>즉시 소통</span>
          <h3>개선 사항 반영</h3>
          <p>현장의 위험 요소나 개선 요청을 발주처 담당자와 즉시 공유해 보완합니다.</p>
        </div>
      </section>
    </>
  );
}
