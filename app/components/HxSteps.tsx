"use client";

import { useEffect, useRef } from "react";

// 홈 '진행 순서'. 좁은 화면(세로로 쌓일 때)에서는 단계마다 점이 선 위 자기 위치(1단계=왼쪽 끝 … 마지막=오른쪽 끝)로
// 화면에 들어올 때 미끄러져 이동하고, 지나온 선은 밝게 채운다. 넓은 화면은 한 줄 위에 점이 단계별로 놓인다.
export function HxSteps({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    const items = Array.from(ol.querySelectorAll("li"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((li) => li.classList.add("is-in"));
      return;
    }
    ol.classList.add("js-steps");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.55 },
    );
    items.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="hx-steps" ref={ref}>
      {steps.map((s, i) => (
        <li key={s.title} style={{ ["--p" as string]: steps.length > 1 ? i / (steps.length - 1) : 0 }}>
          <span>STEP {String(i + 1).padStart(2, "0")}</span>
          <b>{s.title}</b>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
