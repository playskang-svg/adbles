"use client";

// 오른쪽 아래에 늘 떠 있는 'Ai애디' 버튼과 대화창.
// 답변: /api/chat (Claude → Gemini 예비), 담당자와 직접 상담: /api/chat/lead (contact@adbles.com 메일)
// 문구·요금·추천 질문은 lib/chatbot-knowledge.ts 에서 고친다.
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CHATBOT } from "../../lib/chatbot-knowledge";
import { STAFF_COMPANY_SLUGS } from "../../lib/staff-companies";
import { INTERIOR_COMPANY_SLUGS } from "../../lib/interior-companies";
import { MOVING_COMPANY_SLUGS } from "../../lib/moving-companies";
import "./ChatWidget.css";

type Msg = { role: "user" | "assistant"; content: string; contact?: boolean };
const STORE = "adb-chat-v2"; // 인사말·이름을 바꾸면 숫자를 올려 예전 대화가 다시 뜨지 않게 한다
const MASCOT = "/mascot/addy-wave.svg?v=2";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}
const track = (name: string, params: Record<string, unknown> = {}) => {
  try { window.gtag?.("event", name, params); } catch { /* 무시 */ }
};

// 답 속 주소를 누를 수 있게(HTML 을 넣지 않고 React 요소로)
const URL_RE = /(https?:\/\/[^\s)]+|\b(?:web|auto|gw)\.adbles\.com[^\s)]*)/g;
function linkify(text: string): ReactNode[] {
  return text.split(URL_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const clean = part.replace(/[.,]$/, "");
    const tail = part.slice(clean.length);
    const href = clean.startsWith("http") ? clean : `https://${clean}`;
    return <span key={i}><a href={href} target="_blank" rel="noopener">{clean}</a>{tail}</span>;
  });
}

