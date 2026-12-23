import type { Metadata } from "next";
import Link from "next/link";
import { DEAHANIN, RECRUIT_ROLES } from "../../../lib/deahanin-data";

export const metadata: Metadata = {
  title: "채용 안내 · 구직 상담",
  description:
    "천안·충남 생산직, 건설현장(신호수·보조), 환경관리, 일반노무, 사무지원 구직 상담을 상시 접수합니다. 대한인력 주식회사 010-7102-4129.",
  alternates: { canonical: "/deahanin/recruit" },
};

export default function DeahaninRecruitPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">채용 안내 / 05</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>채용 안내</b>
        </nav>
        <h1>
          안심하고 일할 수 있는 현장,
          <br />
          <em>대한인력이 함께 연결합니다.</em>
        </h1>
        <p className="dh-subhero-lead">
          생산직, 건설현장, 환경관리, 일반노무, 사무지원 분야 구직자분들의 상담을 상시 받고
          있습니다. 근무 조건과 현장 환경을 투명하게 안내해 드립니다.
        </p>
      </header>

      <section className="dh-proof dh-shell dh-reveal">
        <figure>
          <img
            src="/deahanin/recruit-team.jpg"
            alt="안전 장비를 갖추고 밝게 협업하는 대한인력 현장 근로자 팀 이미지"
            loading="eager"
          />
          <figcaption>대한인력 구직 연계 · 희망 직종과 지역에 맞춘 1:1 상담 안내</figcaption>
        </figure>
        <div className="dh-proof-copy">
          <p className="dh-section-no">구직자 지원 안내</p>
          <h2 style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}>
            경력과 희망 조건에 맞춰
            <br />
            적합한 일자리를 안내합니다.
          </h2>
          <p>
            전화 한 통 또는 간단한 온라인 상담으로 희망 직종, 근무 가능 지역, 출근 가능 일정을
            알려주시면 현재 연결 가능한 현장과 조건을 정확히 안내해 드립니다.
          </p>
          <div className="dh-close-actions" style={{ marginTop: 22 }}>
            <a href={DEAHANIN.phoneHref} className="dh-solid-btn">
              전화로 구직 상담 ({DEAHANIN.phone}) <span>↗</span>
            </a>
            <Link href="/deahanin/contact?type=recruit" className="dh-line-btn">
              온라인 구직 문의 <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="dh-shell dh-reveal">
        <header className="dh-section-head">
          <div>
            <p className="dh-section-no">주요 모집 · 연계 분야</p>
            <h2>상시 상담 가능 직종</h2>
          </div>
        </header>

        <div className="dh-business-list">
          {RECRUIT_ROLES.map((r) => (
            <article key={r.no}>
              <span className="dh-biz-no">{r.no}</span>
              <h3>{r.title}</h3>
              <p>
                {r.target}
                <br />
                <small style={{ color: "var(--dh-amber)" }}>{r.note}</small>
              </p>
              <Link href="/deahanin/contact?type=recruit" className="dh-biz-link">
                지원 상담 ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="dh-sequence dh-reveal" aria-label="구직 지원 절차">
        <div>
          <b>01</b>
          <span>문의</span>
          <h3>전화 · 온라인 접수</h3>
          <p>성함, 연락처, 희망 직종과 근무 가능 지역을 편하게 알려주세요.</p>
        </div>
        <div>
          <b>02</b>
          <span>상담</span>
          <h3>현장 조건 안내</h3>
          <p>근무지 위치, 업무 내용, 근무 시간 등 현장 조건을 투명하게 안내합니다.</p>
        </div>
        <div>
          <b>03</b>
          <span>배치</span>
          <h3>일정 조율 · 안전 안내</h3>
          <p>출근 일정을 확정하고 현장 투입 전 기본 안전 수칙을 안내합니다.</p>
        </div>
        <div>
          <b>04</b>
          <span>케어</span>
          <h3>근무 후 지속 소통</h3>
          <p>현장 적응 중 불편 사항이 없도록 담당자가 꾸준히 소통합니다.</p>
        </div>
      </section>
    </>
  );
}
