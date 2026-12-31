"use client";

import { useEffect, useState } from "react";
import { getInteriorPhoneHref, type InteriorCompany } from "../../lib/interior-companies";
import { InteriorNoticePopup } from "./InteriorNoticePopup";

export function InteriorCompanyChrome({
  company,
  children,
}: {
  company: InteriorCompany;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyOn, setStickyOn] = useState(false);
  const phoneHref = getInteriorPhoneHref(company.phone);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1) Hero video autoplay
    document.querySelectorAll<HTMLVideoElement>(".pi-site video[data-hero]").forEach((v) => {
      if (rm) {
        v.removeAttribute("autoplay");
        v.pause();
      } else {
        const p = v.play();
        if (p) p.catch(() => {});
      }
    });

    // 2) Horizontal scroll Works
    const hs = document.querySelector<HTMLElement>(".pi-site [data-hs]");
    const onHsScroll = () => {
      if (!hs) return;
      const tr = hs.querySelector<HTMLElement>(".track");
      if (!tr) return;
      if (rm || window.innerWidth < 760) {
        hs.classList.add("static");
        tr.style.transform = "";
        return;
      }
      hs.classList.remove("static");
      const r = hs.getBoundingClientRect();
      const h = hs.offsetHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, -r.top / h)) : 0;
      const maxX = Math.max(0, tr.scrollWidth - window.innerWidth + 48);
      tr.style.transform = `translateX(${-p * maxX}px)`;
    };

    // 3) Before / After slider
    const baInputs: Array<{ el: HTMLInputElement; fn: () => void }> = [];
    document.querySelectorAll<HTMLElement>(".pi-site .ba").forEach((b) => {
      const inp = b.querySelector<HTMLInputElement>("input[type=range]");
      if (!inp) return;
      const fn = () => b.style.setProperty("--p", `${inp.value}%`);
      inp.addEventListener("input", fn);
      baInputs.push({ el: inp, fn });
    });

    // 4) Process scroll scrub
    const scrub = document.querySelector<HTMLElement>(".pi-site [data-scrub]");
    const scrubVideo = scrub?.querySelector<HTMLVideoElement>("video") || null;
    const steps = scrub ? Array.from(scrub.querySelectorAll<HTMLElement>("[data-step]")) : [];
    const bar = scrub?.querySelector<HTMLElement>(".prog i") || null;
    let videoReady = false;
    const onMeta = () => {
      videoReady = true;
      onScrub();
    };
    if (scrub && (rm || !scrubVideo || window.innerWidth < 760)) {
      scrub.classList.add("static");
      steps.forEach((s) => s.classList.add("on"));
    } else if (scrubVideo) {
      scrubVideo.muted = true;
      scrubVideo.addEventListener("loadedmetadata", onMeta);
      scrubVideo.load();
    }

    const onScrub = () => {
      if (!scrub || scrub.classList.contains("static")) return;
      const r = scrub.getBoundingClientRect();
      const h = scrub.offsetHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, -r.top / h)) : 0;
      if (videoReady && scrubVideo && scrubVideo.duration) {
        const t = p * Math.max(0, scrubVideo.duration - 0.05);
        if (Math.abs(t - scrubVideo.currentTime) > 0.04) scrubVideo.currentTime = t;
      }
      const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
      steps.forEach((s, k) => s.classList.toggle("on", k === idx));
      if (bar) bar.style.transform = `scaleX(${p})`;
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        onHsScroll();
        onScrub();
        setStickyOn(window.scrollY > 480);
        queued = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrubVideo) scrubVideo.removeEventListener("loadedmetadata", onMeta);
      baInputs.forEach(({ el, fn }) => el.removeEventListener("input", fn));
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="pi-site">
      <a className="skip" href="#interior-main">
        본문 바로가기
      </a>
      <header className="hd">
        <a className="logo" href="#top" aria-label={`${company.name} 홈`}>
          <span>{company.name}</span>
          <i>{company.region}</i>
        </a>
        <button
          className="burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="pi-nav"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <i />
          <i />
          <i />
        </button>
        <nav id="pi-nav" className={`pi-nav${menuOpen ? " open" : ""}`} aria-label="주 메뉴">
          <a href="#work" onClick={closeMenu}>
            시공 스타일
          </a>
          <a href="#ba" onClick={closeMenu}>
            전후 비교
          </a>
          <a href="#process" onClick={closeMenu}>
            진행 과정
          </a>
          <a href="#service" onClick={closeMenu}>
            전문 분야
          </a>
          <a href="#location" onClick={closeMenu}>
            오시는 길
          </a>
          {phoneHref ? (
            <a className="cta" href={phoneHref} onClick={closeMenu}>
              전화 상담
            </a>
          ) : (
            <a
              className="cta"
              href={company.naverPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              플레이스 문의
            </a>
          )}
        </nav>
      </header>

      <main id="interior-main">{children}</main>

      <footer className="ft">
        <div className="wrap">
          <p className="big">
            {company.name} <span className="it">interior</span>
          </p>
          <nav aria-label="바닥 메뉴">
            <a href="#top">홈</a>
            <a href="#work">시공 스타일</a>
            <a href="#process">진행 과정</a>
            <a href="#service">전문 분야</a>
            <a href="#location">오시는 길</a>
            <a href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
              네이버 플레이스 ↗
            </a>
            {company.blogUrl ? (
              <a href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                블로그 가기 ↗
              </a>
            ) : null}
            {company.instaUrl ? (
              <a href={company.instaUrl} target="_blank" rel="noopener noreferrer">
                인스타그램 ↗
              </a>
            ) : null}
            {phoneHref ? <a href={phoneHref}>전화 상담</a> : null}
          </nav>
          <p style={{ marginTop: 18 }}>
            {company.name} · {company.regionFull} · {company.industry}
            <br />
            {company.address}
            {company.roadGuide ? ` (${company.roadGuide})` : ""}
            <br />
            본 페이지의 사진·영상은 템플릿 예시 소재이며, 실제 포트폴리오는 네이버 플레이스·블로그에서 확인하실 수 있습니다.
          </p>
          <p style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line)", color: "var(--ink)" }}>
            <a
              href="https://adbles.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 600 }}
            >
              사이트 제작 애드블스 adbles.com
            </a>
            {" · "}
            <span>광고·협업·제휴 문의 </span>
            <a
              href="mailto:contact@adbles.com"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 600 }}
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
          className="is-place"
        >
          네이버 플레이스
        </a>
      </div>

      <InteriorNoticePopup company={company} />
    </div>
  );
}
