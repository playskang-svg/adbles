"use client";

import { useEffect, useState } from "react";
import {
  INTERIOR_SPECIALTY_PRESETS,
  getInteriorPhoneHref,
  type InteriorCompany,
} from "../../lib/interior-companies";
import { InteriorNoticePopup } from "./InteriorNoticePopup";

const BOARD_SAMPLES = [
  { img: "/store-multi-tpl/w1.webp", cat: "주방", title: "주방 싱크대·상판 리모델링 스타일 예시" },
  { img: "/store-multi-tpl/w2.webp", cat: "욕실", title: "욕실 방수·타일 전체 교체 스타일 예시" },
  { img: "/store-multi-tpl/w3.webp", cat: "거실·마감", title: "거실 도배·장판·필름 마감 스타일 예시" },
  { img: "/store-multi-tpl/w4.webp", cat: "부분 시공", title: "부분 보수·설비·목공 현장 시공 예시" },
] as const;

export function StoreMultiInteriorView({
  company,
  faqItems,
}: {
  company: InteriorCompany;
  faqItems: Array<{ q: string; a: string }>;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyOn, setStickyOn] = useState(false);

  const preset = INTERIOR_SPECIALTY_PRESETS[company.specialty] || INTERIOR_SPECIALTY_PRESETS.general;
  const phoneHref = getInteriorPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);
  const markChar = company.name.replace(/^\(주\)|^주식회사\s*/, "").trim().slice(0, 1) || "인";
  const hasCoords = typeof company.lat === "number" && typeof company.lng === "number";
  const osmUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${(company.lng! - 0.006).toFixed(5)}%2C${(company.lat! - 0.004).toFixed(5)}%2C${(company.lng! + 0.006).toFixed(5)}%2C${(company.lat! + 0.004).toFixed(5)}&layer=mapnik&marker=${company.lat!.toFixed(5)}%2C${company.lng!.toFixed(5)}`
    : null;

  useEffect(() => {
    const onScroll = () => setStickyOn(window.scrollY > 460);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sm-site">
      <header className="hd">
        <div className="wrap">
          <a className="logo" href="#top">
            <i aria-hidden="true">{markChar}</i>
            <span>{company.name}</span>
          </a>
          <button
            className="mt"
            type="button"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`gnb${menuOpen ? " open" : ""}`} aria-label="주 메뉴">
            <a href="#top" onClick={closeMenu}>홈</a>
            <a href="#service" onClick={closeMenu}>시공 분야</a>
            <a href="#ba" onClick={closeMenu}>시공 전·후</a>
            <a href="#faq" onClick={closeMenu}>자주 묻는 질문</a>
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
        <section className="sh">
          <div className="t">
            <span className="eyebrow">{company.regionFull} · {preset.label}</span>
            <h1>
              작은 수리도
              <br />
              <mark>현장부터</mark>
              <br />
              꼼꼼히 봅니다
            </h1>
            <p style={{ opacity: 0.85, maxWidth: 460, marginTop: 10 }}>
              {preset.heroLead}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
              {phoneHref ? (
                <a className="btn" href={phoneHref}>전화 상담</a>
              ) : null}
              <a className="btn ghost" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                네이버 플레이스 ↗
              </a>
              {company.blogUrl ? (
                <a className="btn ghost" href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                  블로그 가기 ↗
                </a>
              ) : null}
              {company.instaUrl ? (
                <a className="btn ghost" href={company.instaUrl} target="_blank" rel="noopener noreferrer">
                  인스타그램 ↗
                </a>
              ) : null}
            </div>
            <div className="nums">
              <div><b>{company.regionFull}</b><span>주요 활동 지역</span></div>
              <div><b>{company.industry}</b><span>등록 업종</span></div>
              <div><b>현장 실측</b><span>맞춤 견적 안내</span></div>
            </div>
          </div>
          <img
            src="/store-multi-tpl/hero.webp"
            alt={`${company.name} ${preset.label} 템플릿 예시`}
            width={1000}
            height={1100}
          />
        </section>

        <section className="sec" id="service">
          <div className="wrap">
            <span className="eyebrow">SERVICE</span>
            <h2>{company.name} 주요 시공 분야</h2>
            <p style={{ color: "var(--muted)", maxWidth: 640 }}>{preset.aboutLead}</p>
            <div className="svc-grid" style={{ marginTop: 22 }}>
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

        <section className="sec alt" id="ba">
          <div className="wrap">
            <span className="eyebrow">BEFORE / AFTER</span>
            <h2>바뀐 모습을 확인해 보세요</h2>
            <p style={{ color: "var(--muted)", fontSize: 14 }}>
              템플릿 예시 이미지입니다. 정식 제작 시 {company.name}의 실제 시공 전후 사진으로 교체됩니다.
            </p>
            <div className="ba" style={{ marginTop: 18 }}>
              <figure>
                <img src="/store-multi-tpl/before.webp" alt="시공 전 예시 이미지" width={600} height={450} loading="lazy" />
                <figcaption>시공 전</figcaption>
              </figure>
              <figure>
                <img src="/store-multi-tpl/after.webp" alt="시공 후 예시 이미지" width={600} height={450} loading="lazy" />
                <figcaption>시공 후</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <span className="eyebrow">STYLE EXAMPLES</span>
            <h2>시공 유형 예시</h2>
            <div className="board" style={{ marginTop: 14 }}>
              {BOARD_SAMPLES.map((b) => (
                <a key={b.img} href="#location" className="board-row">
                  <img src={b.img} alt={`${company.name} ${b.title}`} width={240} height={180} loading="lazy" />
                  <span>
                    <small>{b.cat}</small>
                    <br />
                    <b>{b.title}</b>
                  </span>
                  <span className="d" style={{ fontSize: 13, color: "var(--muted)" }}>예시</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt" id="faq">
          <div className="wrap">
            <span className="eyebrow">FAQ</span>
            <h2>{company.name} 자주 묻는 질문</h2>
            <div className="faq" style={{ marginTop: 14 }}>
              {faqItems.map((item, idx) => (
                <details key={item.q} open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="location">
          <div className="wrap">
            <div className="loc-grid">
              <div>
                <span className="eyebrow">LOCATION</span>
                <h2>오시는 길 · 상담 안내</h2>
                <p style={{ color: "var(--muted)" }}>
                  <strong style={{ color: "var(--ink)" }}>{company.name}</strong> ({company.industry})
                  <br />
                  {company.address}
                  {company.roadGuide ? (<><br />{company.roadGuide}</>) : null}
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
                  {phoneHref ? <a className="btn" href={phoneHref}>전화 상담</a> : null}
                  <a className="btn dark" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                    네이버 플레이스 ↗
                  </a>
                  {company.blogUrl ? (
                    <a className="btn ghost" href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                      블로그 가기 ↗
                    </a>
                  ) : null}
                  {company.instaUrl ? (
                    <a className="btn ghost" href={company.instaUrl} target="_blank" rel="noopener noreferrer">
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
                  <div style={{ padding: 28, background: "var(--card)", border: "1px solid var(--line)", color: "var(--muted)" }}>
                    {company.address} — 네이버 플레이스 지도에서 상세 위치를 확인해 주세요.
                  </div>
                )}
              </div>
            </div>

            <div className="cta-band" style={{ marginTop: 48 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 24 }}>{company.name} 현장 상담이 필요하신가요?</h3>
                <p style={{ margin: "6px 0 0", opacity: 0.85 }}>전화 상담 또는 네이버 플레이스에서 상세 위치를 확인하실 수 있습니다.</p>
              </div>
              {phoneHref ? (
                <a className="btn" href={phoneHref}>전화 상담 연결</a>
              ) : (
                <a className="btn" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">플레이스 열기</a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap">
          <p style={{ fontFamily: "var(--disp)", fontSize: 22, marginBottom: 8 }}>{company.name}</p>
          <p style={{ opacity: 0.8 }}>
            {company.name} · {company.regionFull} · {company.industry}
            <br />
            {company.address}{company.roadGuide ? ` (${company.roadGuide})` : ""}
          </p>
          <p style={{ marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,.15)" }}>
            <a href="https://adbles.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              사이트 제작 애드블스 adbles.com
            </a>
            {" · "}
            <span>광고·협업·제휴 문의 </span>
            <a href="mailto:contact@adbles.com" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              contact@adbles.com
            </a>
          </p>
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
