"use client";

import { useEffect, useRef, useState } from "react";

// 재경 홈페이지 팝업(PopupLayer)과 같은 동작: 닫기 = 이번 방문만, '7일간 표시하지 않기' = 7일 동안 숨김.
export type PopupDoc = { id: string; emoji: string; title: string; image: string; imageAlt: string; heading: string; lead: string; points: string[]; more: { href: string; label: string }; cta: { href: string; label: string } };

const sessionKey = (id: string) => `adbles-popup-dismissed:${id}`;
const weekKey = (id: string) => `adbles-popup-dismissed-7days:${id}`;
const WEEK = 7 * 24 * 60 * 60 * 1000;

function dismissed(id: string) {
  try {
    if (sessionStorage.getItem(sessionKey(id)) === "1") return true;
    const until = Number(localStorage.getItem(weekKey(id)) || 0);
    if (until && Date.now() < until) return true;
    if (until) localStorage.removeItem(weekKey(id));
  } catch { /* 저장소를 못 쓰면 매번 보여 준다 */ }
  return false;
}

export function SitePopup({ docs }: { docs: PopupDoc[] }) {
  const [queue, setQueue] = useState<PopupDoc[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const current = queue[0];

  useEffect(() => {
    const t = window.setTimeout(() => setQueue(docs.filter(d => !dismissed(d.id))), 700);
    return () => window.clearTimeout(t);
  }, [docs]);

  useEffect(() => {
    if (!current) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  });

  function close() {
    if (!current) return;
    try { sessionStorage.setItem(sessionKey(current.id), "1"); } catch { /* ignore */ }
    setQueue(q => q.slice(1));
  }
  function closeWeek() {
    if (!current) return;
    try { localStorage.setItem(weekKey(current.id), String(Date.now() + WEEK)); } catch { /* ignore */ }
    close();
  }

  if (!current) return null;
  return <div className="site-popup-layer" role="presentation" onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <section className="site-popup-dialog" role="dialog" aria-modal="true" aria-labelledby={`popup-${current.id}`}>
      <header>
        <h2 id={`popup-${current.id}`}><span aria-hidden="true">{current.emoji}</span> {current.title}</h2>
        <button ref={closeRef} type="button" onClick={close} aria-label="팝업 닫기">×</button>
      </header>
      <div className="site-popup-body">
        <a href={current.cta.href} aria-label={current.imageAlt}><img src={current.image} alt={current.imageAlt} width="960" height="540" /></a>
        {current.heading && <h3>{current.heading}</h3>}
        {current.lead && <p>{current.lead}</p>}
        {current.points.some(Boolean) && <ul>{current.points.filter(Boolean).map(p => <li key={p}>{p}</li>)}</ul>}
        {current.more.label && <p className="site-popup-more">자세한 내용은 <a href={current.more.href}>{current.more.label}</a>에서 확인해 주세요.</p>}
      </div>
      <footer>
        <button type="button" className="site-popup-week" onClick={closeWeek}>7일간 표시하지 않기</button>
        <a className="site-popup-cta" href={current.cta.href}>👉 {current.cta.label}</a>
        <div>{queue.length > 1 && <span>다음 안내 {queue.length - 1}개</span>}<button type="button" className="site-popup-close" onClick={close}>닫기</button></div>
      </footer>
    </section>
  </div>;
}
