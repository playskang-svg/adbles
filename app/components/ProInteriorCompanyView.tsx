"use client";

import { useEffect, useState } from "react";
import {
  INTERIOR_SPECIALTY_PRESETS,
  INTERIOR_TEMPLATE_MEDIA,
  getInteriorPhoneHref,
  type InteriorCompany,
} from "../../lib/interior-companies";
import { InteriorNoticePopup } from "./InteriorNoticePopup";

const TAB_ITEMS = [
  {
    id: "t1",
    label: "아파트·주거",
    img: "/interior-tpl/work-1.webp",
    meta: "주거 리모델링 시공 예시",
    title: "생활 동선에 맞춘 전체·부분 주거 시공",
    desc: "노후 배관·단열·샷시 점검부터 거실·주방 동선 개선까지 현장 조건에 맞춰 꼼꼼히 시공합니다.",
    points: ["현장 실측 기반 항목별 맞춤 견적", "공정별 자재·마감 사전 협의", "공사 일정 및 마감 체크 공유"],
  },
  {
    id: "t2",
    label: "주방·싱크대",
    img: "/interior-tpl/work-2.webp",
    meta: "주방·수납 시공 예시",
    title: "조리 동선과 수납 효율을 높이는 주방",
    desc: "ㄱ자·ㄷ자·아일랜드 등 구조에 맞는 싱크대·붙박이장·수납 설계를 실측 후 제작합니다.",
    points: ["주방 구조·가전 배치 맞춤 설계", "인조대리석·상판·도어 교체", "후드·수전·배관 마감 점검"],
  },
  {
    id: "t3",
    label: "욕실·타일",
    img: "/interior-tpl/work-3.webp",
    meta: "욕실·타일 시공 예시",
    title: "방수와 마감이 탄탄한 욕실 리모델링",
    desc: "철거 후 방수 공정부터 대형 포세린 타일, 도기·수전 설치까지 기본기에 충실하게 진행합니다.",
    points: ["꼼꼼한 방수 및 구배(물빠짐) 시공", "포세린·세라믹 타일 및 줄눈 마감", "환풍기·젠다이·파티션 맞춤 구성"],
  },
  {
    id: "t4",
    label: "상가·부분시공",
    img: "/interior-tpl/work-5.webp",
    meta: "상가·마감 부분시공 예시",
    title: "매장·오피스 및 도배·필름 부분 공사",
    desc: "상업 공간 신규·리뉴얼 시공과 도배·장판·마루·인테리어 필름·중문 등 부분 공사를 지원합니다.",
    points: ["업종·동선 맞춤형 상가 인테리어", "도배·장판·마루·필름 합리적 부분시공", "오픈·입주 일정에 맞춘 공정 관리"],
  },
] as const;

