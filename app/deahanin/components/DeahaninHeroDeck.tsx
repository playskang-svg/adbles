"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEAHANIN } from "../../../lib/deahanin-data";

const HERO_SLIDES = [
  {
    id: "01",
    tag: "현장 인력 운영",
    title: "건설·산업 현장 맞춤 인력 아웃소싱",
    meta: "생산직 · 건설현장 · 일반노무 · 사무직",
    src: "/deahanin/biz-outsourcing.jpg",
    alt: "안전조끼와 안전모를 착용하고 산업현장에서 업무를 조율하는 한국인 작업자들",
  },
  {
    id: "02",
    tag: "사업장 환경관리",
    title: "공공기관·기업 시설의 체계적인 환경 유지",
    meta: "정기 환경관리 · 위생 · 안전 동선 유지",
    src: "/deahanin/biz-environment.jpg",
    alt: "깔끔한 한국 공공 및 기업 시설 외관과 보행로를 관리하는 환경관리 전문 인력",
  },
  {
    id: "03",
    tag: "안전관리 · 교육",
    title: "작업 전 안전 점검과 현장 책임 케어",
    meta: "보호구 확인 · 현장 순찰 · 발주처 상시 소통",
    src: "/deahanin/safety-briefing.jpg",
    alt: "작업 전 안전 교육과 보호구 점검을 진행하는 현장 인력들",
  },
];

export function DeahaninHeroDeck() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, []);

  const current = HERO_SLIDES[index];

  return (
    <div className="dh-hero-visual">
      <figure className="dh-hero-stage">
        <div className="dh-hero-media-wrap">
          {HERO_SLIDES.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={i === index ? slide.alt : ""}
              aria-hidden={i !== index}
              loading={i === 0 ? "eager" : "lazy"}
              className={i === index ? "is-active" : undefined}
            />
          ))}
          <span className="dh-hero-stage-tag">{current.tag}</span>
        </div>
        <figcaption className="dh-hero-caption">
          <span>현장 {current.id}</span>
          <div>
            <b>{current.title}</b>
            <small>{current.meta}</small>
          </div>
        </figcaption>
      </figure>

      <figure className="dh-hero-portrait">
        <div className="dh-hero-portrait-media">
          <video
            src="/deahanin/hero-signalman.mp4"
            poster="/deahanin/field-signalman.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="대한인력 깃발을 메고 신호봉과 안전 장비를 갖춘 건설현장 신호수 현장 영상"
          />
        </div>
        <figcaption>
          <span>실제 현장 배치</span>
          <b>건설현장 신호수 · 안전 동선</b>
          <small>대한인력 소속 현장 인력 운영</small>
        </figcaption>
      </figure>

      <aside className="dh-work-axis">
        <h2>현장 운영 안내</h2>
        <p>상담부터 배치 이후의 현장 케어까지 한 책임선으로 연결합니다.</p>
        <div className="dh-work-axis-links">
          <Link href="/deahanin/business">
            <span>01</span>사업분야 확인
          </Link>
          <Link href="/deahanin/safety">
            <span>02</span>안전관리 기준
          </Link>
          <Link href="/deahanin/recruit">
            <span>03</span>구직·채용 안내
          </Link>
          <a href={DEAHANIN.phoneHref}>
            <span>04</span>{DEAHANIN.phone}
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
  );
}
