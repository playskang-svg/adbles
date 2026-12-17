"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// 애디 말풍선 타이핑 효과. 말풍선이 화면에 들어오면 글자가 다라락 찍힌다.
// - 원래 글(서버가 그린 것)은 그대로 두고 투명하게만 해서 자리와 줄바꿈을 지킨다.
//   위에 같은 글을 겹쳐 놓고, 아직 안 찍힌 글자는 투명하게 두었다가 한 글자씩 보이게 한다.
//   글 전체가 처음부터 자리를 잡고 있어서 줄이 바뀌며 글자가 튀지 않는다.
// - 자바스크립트가 없거나 '동작 줄이기' 설정이면 처음부터 전체 글이 보인다.
const SPEED = 26;

type Piece = { done: Text; rest: HTMLSpanElement; chars: string[] };

export function MascotTyper() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".mascot-bubble .mascot-text:not([data-typed])"));
    if (!els.length || !("IntersectionObserver" in window)) return;

    const timers = new Set<number>();
    const finishers = new Set<() => void>();
    const later = (fn: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    const type = (el: HTMLElement) => {
      el.dataset.typed = "1";
      const overlay = document.createElement("span");
      overlay.className = "mascot-typed";
      overlay.setAttribute("aria-hidden", "true");
      overlay.inert = true;
      overlay.innerHTML = el.innerHTML;

      const pieces: Piece[] = [];
      const walker = document.createTreeWalker(overlay, NodeFilter.SHOW_TEXT);
      const texts: Text[] = [];
      while (walker.nextNode()) texts.push(walker.currentNode as Text);
      for (const t of texts) {
        if (!t.data.trim()) continue;
        const done = document.createTextNode("");
        const rest = document.createElement("span");
        rest.className = "mt-rest";
        rest.textContent = t.data;
        t.replaceWith(done, rest);
        pieces.push({ done, rest, chars: Array.from(t.data) });
      }
      if (!pieces.length) return;

      el.style.setProperty("--mt-color", getComputedStyle(el).color);
      el.classList.add("is-typing");
      el.appendChild(overlay);

      const finish = () => {
        finishers.delete(finish);
        overlay.remove();
        el.classList.remove("is-typing");
        el.style.removeProperty("--mt-color");
      };
      finishers.add(finish);

      let pi = 0, ci = 0;
      const step = () => {
        if (!overlay.isConnected) return;
        while (pi < pieces.length && ci >= pieces[pi].chars.length) {
          pieces[pi].rest.classList.remove("mt-cur");
          pi++; ci = 0;
        }
        if (pi >= pieces.length) { later(finish, 500); return; }
        const p = pieces[pi];
        const ch = p.chars[ci];
        ci++;
        p.done.data = p.chars.slice(0, ci).join("");
        p.rest.textContent = p.chars.slice(ci).join("");
        p.rest.classList.add("mt-cur");
        const pause = /[.!?]/.test(ch) ? 170 : /[,·]/.test(ch) ? 80 : /\s/.test(ch) ? 12 : SPEED;
        later(step, pause);
      };
      pieces[0].rest.classList.add("mt-cur");
      later(step, 180);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        type(e.target as HTMLElement);
      }
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
      Array.from(finishers).forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
