import type { ReactNode } from "react";

// 애드블스 마스코트 '애디'. 글이 길게 이어지는 곳 중간중간에 제스처를 하며 말풍선으로 짚어 준다.
// 그림: public/mascot/addy-<pose>.svg (둥근 알약 몸 + 화면 얼굴, 포즈 6종)
export type MascotPose = "wave" | "point" | "think" | "ok" | "explain" | "cheer";
export const MASCOT_NAME = "애디";
const V = "2";
const src = (pose: MascotPose) => `/mascot/addy-${pose}.svg?v=${V}`;

export function MascotTip({ pose = "point", title, children, side = "left", className = "" }: { pose?: MascotPose; title?: string; children: ReactNode; side?: "left" | "right"; className?: string }) {
  return (
    <aside className={`mascot-tip mascot-${side} ${className}`.trim()}>
      <img className="mascot-img" src={src(pose)} alt="" aria-hidden="true" width="130" height="120" loading="lazy" decoding="async" />
      <div className="mascot-bubble">
        <span className="mascot-name">{MASCOT_NAME}</span>
        {title && <strong>{title}</strong>}
        <div className="mascot-text">{children}</div>
      </div>
    </aside>
  );
}

// 글 본문(HTML)용: 같은 모양을 문자열로 만든다.
export function mascotHtml(pose: MascotPose, text: string, side: "left" | "right" = "left") {
  return `<aside class="mascot-tip mascot-${side}"><img class="mascot-img" src="${src(pose)}" alt="" aria-hidden="true" width="130" height="120" loading="lazy" decoding="async"><div class="mascot-bubble"><span class="mascot-name">${MASCOT_NAME}</span><div class="mascot-text">${text}</div></div></aside>`;
}

// 블로그 글: 한 글에 애디는 한 번만 넣는다.
// 소제목이 4개 이상이면 본문 가운데(세 번째 소제목 앞), 아니면 '자주 묻는 질문' 앞.
export function injectArticleMascots(html: string, solution = false) {
  const faqRe = /<h2[^>]*>\s*자주 묻는 질문\s*<\/h2>/;
  const h2 = [...html.matchAll(/<h2\b[^>]*>[\s\S]*?<\/h2>/g)];
  if (h2.length >= 4 && !faqRe.test(h2[2][0]) && h2[2].index !== undefined) {
    const text = solution
      ? "우리 회사에 맞춰 적용해 보고 싶다면 무료 상담에서 지금 상황을 알려 주세요. 무엇부터 하면 좋을지 정리해 드려요."
      : "잠깐! 여기까지가 핵심이에요. 내 상황에 적용하기 전에 기준일과 조건을 공식 자료에서 한 번 더 확인하세요.";
    return html.slice(0, h2[2].index) + mascotHtml("point", text) + html.slice(h2[2].index);
  }
  const f = html.match(faqRe);
  if (f && f.index !== undefined) return html.slice(0, f.index) + mascotHtml("think", "헷갈리는 부분은 아래 질문에서 한 번 더 짚어 볼게요.", "right") + html.slice(f.index);
  return html;
}
