"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DAHANIN } from "../../../lib/dahanin-data";

const HERO_SLIDES = [
  {
    id: "01",
    tag: "현장 인력 운영",
    title: "건설·산업 현장 맞춤 인력 아웃소싱",
    meta: "생산직 · 건설현장 · 일반노무 · 사무직",
    src: "/dahanin/biz-outsourcing.jpg",
    alt: "안전조끼와 안전모를 착용하고 산업현장에서 업무를 조율하는 한국인 작업자들",
  },
  {
    id: "02",
    tag: "사업장 환경관리",
    title: "공공기관·기업 시설의 체계적인 환경 유지",
    meta: "정기 환경관리 · 위생 · 안전 동선 유지",
    src: "/dahanin/biz-environment.jpg",
    alt: "깔끔한 한국 공공 및 기업 시설 외관과 보행로를 관리하는 환경관리 전문 인력",
  },
  {
    id: "03",
    tag: "안전관리 · 교육",
    title: "작업 전 안전 점검과 현장 책임 케어",
    meta: "보호구 확인 · 현장 순찰 · 발주처 상시 소통",
    src: "/dahanin/safety-briefing.jpg",
    alt: "작업 전 안전 교육과 보호구 점검을 진행하는 현장 인력들",
  },
];

export function DahaninHeroDeck() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string; title: string } | null>(null);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (!zoomImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomImg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomImg]);

  const current = HERO_SLIDES[index];

  return (
    <>
      <div className="dh-hero-visual">
        {/* Left: Wide Dynamic Field Stage */}
        <figure className="dh-hero-stage">
          <div className="dh-hero-media-wrap">
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              loading="eager"
            />
            <button
              type="button"
              className="dh-zoom-btn"
              onClick={() => setZoomImg({ src: current.src, alt: current.alt, title: current.title })}
            >
              크게 보기
            </button>
          </div>
          <figcaption className="dh-hero-caption">
            <span>현장 {current.id}</span>
            <div>
              <b>{current.title}</b>
              <small>{current.meta}</small>
            </div>
          </figcaption>
        </figure>

        {/* Center: Optimal Dedicated Vertical Card for User's Real Daehan Signalman Field Photo */}
        <figure className="dh-hero-portrait">
          <div className="dh-hero-portrait-media">
            <img
              src="/dahanin/field-signalman.webp"
              alt="대한인력 깃발을 메고 신호봉과 안전 장비를 갖춘 건설현장 신호수 실사 사진"
              loading="eager"
            />
            <button
              type="button"
              className="dh-zoom-btn"
              onClick={() =>
                setZoomImg({
                  src: "/dahanin/field-signalman.jpg",
                  alt: "대한인력 깃발을 메고 신호봉과 안전 장비를 갖춘 건설현장 신호수 실사 사진",
                  title: "대한인력 실제 현장 배치 — 건설현장 신호수",
                })
              }
            >
              확대
            </button>
          </div>
          <figcaption>
            <span>실제 현장 배치</span>
            <b>건설현장 신호수 · 안전 동선</b>
            <small>대한인력 소속 현장 인력 운영</small>
          </figcaption>
        </figure>

        {/* Right: Work Axis (Danon Construction inspired) */}
        <aside className="dh-work-axis">
          <h2>현장 운영 안내</h2>
          <p>상담부터 배치 이후의 현장 케어까지 한 책임선으로 연결합니다.</p>
          <div className="dh-work-axis-links">
            <Link href="/dahanin/business">
              <span>01</span>사업분야 확인
            </Link>
            <Link href="/dahanin/safety">
              <span>02</span>안전관리 기준
            </Link>
            <Link href="/dahanin/recruit">
              <span>03</span>구직·채용 안내
            </Link>
            <a href={DAHANIN.phoneHref}>
              <span>04</span>{DAHANIN.phone}
            </a>
          </div>
          <div className="dh-hero-controls">
            <button
              type="button"
              aria-label="이전 현장 사진"
              onClick={() => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="다음 현장 사진"
              onClick={() => setIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            >
              →
            </button>
            <button
              type="button"
              aria-pressed={!playing}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? "사진 정지" : "사진 재생"}
            </button>
          </div>
          <div className="dh-hero-dots">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-current={i === index ? "true" : undefined}
                aria-label={`${s.title} 보기`}
                onClick={() => setIndex(i)}
              >
                {s.id}
              </button>
            ))}
          </div>
        </aside>
      </div>

      {zoomImg && (
        <div className="dh-lightbox" role="dialog" aria-modal="true" aria-label={zoomImg.title} onClick={() => setZoomImg(null)}>
          <div className="dh-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="dh-lightbox-head">
              <h3>{zoomImg.title}</h3>
              <button type="button" onClick={() => setZoomImg(null)}>
                닫기 ×
              </button>
            </div>
            <img src={zoomImg.src} alt={zoomImg.alt} />
          </div>
        </div>
      )}
    </>
  );
}
