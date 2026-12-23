import Link from "next/link";
import {
  BUSINESS_AREAS,
  CORE_VALUES,
  DEAHANIN,
  FIELD_CASES,
  OPERATION_STEPS,
  SAFETY_LEVELS,
} from "../../lib/deahanin-data";
import { DeahaninHeroDeck } from "./components/DeahaninHeroDeck";
import { DeahaninMapSection } from "./components/DeahaninMapSection";

export default function DeahaninHomePage() {
  return (
    <>
      {/* HERO */}
      <section className="dh-hero">
        <div className="dh-shell">
          <div className="dh-hero-copy">
            <p className="dh-eyebrow">
              <i aria-hidden="true" />
              <span>충남 천안 현장 인력 파트너</span>
              <b>대한인력 주식회사</b>
            </p>
            <h1>{DEAHANIN.headline}</h1>
            <p className="dh-hero-lead">{DEAHANIN.lead}</p>
            <div className="dh-hero-actions">
              <Link href="/deahanin/contact" className="dh-solid-btn">
                인력·환경관리 상담 신청 <span>↗</span>
              </Link>
              <a href={DEAHANIN.phoneHref} className="dh-line-btn">
                전화 상담 {DEAHANIN.phone} <span>→</span>
              </a>
            </div>
          </div>

          <DeahaninHeroDeck />

          <dl className="dh-hero-facts">
            <div>
              <dt>주요 수행 분야</dt>
              <dd>인력 아웃소싱 · 환경관리 · 고용 연계 · 현장 케어</dd>
            </div>
            <div>
              <dt>운영 핵심 가치</dt>
              <dd>신뢰 · 책임 · 상생</dd>
            </div>
            <div>
              <dt>본사 위치 · 상담 직통</dt>
              <dd>천안 성환역 1번 출구 도보 5분 · {DEAHANIN.phone}</dd>
            </div>
          </dl>

          <div className="dh-hero-coordinate">
            <span>{DEAHANIN.address}</span>
            <span>상담 · 현장 파악 · 인력 배치 · 현장 케어</span>
          </div>
        </div>
      </section>

      {/* 01 / 지금 움직이는 현장 */}
      <section className="dh-shell dh-reveal" aria-labelledby="dh-field-title">
        <header className="dh-section-head">
          <div>
            <p className="dh-section-no">01 / 지금 움직이는 현장</p>
            <h2 id="dh-field-title">현장마다 다른 조건을 책임으로 채웁니다</h2>
          </div>
          <Link href="/deahanin/cases" className="dh-line-btn">
            현장 사례 전체 보기 <span>→</span>
          </Link>
        </header>

        <div className="dh-rail-grid">
          {FIELD_CASES.map((item) => (
            <article key={item.id} className="dh-field-card">
              <div className={`dh-field-card-media${item.isRealPhoto ? " is-portrait" : ""}`}>
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="dh-field-card-body">
                <div className="dh-field-card-meta">
                  <span>
                    {item.order} · {item.category}
                  </span>
                  <span>{item.region}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02 / 핵심 가치 (신뢰 · 책임 · 상생) */}
      <section className="dh-values-band dh-reveal" aria-labelledby="dh-values-title">
        <div className="dh-shell">
          <p className="dh-section-no">02 / 핵심 가치</p>
          <h2 id="dh-values-title">신뢰 · 책임 · 상생의 현장 원칙</h2>
          <p className="dh-values-sub">{DEAHANIN.subCopy}</p>
          <div className="dh-values-grid">
            {CORE_VALUES.map((val) => (
              <article key={val.no}>
                <b>{val.no}</b>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / 사업분야 */}
      <section className="dh-shell dh-reveal" aria-labelledby="dh-biz-title">
        <header className="dh-section-head">
          <div>
            <p className="dh-section-no">03 / 사업분야</p>
            <h2 id="dh-biz-title">
              현장을 이해하는
              <br />
              인력·환경관리 전문 운영
            </h2>
          </div>
          <p className="dh-head-lead">
            건설 현장부터 공공기관, 기업 사업장까지 — 조건에 맞는 인력 연결과 환경관리, 배치 후
            케어까지 한 체계로 수행합니다.
          </p>
        </header>

        <div className="dh-business-list">
          {BUSINESS_AREAS.map((biz) => (
            <article key={biz.slug}>
              <span className="dh-biz-no">{biz.order}</span>
              <h3>
                <Link href={`/deahanin/business/${biz.slug}`}>{biz.title}</Link>
              </h3>
              <p>{biz.shortDesc}</p>
              <Link href={`/deahanin/business/${biz.slug}`} className="dh-biz-link">
                상세 보기 ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 04 / 운영 방식 (단온 인계대장 구조 적용) */}
      <section className="dh-ledger dh-reveal" aria-labelledby="dh-ledger-title">
        <div className="dh-shell dh-ledger-grid">
          <div className="dh-ledger-copy">
            <p className="dh-section-no">04 / 운영 방식</p>
            <h2 id="dh-ledger-title">
              사람을 보내는 데서
              <br />
              끝나지 않습니다.
            </h2>
            <p>
              상담 접수부터 현장 조건 파악, 맞춤 인력 배치, 그리고 배치 이후의 현장 케어까지.
              대한인력은 발주처 담당자와 끊기지 않는 소통으로 안정적인 현장을 유지합니다.
            </p>
            <Link href="/deahanin/company" className="dh-line-btn">
              회사소개 자세히 보기 <span>→</span>
            </Link>
          </div>

          <div className="dh-ledger-sheet">
            <div className="dh-ledger-title">
              <span>대한인력 표준 운영 절차</span>
              <b>현장 인력 운영 대장</b>
              <em>4단계 책임 관리</em>
            </div>
            <dl>
              {OPERATION_STEPS.map((st) => (
                <div key={st.no}>
                  <dt>
                    {st.no}. {st.title}
                  </dt>
                  <dd>
                    <span>{st.desc}</span>
                    <i>{st.status}</i>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="dh-ledger-sign">
              <span>발주처 담당자 / 대한인력 현장 관리</span>
              <strong>상담 직통 {DEAHANIN.phone}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / 안전관리 */}
      <section className="dh-proof dh-shell dh-reveal" aria-labelledby="dh-safety-title">
        <figure>
          <img
            src="/deahanin/safety-briefing.jpg"
            alt="작업 전 안전 교육과 보호구 점검을 진행하는 현장 인력들"
            loading="lazy"
          />
          <figcaption>현장 안전관리 기준 · 배치 전 안내 및 작업 전 보호구·신호체계 확인</figcaption>
        </figure>

        <div className="dh-proof-copy">
          <p className="dh-section-no">05 / 안전관리 · 교육</p>
          <h2 id="dh-safety-title">
            안전이 확보되지 않으면
            <br />
            작업보다 점검을 먼저 합니다.
          </h2>
          <p>
            인력 공급과 환경관리의 기본은 무사고 현장입니다. 배치 전 안전 안내부터 보호구 착용
            확인, 위험 요인 발견 시 즉시 소통까지 기본 원칙을 지킵니다.
          </p>
          <ol>
            {SAFETY_LEVELS.map((lv) => (
              <li key={lv.code}>
                <b>{lv.code}</b>
                <div>
                  <strong>{lv.title}</strong>
                  <span>{lv.desc}</span>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 22 }}>
            <Link href="/deahanin/safety" className="dh-line-btn">
              안전관리·교육 안내 보기 <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 상담 CTA */}
      <section className="dh-close dh-shell dh-reveal" aria-labelledby="dh-cta-title">
        <div>
          <p className="dh-section-no">상담 · 구직 안내</p>
          <h2 id="dh-cta-title">
            인력 요청과 환경관리 상담,
            <br />
            현장 조건에 맞춰 빠르게 안내하겠습니다.
          </h2>
        </div>
        <div>
          <p style={{ marginTop: 0, color: "var(--dh-slate)", fontSize: 15 }}>
            건설·공공기관·기업 발주처의 인력·환경관리 문의는 물론, 생산·건설·노무·사무 구직
            상담도 함께 받고 있습니다.
          </p>
          <div className="dh-close-actions">
            <Link href="/deahanin/contact" className="dh-solid-btn">
              온라인 상담 신청 <span>↗</span>
            </Link>
            <a href={DEAHANIN.phoneHref} className="dh-line-btn">
              전화 {DEAHANIN.phone} <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 06 / 오시는 길 + 네이버지도 */}
      <DeahaninMapSection compact />
    </>
  );
}
