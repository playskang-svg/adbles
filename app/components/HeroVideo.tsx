"use client";

import { useEffect, useRef, useState } from "react";

// 홈 첫 화면 영상. 소리 없이 반복 재생하고, 움직임 줄이기 설정을 켠 사용자에게는 정지 화면(포스터)만 보여 준다.
// 영상: Pexels 무료 라이선스 클립 3개(광고 성과 발표·데이터 회의·마케팅 태블릿)를 13초로 이어 붙임.
// 문구는 꾸밈 없이 평이하게 쓰고, 움직임은 글자 등장 + 오른쪽(모바일은 아래) 모션그래픽으로 준다.
// 모션그래픽: SNS 광고 → 검색 → 문의 → 성과로 이어지는 흐름. 숫자는 넣지 않는다(지어낸 성과처럼 보이지 않게).
// 2026-12-18 사용자 지시: 첫 화면은 장황하게 설명하지 말고 큰 질문 하나로 관심을 끈다.
// 질문 아래 세 줄로 "누가 필요한가 / 무엇을 주나 / 왜 애드블스인가"에만 답한다. 자세한 방법은 아래 섹션(#ai-build)으로.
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
      <HeroFlowGraphic />
      <div className="video-hero-inner">
        <p className="video-hero-kicker vh-in" style={{ ["--d" as string]: "0s" }}>퇴직 후 창업한 5060 사장님께 묻습니다</p>
        <h1 id="video-hero-title" className="vh-question">
          <span className="vh-line vh-in" style={{ ["--d" as string]: ".12s" }}>경력은 충분한데,</span>
          <span className="vh-line vh-in" style={{ ["--d" as string]: ".26s" }}>검색하면 <em className="vh-mark">내 가게가 나오나요?</em></span>
        </h1>
        <dl className="vh-qa vh-in" style={{ ["--d" as string]: ".4s" }}>
          <div><dt>누구에게</dt><dd>경험은 많은데 온라인은 처음인 사장님</dd></div>
          <div><dt>무엇을</dt><dd>검색에 나오는 홈페이지와 문의가 모이는 창구</dd></div>
          <div><dt>왜 애드블스</dt><dd>{siteCount ? `직접 만들어 운영 중인 사이트 ${siteCount}곳` : "직접 만들어 운영 중인 사이트들"} · <span className="nw">첫 진단 무료</span></dd></div>
        </dl>
        {/* 2026-12-17 사용자 지시: 제목 아래 작은 설명 문단·메일 줄은 아래 섹션과 같은 내용이라 삭제, 첫 화면 높이도 줄임 */}
        <div className="video-hero-actions vh-in" style={{ ["--d" as string]: ".55s" }}>
          <a className="btn-primary" href="/contact?service=consult">내 가게 무료 진단 받기</a>
          <a className="video-hero-link" href="#ai-build">직접 만드는 방법 보기 ↓</a>
        </div>
      </div>
    </section>
  );
}

function HeroFlowGraphic() {
  return (
    <svg className="video-hero-fx" viewBox="0 0 560 360" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vfxImg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a5a" />
          <stop offset="1" stopColor="#3fd0c9" />
        </linearGradient>
      </defs>

      {/* 흐름선: 광고 → 검색 → 문의 → 성과 */}
      <path className="vfx-flow" d="M172 104 C 188 104, 184 66, 200 66 M330 92 L330 140 M422 172 C 456 172, 456 196, 456 226" />

      {/* 1. SNS 광고 카드 */}
      <g className="vfx-float vfx-f1">
        <circle className="vfx-ring" cx="92" cy="112" r="70" />
        <circle className="vfx-ring vfx-r2" cx="92" cy="112" r="70" />
        <circle className="vfx-ring vfx-r3" cx="92" cy="112" r="70" />
        <rect x="12" y="18" width="160" height="188" rx="16" className="vfx-card" />
        <circle cx="32" cy="38" r="8" fill="#3fd0c9" />
        <rect x="46" y="34" width="62" height="7" rx="3.5" className="vfx-bar-soft" />
        <rect x="128" y="29" width="34" height="18" rx="9" fill="#ff8a3d" />
        <text x="145" y="42" textAnchor="middle" className="vfx-tag">광고</text>
        <rect x="24" y="56" width="136" height="90" rx="10" fill="url(#vfxImg)" opacity=".85" />
        <path className="vfx-heart" d="M34 168 c-3-6 -12-4 -10 3 c1 4 10 10 10 10 s9-6 10-10 c2-7 -7-9 -10-3z" fill="#ff6b6b" />
        <rect x="54" y="163" width="74" height="7" rx="3.5" className="vfx-bar-soft" />
        <rect x="24" y="184" width="112" height="7" rx="3.5" className="vfx-bar-dim" />
      </g>

      {/* 2. 검색창: 글자가 입력되는 모양 */}
      <g className="vfx-float vfx-f2">
        <rect x="200" y="42" width="300" height="50" rx="25" className="vfx-card" />
        <circle cx="226" cy="66" r="8" className="vfx-stroke" />
        <line x1="232" y1="72" x2="239" y2="79" className="vfx-stroke" />
        <rect x="250" y="62" width="170" height="8" rx="4" className="vfx-type" />
        <rect x="474" y="54" width="2" height="24" className="vfx-caret" />
      </g>

      {/* 3. 문의 알림 */}
      <g className="vfx-float vfx-f3">
        <rect x="218" y="140" width="204" height="64" rx="20" className="vfx-note" />
        <circle cx="250" cy="172" r="15" fill="#ff8a3d" />
        <path className="vfx-check" d="M243 172 l5 5 l9 -10" />
        <rect x="274" y="160" width="104" height="8" rx="4" fill="#173845" opacity=".75" />
        <rect x="274" y="176" width="64" height="8" rx="4" fill="#173845" opacity=".35" />
        <circle className="vfx-dot" cx="388" cy="180" r="3.5" />
        <circle className="vfx-dot vfx-d2" cx="399" cy="180" r="3.5" />
        <circle className="vfx-dot vfx-d3" cx="410" cy="180" r="3.5" />
      </g>

      {/* 4. 성과 그래프 */}
      <g className="vfx-chart">
        <line x1="364" y1="340" x2="552" y2="340" className="vfx-axis" />
        <rect className="vfx-col" x="374" y="300" width="22" height="40" rx="4" />
        <rect className="vfx-col vfx-c2" x="409" y="278" width="22" height="62" rx="4" />
        <rect className="vfx-col vfx-c3" x="444" y="285" width="22" height="55" rx="4" />
        <rect className="vfx-col vfx-c4" x="479" y="255" width="22" height="85" rx="4" />
        <rect className="vfx-col vfx-c5" x="514" y="230" width="22" height="110" rx="4" />
        <path className="vfx-line" d="M385 292 L420 270 L455 277 L490 247 L525 222" />
        <circle r="5" className="vfx-runner">
          <animateMotion dur="4s" repeatCount="indefinite" path="M385 292 L420 270 L455 277 L490 247 L525 222" />
        </circle>
      </g>
    </svg>
  );
}
