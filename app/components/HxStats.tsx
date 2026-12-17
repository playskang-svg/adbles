"use client";

import { useEffect, useRef, useState } from "react";

// 핵심 가치 아래 수치 카운터. 화면에 들어오면 0 에서 목표값까지 올라간다(움직임 줄이기 설정이면 바로 최종값).
// 수치는 서버에서 실제 데이터로 계산해 넘긴다(지어낸 숫자 금지).
export type HxStat = { value: number; suffix?: string; label: string; note?: string };

// 서버 HTML 에는 최종값을 그대로 넣는다(검색엔진·JS 꺼진 화면).
// 2026-12-17: 미리 0 으로 되돌려 두면 스크롤 감지가 안 되는 환경(캐평·일부 브라우저)에서 0 으로 멈춰 보여서,
// 최종값을 보여 주다가 화면에 들어오는 순간에만 올라가는 움직임을 넣는다. 움직임이 멈춰도 최종값으로 끝난다.
function useCountUp(target: number, run: boolean | null, duration = 1600) {
  const [n, setN] = useState(target);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    let raf = 0; const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = window.setTimeout(() => setN(target), duration + 600);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(done); };
  }, [target, run, duration]);
  return n;
}

function Stat({ s, run, i }: { s: HxStat; run: boolean | null; i: number }) {
  const n = useCountUp(s.value, run, 1400 + i * 200);
  return (
    <div className="hx-stat">
      <strong><span className="hx-stat-num">{n.toLocaleString("ko-KR")}</span>{s.suffix && <small>{s.suffix}</small>}</strong>
      <b>{s.label}</b>
      {s.note && <p>{s.note}</p>}
    </div>
  );
}

export function HxStats({ stats }: { stats: HxStat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState<boolean | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="hx-stats" ref={ref}>
      {stats.map((s, i) => <Stat key={s.label} s={s} run={run} i={i} />)}
    </div>
  );
}
