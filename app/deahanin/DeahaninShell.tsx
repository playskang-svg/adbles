"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { COMPANY, NAV_ITEMS } from "./data";

export function DeahaninShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/deahanin";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="dh-root">
      <a className="dh-skip" href="#deahanin-main">본문 바로가기</a>

      <header className="dh-header">
        <div className="dh-shell dh-nav-row">
          <Link href="/deahanin" className="dh-brand" aria-label="대한인력 주식회사 홈">
            <span className="dh-brand-mark" aria-hidden="true">大</span>
            <span>
              대한인력 주식회사
              <small>현장 인력 · 환경관리 파트너</small>
            </span>
          </Link>

          <nav className="dh-nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="dh-header-actions">
            <a className="dh-header-tel" href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            <Link className="dh-header-cta" href="/deahanin/contact">상담 신청</Link>
            <button
              type="button"
              className="dh-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="dh-mobile-drawer"
              onClick={() => setMenuOpen(true)}
            >
              메뉴
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="dh-mobile-drawer" className="dh-drawer" role="dialog" aria-modal="true" aria-label="전체 메뉴">
          <div>
            <div className="dh-drawer-head">
              <strong>대한인력 주식회사</strong>
              <button type="button" className="dh-drawer-close" onClick={() => setMenuOpen(false)}>닫기 ×</button>
            </div>
            <nav className="dh-drawer-links" aria-label="모바일 전체 메뉴">
              <Link href="/deahanin" onClick={() => setMenuOpen(false)}>홈 <span>→</span></Link>
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label} <span>→</span>
                </Link>
              ))}
              <Link href="/deahanin/contact" onClick={() => setMenuOpen(false)}>상담 신청 <span>→</span></Link>
            </nav>
          </div>
          <div className="dh-drawer-foot">
            <a className="dh-btn-yellow" href={COMPANY.phoneHref}>전화 상담 {COMPANY.phone}</a>
            <Link className="dh-btn-outline" href="/deahanin/contact" onClick={() => setMenuOpen(false)}>인력·환경관리 상담 신청</Link>
          </div>
        </div>
      )}

      <main id="deahanin-main">{children}</main>

      <footer className="dh-footer">
        <div className="dh-shell">
          <div className="dh-footer-grid">
            <div>
              <strong style={{ color: "#fff", fontSize: 18, display: "block", marginBottom: 10 }}>
                {COMPANY.name}
              </strong>
              <p style={{ fontSize: 14, margin: "0 0 12px", maxWidth: 340 }}>
                {COMPANY.lead}
              </p>
              <p style={{ fontSize: 13, margin: 0, color: "rgba(247,246,242,0.72)" }}>
                {COMPANY.address} ({COMPANY.zip})<br />
                {COMPANY.stationNote}
              </p>
            </div>

            <div>
              <h3>사업분야</h3>
              <ul>
                <li><Link href="/deahanin/business#outsourcing">인력 아웃소싱</Link></li>
                <li><Link href="/deahanin/business#environment">환경관리</Link></li>
                <li><Link href="/deahanin/business#employment">고용 연계</Link></li>
                <li><Link href="/deahanin/business#field-care">현장 케어</Link></li>
              </ul>
            </div>

            <div>
              <h3>회사·지원</h3>
              <ul>
                <li><Link href="/deahanin/company">회사소개</Link></li>
                <li><Link href="/deahanin/cases">현장 운영 사례</Link></li>
                <li><Link href="/deahanin/safety">안전관리 · 교육</Link></li>
                <li><Link href="/deahanin/recruit">채용 안내</Link></li>
                <li><Link href="/deahanin/location">오시는 길</Link></li>
              </ul>
            </div>

            <div>
              <h3>상담·연락처</h3>
              <ul>
                <li><a href={COMPANY.phoneHref}>전화: {COMPANY.phone}</a></li>
                <li>팩스: {COMPANY.fax}</li>
                <li><Link href="/deahanin/contact">온라인 상담 신청 →</Link></li>
                <li>
                  <a href={COMPANY.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                    네이버 업체 페이지 ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="dh-footer-bottom">
            <span>{COMPANY.name} · {COMPANY.industry}</span>
            <span>© 2026 대한인력 주식회사. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <div className="dh-mobile-bar" role="navigation" aria-label="모바일 빠른 상담">
        <a className="dh-mb-tel" href={COMPANY.phoneHref}>전화 {COMPANY.phone}</a>
        <Link className="dh-mb-cta" href="/deahanin/contact">상담 신청</Link>
      </div>
    </div>
  );
}
