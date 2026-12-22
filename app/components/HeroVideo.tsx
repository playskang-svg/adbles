"use client";

import { useEffect, useRef, useState } from "react";

// 홈 첫 화면 영상. 소리 없이 반복 재생하고, 움직임 줄이기 설정을 켠 사용자에게는 정지 화면(포스터)만 보여 준다.
// 영상: Pexels 무료 라이선스 클립 3개(광고 성과 발표·데이터 회의·마케팅 태블릿)를 13초로 이어 붙임.
// 문구는 꾸밈 없이 평이하게 쓰고, 움직임은 글자 등장 + 오른쪽(모바일은 아래) 모션그래픽으로 준다.
// 모션그래픽: SNS 광고 → 검색 → 문의 → 성과로 이어지는 흐름. 숫자는 넣지 않는다(지어낸 성과처럼 보이지 않게).
// 2026-12-18 사용자 지시: 첫 화면은 장황하게 설명하지 말고 큰 질문 하나로 관심을 끈다.
// 질문 두 개 → 답 한 줄(누구·무엇) → 버튼 → 근거 한 줄(왜 애드블스). 만드는 방법·깃허브 소스는 바로 아래 섹션(#ai-build).
export function HeroVideo({ siteCount }: { siteCount?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    if (media.matches) videoRef.current?.pause();
  }, []);

  return (
    <section className="video-hero" aria-labelledby="video-hero-title">
      <iframe src="https://www.youtube.com/embed/eTS7IhDkrcQ" title="한주소 오피스" style={{position:"relative",zIndex:2,display:"block",width:"100%",aspectRatio:"16/9",maxHeight:"70vh",border:0}} allowFullScreen />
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
      <div className="video-hero-shade vh-shade-strong" aria-hidden="true" />
      <div className="video-hero-inner vh-center">
        <p className="video-hero-kicker vh-in" style={{ ["--d" as string]: "0s" }}>퇴직 후 창업을 준비하는 분께 묻습니다</p>
        {/* 화두 두 개를 차례로 던진다: 첫 질문으로 멈추게 하고, 잠시 뒤 두 번째 질문(밑줄)으로 애드블스가 푸는 문제를 꺼낸다. */}
        <h1 id="video-hero-title" className="vh-question">
          <span className="vh-line vh-in" style={{ ["--d" as string]: ".2s" }}>평생 할 일은<br className="vh-br-m"/> 정하셨습니까?</span>
          <span className="vh-line vh-q2 vh-in" style={{ ["--d" as string]: "1.3s" }}>그런데 그 일을,<br className="vh-br-m"/> <em className="vh-mark">누가 알고 있습니까?</em></span>
        </h1>
        <p className="vh-answer vh-in" style={{ ["--d" as string]: "2.4s" }}>아무도 모르는 일에는 손님이 오지 않습니다.<br/><b>애드블스는 그 일을, 찾는 사람에게 보이게 만듭니다.</b></p>
        <div className="video-hero-actions vh-in" style={{ ["--d" as string]: "2.8s" }}>
          <a className="btn-primary" href="https://web.adbles.com/#contact">무료로 진단받기</a>
          <a className="video-hero-link" href="#ai-build">직접 만드는 방법 보기 ↓</a>
        </div>
        <p className="vh-proof vh-in" style={{ ["--d" as string]: "3s" }}>{siteCount ? `직접 만들어 운영 중인 사이트 ${siteCount}곳` : "직접 만들어 운영 중인 사이트들"} · 첫 진단 무료</p>
      </div>
      <a className="vh-scroll" href="#ai-build" aria-label="만드는 방법으로 내려가기">↓</a>
    </section>
  );
}
