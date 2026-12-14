"use client";

export const BIZHELP_STARTUP_CTA_URL =
  "https://m.bizhelp.kr/?utm_source=adbles&utm_medium=cta&utm_campaign=retire_startup#contact";

type GtagFn = (
  command: "event",
  eventName: string,
  params: Record<string, string>,
) => void;

function trackCtaClick(location: string, label: string, slug?: string) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", "cta_click", {
    event_category: "monetization",
    event_label: label,
    cta_location: location,
    utm_source: "adbles",
    utm_medium: "cta",
    utm_campaign: "retire_startup",
    ...(slug ? { post_slug: slug } : {}),
  });
}

export function ArticleStartupCta({ slug }: { slug: string }) {
  return (
    <aside className="startup-cta-box" aria-label="홈페이지 제작 상담 안내">
      <p className="startup-cta-kicker">비즈헬프 웹솔루션 · 자사 서비스 안내</p>
      <h2>퇴직 후 창업, 홈페이지부터 막막하다면</h2>
      <p>
        업종별 템플릿을 고르고 상담만 남겨 주시면 범위와 일정을 정리해 연락드립니다.
      </p>
      <a
        className="startup-cta-btn"
        href={BIZHELP_STARTUP_CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick("article_bottom", "m_bizhelp_article_cta", slug)}
      >
        무료 상담 신청하기 →
      </a>
    </aside>
  );
}

export function CalculatorConsultButton({ tool }: { tool: string }) {
  return (
    <div className="calc-consult-wrap">
      <a
        className="calc-consult-btn"
        href={BIZHELP_STARTUP_CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick(tool, "m_bizhelp_calc_cta")}
      >
        퇴직 후 창업, 홈페이지부터 막막하다면 →
      </a>
    </div>
  );
}
