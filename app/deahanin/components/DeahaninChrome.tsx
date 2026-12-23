"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DEAHANIN } from "../../../lib/deahanin-data";

const MAIN_NAV = [
  { href: "/deahanin", label: "홈" },
  { href: "/deahanin/company", label: "회사소개" },
  { href: "/deahanin/business", label: "사업 분야" },
  { href: "/deahanin/cases", label: "현장사례" },
  { href: "/deahanin/safety", label: "안전관리" },
  { href: "/deahanin/recruit", label: "채용 안내" },
  { href: "/deahanin/location", label: "오시는 길" },
];

export function DeahaninChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/deahanin";
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyOn, setStickyOn] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // 템플릿 pv-js: 스크롤로 펼쳐지는 영상 장면 + 영상 재생/일시정지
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
  }, [pathname]);

  const isCurrent = (href: string) => {
    if (href === "/deahanin") return pathname === "/deahanin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="dh-site">
      <a className="skip" href="#dh-main">
        본문 바로가기
      </a>
      <header className="hd">
        <div className="wrap">
          <Link href="/deahanin" className="logo" aria-label="대한인력 주식회사 홈">
            <span className="mk" aria-hidden="true">
              대
            </span>
            <span>
              대한인력
              <small>인력 아웃소싱 · 환경관리 · 고용 연계</small>
            </span>
          </Link>
          <button
            className="mt"
            type="button"
            aria-controls="gnb"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
          </button>
          <nav className={`gnb${menuOpen ? " open" : ""}`} id="gnb" aria-label="주 메뉴">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <a href={DEAHANIN.phoneHref}>전화 상담</a>
            <Link href="/deahanin/contact" className="cta" aria-current={isCurrent("/deahanin/contact") ? "page" : undefined}>
              상담 신청
            </Link>
          </nav>
        </div>
      </header>

      <main id="dh-main">{children}</main>

      <footer className="ft">
        <div className="wrap">
          <b style={{ fontSize: 18 }}>대한인력 주식회사</b>
          <nav aria-label="바닥 메뉴">
            {MAIN_NAV.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/deahanin/notice">공지사항</Link>
            <Link href="/deahanin/contact">상담 신청</Link>
            <a href={DEAHANIN.phoneHref}>전화 상담</a>
          </nav>
          <p>
            {DEAHANIN.address} · {DEAHANIN.stationGuide}
          </p>
          <p>
            대한인력 주식회사 · 인력공급 · 고용알선 · 환경관리 · 인력 아웃소싱 · 팩스 {DEAHANIN.fax}
          </p>
          <p>신뢰 · 책임 · 상생 — 현장에 꼭 맞는 사람, 끝까지 책임지는 관리.</p>
        </div>
      </footer>

      <div className={`sticky-cta${stickyOn ? " on" : ""}`} role="navigation" aria-label="모바일 빠른 상담">
        <a href={DEAHANIN.phoneHref} className="is-call">
          전화 상담
        </a>
        <Link href="/deahanin/contact" className="is-consult">
          상담 신청
        </Link>
      </div>
    </div>
  );
}
