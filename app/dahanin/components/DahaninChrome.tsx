"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DAHANIN } from "../../../lib/dahanin-data";

const MAIN_NAV = [
  { href: "/dahanin/company", label: "회사소개" },
  { href: "/dahanin/business", label: "사업분야" },
  { href: "/dahanin/cases", label: "현장사례" },
  { href: "/dahanin/safety", label: "안전관리" },
  { href: "/dahanin/recruit", label: "채용안내" },
  { href: "/dahanin/location", label: "오시는 길" },
];

export function DahaninChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/dahanin";
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Scroll reveal observer for all .dh-reveal elements
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".dh-reveal"));
    if (!els.length) return;
    if (paused || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, paused]);

  const isCurrent = (href: string) => {
    if (href === "/dahanin") return pathname === "/dahanin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className={`dh-site${paused ? " dh-paused" : ""}`}>
      <a className="dh-skip" href="#dh-main">
        본문 바로가기
      </a>

      <header className="dh-header">
        <div className="dh-shell dh-nav">
          <Link href="/dahanin" className="dh-brand" aria-label="대한인력 주식회사 홈">
            <span className="dh-brand-mark" aria-hidden="true">
              대
            </span>
            <span className="dh-brand-text">
              <strong>대한인력</strong>
              <small>DAEHAN MANPOWER</small>
            </span>
          </Link>

          <nav className="dh-nav-links" aria-label="주요 메뉴">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/dahanin/contact" className="dh-nav-cta">
            상담 신청
          </Link>

          <a href={DAHANIN.phoneHref} className="dh-nav-phone">
            {DAHANIN.phone}
          </a>

          <button
            type="button"
            className="dh-nav-btn"
            aria-pressed={paused}
            aria-label={paused ? "화면 움직임 재생" : "화면 움직임 정지"}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? "재생" : "정지"}
          </button>

          <button
            type="button"
            className="dh-nav-btn"
            aria-expanded={menuOpen}
            aria-controls="dh-drawer"
            onClick={() => setMenuOpen(true)}
          >
            메뉴 ＋
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav id="dh-drawer" className="dh-drawer" aria-label="전체 페이지 안내">
          <div className="dh-shell">
            <div className="dh-drawer-head">
              <Link href="/dahanin" className="dh-brand">
                <span className="dh-brand-mark" aria-hidden="true">
                  대
                </span>
                <span className="dh-brand-text">
                  <strong>대한인력 주식회사</strong>
                  <small>충남 천안 인력공급 · 환경관리</small>
                </span>
              </Link>
              <button type="button" onClick={() => setMenuOpen(false)}>
                닫기 ×
              </button>
            </div>

            <div className="dh-drawer-grid">
              <div className="dh-drawer-col">
                <h3>회사소개</h3>
                <Link href="/dahanin/company" aria-current={isCurrent("/dahanin/company") ? "page" : undefined}>
                  회사소개 · 핵심가치
                </Link>
                <Link href="/dahanin/location" aria-current={isCurrent("/dahanin/location") ? "page" : undefined}>
                  오시는 길 (성환역 도보 5분)
                </Link>
              </div>
              <div className="dh-drawer-col">
                <h3>사업분야</h3>
                <Link href="/dahanin/business" aria-current={pathname === "/dahanin/business" ? "page" : undefined}>
                  사업분야 전체
                </Link>
                <Link href="/dahanin/business/outsourcing">인력 아웃소싱</Link>
                <Link href="/dahanin/business/environment">환경관리</Link>
                <Link href="/dahanin/business/employment">고용 연계</Link>
                <Link href="/dahanin/business/field-care">현장 케어</Link>
              </div>
              <div className="dh-drawer-col">
                <h3>현장 · 안전</h3>
                <Link href="/dahanin/cases" aria-current={isCurrent("/dahanin/cases") ? "page" : undefined}>
                  현장 운영 사례
                </Link>
                <Link href="/dahanin/safety" aria-current={isCurrent("/dahanin/safety") ? "page" : undefined}>
                  안전관리 · 교육
                </Link>
              </div>
              <div className="dh-drawer-col">
                <h3>상담 · 채용</h3>
                <Link href="/dahanin/contact" aria-current={isCurrent("/dahanin/contact") ? "page" : undefined}>
                  인력·환경관리 상담 신청
                </Link>
                <Link href="/dahanin/recruit" aria-current={isCurrent("/dahanin/recruit") ? "page" : undefined}>
                  채용 안내 (구직 상담)
                </Link>
                <Link href="/dahanin/notice" aria-current={isCurrent("/dahanin/notice") ? "page" : undefined}>
                  공지사항
                </Link>
                <a href={DAHANIN.phoneHref}>전화 상담 {DAHANIN.phone}</a>
              </div>
            </div>
          </div>
        </nav>
      )}

      <main id="dh-main" className="dh-main">
        {children}
      </main>

      <footer className="dh-footer">
        <div className="dh-shell dh-footer-main">
          <div className="dh-footer-lead">
            <p>신뢰 · 책임 · 상생</p>
            <h2>
              현장에 꼭 맞는 사람,
              <br />
              끝까지 책임지는 관리.
            </h2>
            <Link href="/dahanin/contact">
              인력·환경관리 상담 시작 <span>↗</span>
            </Link>
          </div>

          <div className="dh-footer-directory">
            <div>
              <b>사업분야</b>
              <Link href="/dahanin/business">사업분야 전체</Link>
              <Link href="/dahanin/business/outsourcing">인력 아웃소싱</Link>
              <Link href="/dahanin/business/environment">환경관리</Link>
              <Link href="/dahanin/business/employment">고용 연계</Link>
              <Link href="/dahanin/business/field-care">현장 케어</Link>
            </div>
            <div>
              <b>회사 · 현장</b>
              <Link href="/dahanin/company">회사소개</Link>
              <Link href="/dahanin/cases">현장 운영 사례</Link>
              <Link href="/dahanin/safety">안전관리 · 교육</Link>
              <Link href="/dahanin/location">오시는 길</Link>
            </div>
            <div>
              <b>상담 · 연락처</b>
              <Link href="/dahanin/contact">상담 신청</Link>
              <Link href="/dahanin/recruit">채용 안내</Link>
              <Link href="/dahanin/notice">공지사항</Link>
              <a href={DAHANIN.phoneHref}>대표전화 {DAHANIN.phone}</a>
              <span>팩스 {DAHANIN.fax}</span>
            </div>
          </div>
        </div>

        <div className="dh-shell dh-footer-bottom">
          <p>
            {DAHANIN.name} · {DAHANIN.address} (우 {DAHANIN.postalCode}) · {DAHANIN.stationGuide}
          </p>
          <p>© {new Date().getFullYear()} {DAHANIN.name}. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Call & Consult Bar */}
      <div className="dh-mobile-bar" role="region" aria-label="빠른 연락 및 상담">
        <a href={DAHANIN.phoneHref} className="is-call">
          전화 상담
        </a>
        <Link href="/dahanin/contact" className="is-consult">
          상담 신청 ↗
        </Link>
      </div>
    </div>
  );
}
