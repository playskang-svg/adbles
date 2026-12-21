"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_NAME } from "../../lib/site";
import { GROUPWARE_URL, PARTNER_URL, siteMenu } from "../../lib/solutions";

// 모바일 메뉴도 상단 메뉴와 같은 데이터(lib/solutions.ts 의 siteMenu)를 쓴다.
// 같은 페이지를 상단 메뉴와 모바일 메뉴에서 다르게 부르면 검색엔진이 읽는 앵커텍스트가 둘로 쪼개진다.
const quickLinks = [
  { href: "/", label: "홈" },
  { href: "https://web.adbles.com/#contact", label: "무료 상담" },
  { href: "/search", label: "글 검색" },
] as const;

const clean = (href: string) => href.split("?")[0];

// 지금 보고 있는 페이지가 속한 카테고리를 찾아 메뉴를 열 때 펼쳐 둔다.
function groupOf(path: string) {
  if (path.startsWith("/posts/")) return "/blog";
  const hit = siteMenu.find((g) => g.children?.some((c) => !c.external && clean(c.href) === path))
    ?? siteMenu.find((g) => path === g.href || path.startsWith(`${g.href}/`));
  return hit?.href ?? null;
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const [path, setPath] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const openMenu = () => {
    const p = window.location.pathname;
    setPath(p);
    setGroup(groupOf(p));
    setOpen(true);
  };
  const close = () => setOpen(false);
  const ext = (href: string, external?: boolean) => (external || href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});

  return <div className="mobile-menu">
    <button ref={triggerRef} type="button" className="mobile-menu-toggle" aria-label="전체 메뉴 열기" aria-expanded={open} aria-controls="mobile-site-menu" onClick={openMenu}>
      <span/><span/><span/>
    </button>
    {open && <div className="mobile-menu-layer">
      <button className="mobile-menu-backdrop" type="button" aria-label="메뉴 닫기" onClick={close}/>
      <section id="mobile-site-menu" className="mobile-menu-drawer" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
        <header>
          <div><span>{SITE_NAME}</span><strong id="mobile-menu-title">전체 메뉴</strong></div>
          <button ref={closeRef} type="button" className="mobile-menu-close" aria-label="전체 메뉴 닫기" onClick={close}><span aria-hidden="true">×</span></button>
        </header>
        <nav aria-label="모바일 전체 메뉴" className="mm-nav">
          <div className="mm-quick">
            {quickLinks.map((q) => <a key={q.href} href={q.href} onClick={close} aria-current={clean(q.href) === path && q.href === "/" ? "page" : undefined}>{q.label}</a>)}
          </div>
          <ul className="mm-groups">
            {siteMenu.map((g) => {
              const isOpen = group === g.href;
              const id = `mm-${g.href.replace(/\W/g, "") || "home"}`;
              return <li key={g.href} className={`mm-group${isOpen ? " is-open" : ""}`}>
                <button type="button" className="mm-group-toggle" aria-expanded={isOpen} aria-controls={id} onClick={() => setGroup(isOpen ? null : g.href)}>
                  <span><strong>{g.label}</strong><small>{g.desc}</small></span>
                  <i aria-hidden="true"/>
                </button>
                <ul id={id} className="mm-sub" hidden={!isOpen}>
                  {(g.children ?? [{ href: g.href, label: g.label }]).map((c) => {
                    const here = !("external" in c && c.external) && clean(c.href) === path && !c.href.includes("?");
                    return <li key={c.href + c.label} className={"sub" in c && c.sub ? "mm-indent" : undefined}>
                      <a href={c.href} onClick={close} aria-current={here ? "page" : undefined} {...ext(c.href, "external" in c ? c.external : false)}>{c.label}</a>
                    </li>;
                  })}
                </ul>
              </li>;
            })}
          </ul>
        </nav>
        <footer className="mm-foot">
          <a href={GROUPWARE_URL} target="_blank" rel="noopener" onClick={close}>그룹웨어 <span aria-hidden="true">↗</span></a>
          <a href={PARTNER_URL} target="_blank" rel="noopener" onClick={close}>파트너 <span aria-hidden="true">↗</span></a>
          <p>문의 <a href="mailto:contact@adbles.com">contact@adbles.com</a></p>
        </footer>
      </section>
    </div>}
  </div>;
}
