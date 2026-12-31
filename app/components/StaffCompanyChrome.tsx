"use client";

import { useEffect, useState } from "react";
import { getPhoneHref, type StaffCompany } from "../../lib/staff-companies";
import { StaffNoticePopup } from "./StaffNoticePopup";

export function StaffCompanyChrome({
  company,
  children,
}: {
  company: StaffCompany;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyOn, setStickyOn] = useState(false);

  const phoneHref = getPhoneHref(company.phone);
  const markChar = (company.shortName || company.name).replace(/^\(주\)|^주식회사\s*/, "").trim().slice(0, 1) || "인";

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vs = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-pv]"));
    const sc = Array.from(document.querySelectorAll<HTMLElement>(".pv-scene"));
    if (rm) {
      vs.forEach((v) => {
        v.removeAttribute("autoplay");
        try {
          v.pause();
        } catch {}
      });
      sc.forEach((s) => s.style.setProperty("--p", "1"));
      return;
    }
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) {
              const p = v.play();
              if (p && p.catch) p.catch(() => {});
            } else {
              v.pause();
            }
          });
        },
        { threshold: 0.05 },
      );
      vs.forEach((v) => io?.observe(v));
    }
    const tick = () => {
      const h = window.innerHeight;
      sc.forEach((s) => {
        const r = s.getBoundingClientRect();
        const run = (r.height - h) * 0.75;
        const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
        s.style.setProperty("--p", p.toFixed(3));
      });
      setStickyOn(window.scrollY > 480);
    };
    let q = false;
    const onScroll = () => {
      if (q) return;
      q = true;
      requestAnimationFrame(() => {
        tick();
        q = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", tick);
    tick();
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", tick);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="dh-site">
      <a className="skip" href="#staff-main">
        본문 바로가기
      </a>
      <header className="hd">
        <div className="wrap">
          <a href="#top" className="logo" aria-label={`${company.name} 홈`}>
            <span className="mk" aria-hidden="true">
              {markChar}
            </span>
            <span>
              {company.name}
              <small>
                {company.regionFull} · {company.industryLabel}
              </small>
            </span>
          </a>
          <button
            className="mt"
            type="button"
            aria-controls="staff-gnb"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
          </button>
          <nav className={`gnb${menuOpen ? " open" : ""}`} id="staff-gnb" aria-label="주 메뉴">
            <a href="#top" onClick={closeMenu}>
              홈
            </a>
            <a href="#business" onClick={closeMenu}>
              사업 분야
            </a>
            <a href="#management" onClick={closeMenu}>
              현장 운영
            </a>
            <a href="#location" onClick={closeMenu}>
              오시는 길
            </a>
            <a
              href={company.naverPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              네이버 플레이스
            </a>
            {phoneHref ? (
              <a href={phoneHref} className="cta" onClick={closeMenu}>
                전화 상담
              </a>
            ) : (
              <a
                href={company.naverPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta"
                onClick={closeMenu}
              >
                플레이스 문의
              </a>
            )}
          </nav>
        </div>
      </header>

      <main id="staff-main">{children}</main>

      <footer className="ft">
        <div className="wrap">
          <b style={{ fontSize: 18 }}>{company.name}</b>
          <nav aria-label="바닥 메뉴">
            <a href="#top">홈</a>
            <a href="#business">사업 분야</a>
            <a href="#management">현장 운영</a>
            <a href="#location">오시는 길</a>
            <a href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
              네이버 플레이스
            </a>
            {company.blogUrl ? (
              <a href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                블로그 가기
              </a>
            ) : null}
            {phoneHref ? <a href={phoneHref}>전화 상담</a> : null}
          </nav>
          <p>
            {company.address}
            {company.roadGuide ? ` · ${company.roadGuide}` : ""}
          </p>
          <p>
            {company.name} · {company.regionFull} · {company.industry}
          </p>
          <p style={{ marginTop: 8, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.16)", opacity: 0.95 }}>
            <a
              href="https://adbles.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              사이트 제작 애드블스 adbles.com
            </a>
            {" · "}
            <span>광고·협업·제휴 문의 </span>
            <a
              href="mailto:contact@adbles.com"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              contact@adbles.com
            </a>
          </p>
        </div>
      </footer>

      <div className={`sticky-cta${stickyOn ? " on" : ""}`} role="navigation" aria-label="모바일 빠른 상담">
        {phoneHref ? (
          <a href={phoneHref} className="is-call">
            전화 상담
          </a>
        ) : (
          <a href="#location" className="is-call">
            약도 보기
          </a>
        )}
        <a
          href={company.naverPlaceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="is-consult"
        >
          네이버 플레이스
        </a>
      </div>

      <StaffNoticePopup company={company} />
    </div>
  );
}
