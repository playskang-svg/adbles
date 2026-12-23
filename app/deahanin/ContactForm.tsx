"use client";

import { useState, type FormEvent } from "react";
import { COMPANY } from "./data";

export function ContactForm({ defaultType = "기업 인력 요청" }: { defaultType?: string }) {
  const [type, setType] = useState(defaultType);
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!name.trim()) return setErr("성함(또는 담당자명)을 입력해 주세요.");
    if (!phone.trim()) return setErr("연락받으실 전화번호를 입력해 주세요.");
    if (!agree) return setErr("개인정보 수집·이용에 동의해 주세요.");
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/deahanin-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type, company, name, phone, message, website }),
      });
      const d = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!r.ok || !d.ok) {
        setErr(d.error || "접수 중 문제가 생겼습니다. 전화(010-7102-4129)로 바로 문의해 주세요.");
        return;
      }
      setDone(true);
      setCompany("");
      setName("");
      setPhone("");
      setMessage("");
      setAgree(false);
    } catch {
      setErr("연결이 불안정합니다. 전화(010-7102-4129)로 바로 문의해 주세요.");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="dh-form">
        <div className="dh-form-ok">
          상담 신청이 정상 접수되었습니다. 담당자가 확인 후 기재해 주신 연락처로 빠르게 회신드리겠습니다.
        </div>
        <p className="dh-form-notice">
          급한 현장 인력 요청은 대표 전화 <a href={COMPANY.phoneHref} style={{ textDecoration: "underline", fontWeight: 700 }}>{COMPANY.phone}</a>으로 바로 연락해 주세요.
        </p>
        <button type="button" className="dh-btn-secondary" onClick={() => setDone(false)}>
          추가 문의 작성
        </button>
      </div>
    );
  }

  return (
    <form className="dh-form" onSubmit={onSubmit} noValidate>
      <div className="dh-field">
        <label htmlFor="dh-type">문의 구분 *</label>
        <select id="dh-type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="기업 인력 요청">기업 · 건설현장 인력 요청</option>
          <option value="환경관리 상담">공공기관 · 사업장 환경관리 상담</option>
          <option value="구직 상담">구직 · 채용 상담 (생산·건설·노무·사무)</option>
          <option value="기타 문의">기타 문의</option>
        </select>
      </div>

      <div className="dh-grid-2">
        <div className="dh-field">
          <label htmlFor="dh-company">회사명 / 현장명 (구직자는 비워도 됩니다)</label>
          <input id="dh-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="예: OO건설 천안 현장" />
        </div>
        <div className="dh-field">
          <label htmlFor="dh-name">담당자명 / 성함 *</label>
          <input id="dh-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" />
        </div>
      </div>

      <div className="dh-field">
        <label htmlFor="dh-phone">연락처 *</label>
        <input id="dh-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="010-0000-0000" />
      </div>

      <div className="dh-field">
        <label htmlFor="dh-msg">문의 내용 (현장 위치, 필요 직종·인원, 희망 시기 등)</label>
        <textarea
          id="dh-msg"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="예: 천안 서북구 현장 신호수 및 보조 인력 투입 가능 여부와 일정 상담 요청드립니다."
        />
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
        aria-hidden="true"
      />

      <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, cursor: "pointer" }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 4 }} />
        <span>상담 접수 및 회신을 위한 개인정보(성함, 연락처, 문의내용) 수집·이용에 동의합니다.</span>
      </label>

      {err && <div className="dh-form-err" role="alert">{err}</div>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <button type="submit" className="dh-btn-primary" disabled={busy}>
          {busy ? "접수 중..." : "상담 신청 보내기 →"}
        </button>
        <a href={COMPANY.phoneHref} className="dh-btn-secondary">
          전화 바로 연결 ({COMPANY.phone})
        </a>
      </div>
    </form>
  );
}
