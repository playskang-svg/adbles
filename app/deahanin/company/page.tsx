import type { Metadata } from "next";
import Link from "next/link";
import { CORE_VALUES, DEAHANIN, OPERATION_STEPS } from "../../../lib/deahanin-data";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "믿을 수 있는 인력 관리와 세심한 현장 케어를 함께하는 대한인력 주식회사입니다. 신뢰·책임·상생의 가치로 건설·공공기관·기업 현장을 지원합니다.",
  alternates: { canonical: "/deahanin/company" },
};

export default function DeahaninCompanyPage() {
  return (
    <>
      <header className="dh-subhero dh-shell">
        <p className="dh-section-no">회사소개 / 01</p>
        <nav className="dh-subhero-crumb" aria-label="현재 위치">
          <Link href="/deahanin">홈</Link>
          <span>·</span>
          <b>회사소개</b>
        </nav>
        <h1>
          사람을 보내는 데서 끝나지 않습니다.
          <br />
          <em>배치 이후의 현장 관리까지 책임집니다.</em>
        </h1>
        <p className="dh-subhero-lead">{DEAHANIN.companyIntro[0]}</p>
      </header>

      <section className="dh-company-ledger dh-shell dh-reveal">
        <article>
          <p className="dh-section-no">대한인력 주식회사</p>
          <h2 style={{ fontSize: "clamp(26px, 2.8vw, 36px)" }}>
            현장마다 다른 조건에
            <br />
            꼭 맞는 인력과 환경관리
          </h2>
          <p>{DEAHANIN.companyIntro[1]}</p>
          <p>{DEAHANIN.companyIntro[2]}</p>
          <figure style={{ marginTop: 28, border: "1px solid var(--dh-line)", background: "#fff" }}>
            <img
              src="/deahanin/company-office.jpg"
              alt="대한인력 주식회사 운영 본부 및 상담 공간 이미지"
              style={{ aspectRatio: "16 / 10", objectFit: "cover" }}
            />
            <figcaption style={{ padding: "12px 16px", fontSize: 12, color: "var(--dh-slate)", borderTop: "1px solid var(--dh-line)" }}>
              대한인력 주식회사 · 충남 천안시 서북구 성환읍 성환1로 267-1, 1층
            </figcaption>
          </figure>
        </article>

        <div>
          <dl>
            <div>
              <dt>상호</dt>
              <dd>
                <b>01</b>
                <span>{DEAHANIN.name}</span>
              </dd>
            </div>
            <div>
              <dt>주요 업종</dt>
              <dd>
                <b>02</b>
                <span>인력공급 · 고용알선 · 환경관리 · 인력 아웃소싱</span>
              </dd>
            </div>
            <div>
              <dt>핵심 대상</dt>
              <dd>
                <b>03</b>
                <span>건설 현장 · 공공기관 · 기업 사업장 및 구직자</span>
              </dd>
            </div>
            <div>
              <dt>본사 위치</dt>
              <dd>
                <b>04</b>
                <span>
                  {DEAHANIN.address} ({DEAHANIN.stationGuide})
                </span>
              </dd>
            </div>
            <div>
              <dt>대표 연락처</dt>
              <dd>
                <b>05</b>
                <span>
                  전화 {DEAHANIN.phone} · 팩스 {DEAHANIN.fax}
                </span>
              </dd>
            </div>
          </dl>

          <div
            style={{
              marginTop: 28,
              padding: "22px 24px",
              background: "var(--dh-mist)",
              borderTop: "2px solid var(--dh-ink)",
            }}
          >
            <p className="dh-section-no" style={{ marginBottom: 8 }}>
              인증 · 등록 서류 안내
            </p>
            <p style={{ margin: 0, fontSize: 15 }}>
              발주처 입찰·협력사 등록에 필요한 사업자등록증 및 보유 인증·허가 서류는 상담 요청 시
              담당자가 확인 후 최신본으로 안내해 드립니다.
            </p>
          </div>
        </div>
      </section>

      <section className="dh-values-band dh-reveal">
        <div className="dh-shell">
          <p className="dh-section-no">핵심 가치</p>
          <h2>대한인력이 지키는 세 가지 기준</h2>
          <div className="dh-values-grid">
            {CORE_VALUES.map((v) => (
              <article key={v.no}>
                <b>{v.no}</b>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dh-shell dh-reveal">
        <header className="dh-section-head">
          <div>
            <p className="dh-section-no">현장 운영 체계</p>
            <h2>상담부터 현장 케어까지 한 창구로 움직입니다</h2>
          </div>
          <Link href="/deahanin/contact" className="dh-solid-btn">
            상담 신청하기 <span>↗</span>
          </Link>
        </header>

        <div className="dh-sequence" style={{ width: "100%", margin: "12px 0 0" }}>
          {OPERATION_STEPS.map((st) => (
            <div key={st.no}>
              <b>{st.no}</b>
              <span>{st.status}</span>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
