"use client";

import { useEffect } from "react";

// 화면에 들어오는 카드·섹션에 is-in 을 붙여 아래에서 떠오르게 한다(움직임 줄이기 설정이면 바로 보인다).
export function Reveal({ selector = ".post-card, .hx-reveal" }: { selector?: string }) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("is-in")); return; }
    els.forEach((el, i) => { el.classList.add("reveal-ready"); el.style.setProperty("--reveal-delay", `${(i % 4) * 70}ms`); });
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
  return null;
}
