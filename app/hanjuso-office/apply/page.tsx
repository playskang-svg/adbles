"use client";

import { useState } from "react";

const input: React.CSSProperties = { width: "100%", padding: "12px 14px", border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16, boxSizing: "border-box" };
const label: React.CSSProperties = { display: "block", fontWeight: 700, margin: "18px 0 8px" };

export default function HanjusoApply() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy"); setMsg("");
    try {
      const r = await fetch("/api/hanjuso-lead", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(f.entries())),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || d.error) throw new Error(d.error || "접수하지 못했습니다.");
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "접수하지 못했습니다. contact@adbles.com으로 메일 주세요.");
    }
  }
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "system-ui, sans-serif", color: "#0f172a", lineHeight: 1.6 }}>
      <p style={{ color: "#1d4ed8", fontWeight: 700 }}>한주소오피스 상담 신청</p>
      <h1 style={{ fontSize: 30, lineHeight: 1.3 }}>우리 회사, 어디서 새는지부터 봅니다</h1>
      <p>회사명·담당자·연락처·이메일 네 가지만 적어 주시면 됩니다. 지금 쓰는 방식과 가장 새는 지점을 적어 주시면, 상담 때 그 지점부터 확인합니다. 웹사이트 기본형 월 29,900원부터, 개발비 0원입니다.</p>
      {state === "done" ? (
        <div style={{ background: "#ecfdf5", border: "1px solid #6ee7b7", borderRadius: 12, padding: 20, marginTop: 24 }}>
          <strong>상담 신청이 접수됐습니다.</strong>
          <p style={{ margin: "8px 0 0" }}>적어 주신 연락처로 가격과 일정을 정리해서 연락드리겠습니다.</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label style={label}>회사명 *</label>
          <input name="company" required style={input} placeholder="예: 한결상사" />
          <label style={label}>담당자 *</label>
          <input name="name" required style={input} placeholder="이름" />
          <label style={label}>연락처 *</label>
          <input name="phone" required inputMode="tel" style={input} placeholder="010-0000-0000" />
          <label style={label}>이메일 *</label>
          <input name="email" type="email" required style={input} placeholder="답장 받을 이메일" />
          <label style={label}>지금 홈페이지·메일·고객관리는 어떻게 하고 계세요?</label>
          <textarea name="current" rows={3} style={input} placeholder="예: 홈페이지는 없고, 메일은 개인 메일, 고객은 엑셀로 관리합니다" />
          <label style={label}>가장 새는 지점</label>
          <select name="leak" style={input} defaultValue="">
            <option value="">고르지 않음</option>
            <option>문의가 묻힌다</option>
            <option>같은 내용을 다시 입력한다</option>
            <option>인수인계가 안 된다</option>
            <option>대표가 없으면 일이 멈춘다</option>
          </select>
          <label style={label}>남길 말</label>
          <textarea name="memo" rows={3} style={input} />
          <input name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} aria-hidden="true" />
          {state === "error" && <p role="alert" style={{ color: "#b91c1c" }}>{msg}</p>}
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 20, fontSize: 15 }}>
            <input type="checkbox" name="privacyAgree" value="yes" required style={{ marginTop: 4, width: 18, height: 18, flex: "0 0 auto" }} />
            <span>개인정보 수집·이용에 동의합니다. (필수) 수집 항목: 회사명·담당자·연락처·이메일과 적어 주신 상담 내용, 이용 목적: 상담 연락과 가격·일정 안내, 보유 기간: 상담 종료 후 1년. 자세한 내용은 <a href="/privacy" target="_blank" rel="noreferrer">개인정보처리방침</a>에서 확인해 주세요.</span>
          </label>
          <button type="submit" disabled={state === "busy"} style={{ marginTop: 24, width: "100%", padding: "14px", background: "#1d4ed8", color: "#fff", border: 0, borderRadius: 10, fontSize: 17, fontWeight: 700, cursor: "pointer" }}>
            {state === "busy" ? "보내는 중입니다…" : "상담 신청 보내기"}
          </button>
          <p style={{ color: "#64748b", fontSize: 14 }}>적어 주신 정보는 상담 연락에만 씁니다.</p>
        </form>
      )}
    </main>
  );
}
