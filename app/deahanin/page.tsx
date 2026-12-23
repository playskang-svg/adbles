import Link from "next/link";
import { BUSINESS_AREAS, DEAHANIN } from "../../lib/deahanin-data";
import { DeahaninMapSection } from "./components/DeahaninMapSection";

export default function DeahaninHomePage() {
  return (
    <>
      <section className="pv-hero" id="top">
        <video
          className="pv-bg"
          data-pv
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/deahanin/hero.webp"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/deahanin/hero.mp4" type="video/mp4" />
        </video>
        <div className="pv-shade" aria-hidden="true" />
        <div className="pv-in">
          <p className="pv-k">대한인력 주식회사 · 충남 천안</p>
          <h1>
            <span className="ln">
              <span>현장에 꼭 맞는</span>
            </span>
            <span className="ln">
              <span>사람, 끝까지</span>
            </span>
            <span className="ln">
              <span>
                책임지는 <em>관리</em>
              </span>
            </span>
          </h1>
          <p className="pv-lead">
            건설·공공기관·기업의 환경관리와 인력 아웃소싱, 배치 이후 현장 케어까지 맡기세요.
          </p>
          <div className="pv-cta">
            <Link className="btn pri" href="/deahanin/contact">
              인력·환경관리 상담 신청
            </Link>
            <Link className="btn line" href="/deahanin/recruit">
              일자리 찾기
            </Link>
          </div>
          <div className="pv-foot">
            <ul className="pv-facts">
              <li>
                <b>4개 분야</b>
                <span>인력·환경·고용·현장케어</span>
              </li>
              <li>
                <b>신뢰·책임·상생</b>
                <span>운영 핵심 가치</span>
              </li>
              <li>
                <b>천안 성환</b>
                <span>본사 위치</span>
              </li>
              <li>
                <b>성환역 5분</b>
                <span>1번 출구에서 351m</span>
              </li>
            </ul>
            <p className="pv-cue" aria-hidden="true">
              <i />
              SCROLL
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <span className="eye">BUSINESS</span>
          <h2>네 가지 방식으로 운영해요</h2>
          <p className="lead">현장 성격에 맞는 운영 방식을 먼저 같이 정합니다.</p>
          <div className="fld">
            {BUSINESS_AREAS.map((biz) => (
              <div key={biz.slug}>
                <p className="num">{biz.order}</p>
                <h3>
                  <Link href={`/deahanin/business/${biz.slug}`}>{biz.title}</Link>
                </h3>
                <p>{biz.shortDesc}</p>
              </div>
            ))}
          </div>
          <Link className="next" href="/deahanin/business">
            <span>분야별 자세히 보기</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="pv-scene" aria-label="건설현장 운영 장면">
        <div className="pv-stick">
          <div className="pv-frame">
            <video
              data-pv
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/deahanin/manager.webp"
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src="/deahanin/scene-2.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="pv-st">
            <p className="pv-k">현장 운영</p>
            <h2>
              사람을 보내는 데서
              <br />
              끝나지 않습니다
            </h2>
            <p>
              출근 확인, 결원 대응, 안전 안내 기록을 현장 담당이 챙기고 발주처와 끊기지 않게
              소통합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap grid g2" style={{ gap: 44, alignItems: "center" }}>
          <div className="ph" style={{ aspectRatio: "4/3" }}>
            <img
              src="/deahanin/field-signalman.jpg"
              alt="대한인력 깃발을 메고 신호봉으로 차량을 안내하는 건설현장 신호수"
              width={900}
              height={675}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="eye">MANAGEMENT</span>
            <h2>현장마다 담당이 있어요</h2>
            <p className="lead">
              출근 확인, 결원 충원, 안전 교육 기록을 담당이 관리하고 발주처와 정기적으로
              소통합니다.
            </p>
            <ul style={{ paddingLeft: 18, color: "var(--muted)" }}>
              <li>결원 시 대체 인력 신속 연락</li>
              <li>근태·현장 상태 정기 공유</li>
              <li>투입 전 안전 안내 이수 확인</li>
            </ul>
            <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn pri" href="/deahanin/contact">
                상담 신청
              </Link>
              <a className="btn line" href={DEAHANIN.phoneHref} style={{ color: "var(--ink)" }}>
                전화 상담
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <span className="eye">LOCATION</span>
          <h2>오시는 길</h2>
          <p className="lead">{DEAHANIN.stationGuide}. 방문 전 전화 상담으로 미리 연락해 주세요.</p>
          <DeahaninMapSection compact />
        </div>
      </section>
    </>
  );
}