export function ProInteriorCompanyView({
  company,
  faqItems,
}: {
  company: InteriorCompany;
  faqItems: Array<{ q: string; a: string }>;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyOn, setStickyOn] = useState(false);
  const [baPos, setBaPos] = useState(50);
  const [activeTab, setActiveTab] = useState(0);

  const preset = INTERIOR_SPECIALTY_PRESETS[company.specialty] || INTERIOR_SPECIALTY_PRESETS.general;
  const phoneHref = getInteriorPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);
  const hasCoords = typeof company.lat === "number" && typeof company.lng === "number";
  const osmUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${(company.lng! - 0.006).toFixed(5)}%2C${(company.lat! - 0.004).toFixed(5)}%2C${(company.lng! + 0.006).toFixed(5)}%2C${(company.lat! + 0.004).toFixed(5)}&layer=mapnik&marker=${company.lat!.toFixed(5)}%2C${company.lng!.toFixed(5)}`
    : null;

  useEffect(() => {
    const onScroll = () => setStickyOn(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const tab = TAB_ITEMS[activeTab];

  return (
    <div className="pro-site">
      <header className="hd">
        <div className="wrap">
          <a className="logo" href="#top">
            <b>{company.name}</b>
            <i>{company.region}</i>
          </a>
          <button
            className="burger"
            type="button"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`nav${menuOpen ? " open" : ""}`} aria-label="주요 메뉴">
            <a href="#service" onClick={closeMenu}>전문 분야</a>
            <a href="#case" onClick={closeMenu}>시공 전후</a>
            <a href="#size" onClick={closeMenu}>시공 유형</a>
            <a href="#process" onClick={closeMenu}>진행 과정</a>
            <a href="#location" onClick={closeMenu}>오시는 길</a>
            {phoneHref ? (
              <a href={phoneHref} className="cta" onClick={closeMenu}>전화 상담</a>
            ) : (
              <a href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer" className="cta" onClick={closeMenu}>플레이스 문의</a>
            )}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-top">
              <div>
                <p className="hero-k">{company.name} · {company.regionFull} · {preset.label}</p>
                <h1>
                  {preset.heroTop} <span>{preset.heroAccent}</span>
                  <br />
                  {preset.heroBottom} 시공
                </h1>
              </div>
              <div className="hero-side">
                <p>{preset.heroLead}</p>
                <div className="acts">
                  {phoneHref ? (
                    <a className="btn" href={phoneHref}>전화 상담</a>
                  ) : null}
                  <a className="btn line" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                    네이버 플레이스 ↗
                  </a>
                  {company.blogUrl ? (
                    <a className="btn line" href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                      블로그 가기 ↗
                    </a>
                  ) : null}
                  {company.instaUrl ? (
                    <a className="btn line" href={company.instaUrl} target="_blank" rel="noopener noreferrer">
                      인스타그램 ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="hero-img">
              <img
                src={INTERIOR_TEMPLATE_MEDIA.heroPoster}
                width={1600}
                height={700}
                alt={`${company.name} ${preset.label} 템플릿 예시 이미지`}
              />
              <p className="hero-note">
                <b>{company.name} · {company.regionFull}</b>
                <span>등록 업종: {company.industry} (예시 이미지)</span>
              </p>
            </div>

            <ul className="nums">
              <li><b>{company.regionFull}</b><span>주요 시공 지역</span></li>
              <li><b>{preset.label}</b><span>전문 분야</span></li>
              <li><b>항목별 견적</b><span>현장 실측 후 투명 안내</span></li>
              <li><b>약도 · 플레이스</b><span>하단 지도 및 상담 연결</span></li>
            </ul>
          </div>
        </section>

        <section className="sec" id="service">
          <div className="wrap">
            <div className="sh">
              <div>
                <p className="k">SPECIALTY</p>
                <h2>{company.name} 전문 시공 분야</h2>
              </div>
              <p>{preset.aboutLead}</p>
            </div>
            <div className="svc-grid">
              {preset.services.map((s) => (
                <div key={s.order} className="svc-card">
                  <b>{s.order}</b>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
            {extraKws.length > 0 ? (
              <div className="kw-chips" aria-label="전문 분야 키워드">
                {extraKws.map((kw) => (
                  <span key={kw} className="kw-chip">#{kw}</span>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section className="sec soft" id="case">
          <div className="wrap">
            <div className="sh">
              <div>
                <p className="k">BEFORE / AFTER</p>
                <h2>손잡이를 밀어서 비교해 보세요</h2>
              </div>
              <p>템플릿 예시 이미지입니다. 정식 제작 시 {company.name}의 실제 시공 전후 사진으로 교체됩니다.</p>
            </div>
            <div className="case-main">
              <div className="ba" style={{ ["--pos" as string]: `${baPos}%` }}>
                <img src={INTERIOR_TEMPLATE_MEDIA.afterImg} alt="시공 후 예시 이미지" loading="lazy" />
                <div className="before">
                  <img src={INTERIOR_TEMPLATE_MEDIA.beforeImg} alt="시공 전 예시 이미지" loading="lazy" />
                </div>
                <span className="tag l">시공 전</span>
                <span className="tag r">시공 후</span>
                <div className="line">
                  <span className="knob" aria-hidden="true">↔</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={baPos}
                  onChange={(e) => setBaPos(Number(e.target.value))}
                  aria-label="시공 전후 비교 슬라이더"
                />
              </div>
              <div className="case-info">
                <h3>현장 실측부터 마감까지<br />꼼꼼한 시공 관리</h3>
                <p>철거·방수·전기·목공·마감 등 각 공정의 기본기를 지키고, 진행 상황을 투명하게 안내합니다.</p>
                <p>실제 시공 사진과 후기는 네이버 플레이스{company.blogUrl ? "와 공식 블로그" : ""}에서 확인하실 수 있습니다.</p>
                <div style={{ marginTop: "auto", paddingTop: 12 }}>
                  <a className="btn line" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                    플레이스 사례 보기 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="size">
          <div className="wrap">
            <div className="sh">
              <div>
                <p className="k">BY TYPE</p>
                <h2>공간·유형별 시공 안내</h2>
              </div>
              <p>현장 성격과 예산 범위에 맞춰 전체 리모델링부터 필요한 부분 시공까지 상담합니다.</p>
            </div>
            <div className="tabs" role="tablist" aria-label="시공 유형 선택">
              {TAB_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="tab"
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="panel" role="tabpanel">
              <div className="p-img">
                <img src={tab.img} alt={`${company.name} ${tab.meta}`} loading="lazy" />
              </div>
              <div className="p-txt">
                <p className="meta">{tab.meta}</p>
                <h3>{tab.title}</h3>
                <p>{tab.desc}</p>
                <ul className="points">
                  {tab.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sec soft" id="process">
          <div className="wrap">
            <div className="sh">
              <div>
                <p className="k">PROCESS</p>
                <h2>상담부터 마감 점검까지</h2>
              </div>
              <p>현장 상태 확인 후 공정별 견적과 일정을 안내하고 순서대로 시공합니다.</p>
            </div>
            <ol className="tl">
              <li><span className="when">STEP 01</span><div><h3>전화 상담 · 현장 실측</h3><p>시공 범위와 예산을 확인하고 현장을 방문해 치수와 기초 상태를 점검합니다.</p></div></li>
              <li><span className="when">STEP 02</span><div><h3>자재 협의 · 항목별 견적</h3><p>공간 용도에 맞는 자재와 공정별 견적을 명확하게 안내해 드립니다.</p></div></li>
              <li><span className="when">STEP 03</span><div><h3>공정표 기반 시공</h3><p>철거·설비·목공·타일·도배/필름 등 정해진 순서대로 꼼꼼히 시공합니다.</p></div></li>
              <li><span className="when">STEP 04</span><div><h3>최종 점검 · 사후 안내</h3><p>완공 후 마감 상태를 함께 확인하고 필요한 사후 관리를 안내합니다.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <div className="sh">
              <div>
                <p className="k">FAQ</p>
                <h2>{company.name} 자주 묻는 질문</h2>
              </div>
            </div>
            <div className="faq">
              {faqItems.map((item, idx) => (
                <details key={item.q} open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec soft" id="location">
          <div className="wrap">
            <div className="loc-grid">
              <div>
                <p className="hero-k">LOCATION &amp; CONTACT</p>
                <h2 style={{ fontSize: "clamp(26px, 3.6vw, 40px)", marginBottom: 16 }}>오시는 길 · 상담 안내</h2>
                <p style={{ color: "var(--muted)", fontSize: 15 }}>
                  <strong style={{ color: "var(--ink)" }}>{company.name}</strong> ({company.industry})
                  <br />
                  {company.address}
                  {company.roadGuide ? (<><br />{company.roadGuide}</>) : null}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                  {phoneHref ? <a className="btn" href={phoneHref}>전화 상담</a> : null}
                  <a className="btn line" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                    네이버 플레이스 열기 ↗
                  </a>
                  {company.blogUrl ? (
                    <a className="btn line" href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                      블로그 가기 ↗
                    </a>
                  ) : null}
                  {company.instaUrl ? (
                    <a className="btn line" href={company.instaUrl} target="_blank" rel="noopener noreferrer">
                      인스타그램 ↗
                    </a>
                  ) : null}
                </div>
              </div>
              <div>
                {osmUrl ? (
                  <iframe
                    title={`${company.name} 위치 약도`}
                    src={osmUrl}
                    style={{ width: "100%", aspectRatio: "4 / 3", border: "1px solid var(--line)", borderRadius: 4 }}
                    loading="lazy"
                  />
                ) : (
                  <div style={{ padding: 28, background: "#fff", border: "1px solid var(--line)", color: "var(--muted)" }}>
                    {company.address} — 네이버 플레이스 지도에서 상세 위치를 확인해 주세요.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap">
          <p className="big">{company.name}</p>
          <p>
            {company.name} · {company.regionFull} · {company.industry}
            <br />
            {company.address}{company.roadGuide ? ` (${company.roadGuide})` : ""}
          </p>
          <div className="cols" style={{ marginTop: 22 }}>
            <a href="https://adbles.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              사이트 제작 애드블스 adbles.com
            </a>
            <span>
              광고·협업·제휴 문의{" "}
              <a href="mailto:contact@adbles.com" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                contact@adbles.com
              </a>
            </span>
          </div>
        </div>
      </footer>

      <div className={`sticky-cta${stickyOn ? " on" : ""}`} role="navigation" aria-label="모바일 빠른 상담">
        {phoneHref ? <a href={phoneHref} className="is-call">전화 상담</a> : <a href="#location" className="is-call">약도 보기</a>}
        <a href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer" className="is-place">네이버 플레이스</a>
      </div>

      <InteriorNoticePopup company={company} />
    </div>
  );
}
