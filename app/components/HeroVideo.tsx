"use client";

import { useEffect, useRef, useState } from "react";

// 홈 첫 화면 영상. 소리 없이 반복 재생하고, 움직임 줄이기 설정을 켠 사용자에게는 정지 화면(포스터)만 보여 준다.
// 영상: Pexels 무료 라이선스 클립 3개(광고 성과 발표·데이터 회의·마케팅 태블릿)를 13초로 이어 붙임.
const words = ["검색에 걸리는 홈페이지", "문의로 이어지는 광고", "일이 줄어드는 자동화"];

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    if (media.matches) videoRef.current?.pause();
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="video-hero" aria-labelledby="video-hero-title">
      <video
        ref={videoRef}
        className="video-hero-media"
        src="/video/hero.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="video-hero-shade" aria-hidden="true" />
      <div className="video-hero-inner">
        <p className="video-hero-kicker">ADBLES · WEB SOLUTION PARTNER</p>
        <h1 id="video-hero-title">
          사장님 회사에 꼭 맞는<br />
          <span className="video-hero-rotator" aria-live="off">
            {words.map((w, i) => <span key={w} className={i === index ? "is-active" : ""}>{w}</span>)}
          </span>
        </h1>
        <p className="video-hero-lead">
          애드블스는 온라인광고대행, 검색형 홈페이지·맞춤형 그룹웨어, 업무 자동화 컨설팅을
          한 팀에서 연결해 설계합니다. 보이는 것보다 문의와 매출로 이어지는 구조를 만듭니다.
        </p>
        <div className="video-hero-actions">
          <a className="btn-primary" href="/contact?service=consult">무료 상담 요청</a>
          <a className="btn-ghost" href="/solutions">솔루션 살펴보기</a>
        </div>
        <ul className="video-hero-chips" aria-label="주요 서비스">
          <li><a href="/solutions/ads">온라인광고대행</a></li>
          <li><a href="/solutions/homepage">검색형 홈페이지·그룹웨어</a></li>
          <li><a href="/solutions/automation">자동화 컨설팅·AI 챗봇</a></li>
        </ul>
      </div>
    </section>
  );
}