export function ChatWidget() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: CHATBOT.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<"chat" | "lead">("chat");
  const [lead, setLead] = useState({ name: "", contact: "", message: "", agree: false, website: "" });
  const [leadErr, setLeadErr] = useState("");
  const [leadBusy, setLeadBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // 같은 탭에서 페이지를 옮겨도 대화가 이어지게
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
      if (Array.isArray(saved?.msgs) && saved.msgs.length) setMsgs(saved.msgs.slice(-40));
    } catch { /* 무시 */ }
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify({ msgs: msgs.slice(-40) })); } catch { /* 무시 */ }
  }, [msgs]);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy, open, view]);
  // 입력칸 자동 선택은 마우스 쓰는 PC 에서만. 휴대폰은 키패드가 올라오며 화면이 확대·가려져서 하지 않는다.
  useEffect(() => {
    if (!open || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    if (view === "chat") inputRef.current?.focus();
    else nameRef.current?.focus();
  }, [open, view]);

  // 휴대폰: 키패드가 올라오면 보이는 화면(visualViewport) 안에 대화창을 맞춘다.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = panelRef.current;
    if (!open || !vv || !el) return;
    const mq = window.matchMedia("(max-width:560px)");
    const fit = () => {
      if (!mq.matches) {
        el.classList.remove("has-vv");
        return;
      }
      const h = Math.round(Math.min(vv.height, window.innerHeight * 0.88, 680));
      el.style.setProperty("--adb-ph", `${h}px`);
      el.style.setProperty("--adb-pt", `${Math.round(vv.offsetTop + vv.height - h)}px`);
      el.classList.add("has-vv");
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    mq.addEventListener("change", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
      mq.removeEventListener("change", fit);
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const send = async (text: string) => {
    const q = text.trim().slice(0, 600);
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    track("chatbot_message", { page_path: path });
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-16).map(({ role, content }) => ({ role, content })), page: path }),
      });
      const d = (await r.json().catch(() => ({}))) as { reply?: string; error?: string; contact?: boolean };
      const reply = d.reply || d.error || CHATBOT.fallbackMessage;
      setMsgs((m) => [...m, { role: "assistant", content: reply, contact: Boolean(d.contact || !d.reply) }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: CHATBOT.fallbackMessage, contact: true }]);
    } finally {
      setBusy(false);
    }
  };

  const openLead = () => {
    setLeadErr("");
    setView("lead");
    track("chatbot_lead_open", { page_path: path });
  };

  const submitLead = async (e: FormEvent) => {
    e.preventDefault();
    if (leadBusy) return;
    if (!lead.name.trim()) return setLeadErr("성함을 적어 주세요.");
    if (!lead.contact.trim()) return setLeadErr("연락받으실 휴대폰 번호나 이메일을 적어 주세요.");
    if (!lead.agree) return setLeadErr("개인정보 수집·이용에 동의해 주세요.");
    setLeadBusy(true);
    setLeadErr("");
    try {
      const r = await fetch("/api/chat/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, page: path, transcript: msgs.slice(1).slice(-20).map(({ role, content }) => ({ role, content })) }),
      });
      const d = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!r.ok || !d.ok) {
        setLeadErr(d.error || "접수 중 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.");
        return;
      }
      track("generate_lead", { method: "chatbot", page_path: path });
      setMsgs((m) => [...m, { role: "assistant", content: CHATBOT.leadDoneMessage }]);
      setLead({ name: "", contact: "", message: "", agree: false, website: "" });
      setView("chat");
    } catch {
      setLeadErr("연결이 불안정해요. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setLeadBusy(false);
    }
  };

  const firstSeg = path.replace(/^\/+/, "").split("/")[0] || "";
  if (path.startsWith("/admin") || path.startsWith("/deahanin") || path.startsWith("/interior/") || path.startsWith("/moving/") || STAFF_COMPANY_SLUGS.has(firstSeg) || INTERIOR_COMPANY_SLUGS.has(firstSeg) || MOVING_COMPANY_SLUGS.has(firstSeg)) return null;
  const onlyGreeting = msgs.length === 1;

  return (
    <div className="adb-chat">
      {open && (
        <section ref={panelRef} className="adb-chat-panel" role="dialog" aria-modal="false" aria-labelledby="adb-chat-title" id="adb-chat-panel">
          <header className="adb-chat-head">
            <img src={MASCOT} alt="" width="44" height="41" />
            <div className="adb-chat-head-text">
              <strong id="adb-chat-title">{CHATBOT.title}</strong>
              <span>{CHATBOT.subtitle}</span>
            </div>
            <button type="button" className="adb-chat-x" onClick={close} aria-label="대화창 닫기">×</button>
          </header>

          {view === "chat" ? (
            <>
              <div className="adb-chat-list" ref={listRef} aria-live="polite">
                {msgs.map((m, i) => (
                  <div key={i} className={`adb-chat-msg is-${m.role}`}>
                    <p>{m.role === "assistant" ? linkify(m.content) : m.content}</p>
                    {m.role === "assistant" && m.contact && (
                      <button type="button" className="adb-chat-cta" onClick={openLead}>{CHATBOT.directLabel}</button>
                    )}
                  </div>
                ))}
                {onlyGreeting && (
                  <div className="adb-chat-chips">
                    <button type="button" className="is-direct" onClick={openLead}>{CHATBOT.directLabel}</button>
                    {CHATBOT.quickQuestions.map((q) => (
                      <button type="button" key={q} onClick={() => send(q)}>{q}</button>
                    ))}
                  </div>
                )}
                {busy && <div className="adb-chat-msg is-assistant is-typing" aria-label="답을 쓰는 중"><span /><span /><span /></div>}
              </div>
              <form className="adb-chat-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
                <textarea
                  ref={inputRef}
                  value={input}
                  rows={1}
                  maxLength={600}
                  placeholder="궁금한 점을 입력하세요"
                  aria-label="질문 입력"
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                />
                <button type="submit" disabled={busy || !input.trim()} aria-label="보내기">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l.1 6.5L15 12 3.5 13.9z" fill="currentColor" /></svg>
                </button>
              </form>
              <div className="adb-chat-foot">
                <span>AI 답변은 참고용이에요. 개인정보는 대화창에 적지 마세요.</span>
                <button type="button" onClick={openLead}>{CHATBOT.directLabel} →</button>
              </div>
            </>
          ) : (
            <form className="adb-chat-lead" onSubmit={submitLead}>
              <p className="adb-chat-lead-intro">{CHATBOT.leadIntro}</p>
              <label><span>성명 <em>*</em></span>
                <input ref={nameRef} value={lead.name} maxLength={40} required autoComplete="name" placeholder="홍길동" onChange={(e) => setLead({ ...lead, name: e.target.value })} />
              </label>
              <label><span>연락처 <em>*</em></span>
                <input value={lead.contact} maxLength={100} required autoComplete="tel" inputMode="tel" placeholder="010-0000-0000 또는 이메일" onChange={(e) => setLead({ ...lead, contact: e.target.value })} />
              </label>
              <input className="adb-chat-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={lead.website} onChange={(e) => setLead({ ...lead, website: e.target.value })} />
              <label className="adb-chat-agree">
                <input type="checkbox" checked={lead.agree} onChange={(e) => setLead({ ...lead, agree: e.target.checked })} />
                <span>상담 연락을 위해 성명·연락처를 수집·이용하는 데 동의합니다(상담 목적, 1년 보관). <a href="/privacy" target="_blank" rel="noopener">개인정보처리방침</a></span>
              </label>
              {leadErr && <p className="adb-chat-err" role="alert">{leadErr}</p>}
              <div className="adb-chat-lead-btns">
                <button type="button" className="is-ghost" onClick={() => setView("chat")}>대화로 돌아가기</button>
                <button type="submit" disabled={leadBusy}>{leadBusy ? "보내는 중…" : "상담 요청"}</button>
              </div>
            </form>
          )}
        </section>
      )}

      <button
        ref={btnRef}
        type="button"
        className={`adb-chat-fab${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="adb-chat-panel"
        onClick={() => {
          if (open) return close();
          setOpen(true);
          track("chatbot_open", { page_path: path });
        }}
      >
        <span className="adb-chat-fab-face"><img src={MASCOT} alt="" width="40" height="37" /></span>
        <span className="adb-chat-fab-label">{open ? "닫기" : "Ai애디"}</span>
      </button>
    </div>
  );
}
