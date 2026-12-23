"use client";

import { useState, type FormEvent } from "react";
import { DEAHANIN } from "../../../lib/deahanin-data";

const INQUIRY_TYPES = [
  {
    value: "인력 아웃소싱",
    title: "인력 아웃소싱",
    desc: "생산직·건설현장·일반노무·사무직 인력 요청",
  },
  {
    value: "환경관리",
    title: "환경관리",
    desc: "공공기관·기업 사업장 환경 유지 관리 상담",
  },
  {
    value: "고용 연계·현장 케어",
    title: "고용 연계 · 현장 케어",
    desc: "장기 인력 운영 및 현장 관리 파트너십 문의",
  },
  {
    value: "구직·채용 상담",
    title: "구직 · 채용 상담",
    desc: "건설·생산·환경관리·노무 일자리 지원 문의",
  },
];

export function DeahaninContactForm({ defaultType = "인력 아웃소싱" }: { defaultType?: string }) {
  const [inquiryType, setInquiryType] = useState(defaultType);
  const [company, setCompany] = useState("");
  const [region, setRegion] = useState("");
  const [headcount, setHeadcount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [content, setContent] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("담당자 성함과 연락처를 입력해 주세요.");
      return;
    }
    if (!content.trim()) {
      setError("문의하실 현장 내용이나 희망 조건을 간단히 적어 주세요.");
      return;
    }
    if (!agree) {
      setError("상담 접수를 위한 개인정보 수집·이용에 동의해 주세요.");
      return;
    }

    setBusy(true);
    try {
      const res = await fetch("/api/deahanin-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          company,
          region,
          headcount,
          startDate,
          content,
          name,
          phone,
          email,
          website,
          page: "adbles.com/deahanin/contact",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || `접수 중 오류가 발생했습니다. 대표번호(${DEAHANIN.phone})로 바로 연락해 주세요.`);
        return;
      }
      setDone(true);
    } catch {
      setError(`연결이 불안정합니다. 대표번호(${DEAHANIN.phone})로 바로 연락해 주세요.`);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="dh-form-section" role="status" aria-live="polite">
        <small>접수 완료</small>
        <h2>상담 신청이 정상적으로 접수되었습니다.</h2>
        <p style={{ maxWidth: 680 }}>
          남겨주신 <strong>{inquiryType}</strong> 문의를 담당자가 확인한 뒤 기재하신 연락처(
          <strong>{phone}</strong>)로 신속히 회신드리겠습니다. 급한 현장 일정은 대표번호로 바로
          연결하실 수 있습니다.
        </p>
        <div className="dh-close-actions">
          <a href={DEAHANIN.phoneHref} className="dh-solid-btn">
            대표전화 바로 연결 ({DEAHANIN.phone}) <span>↗</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setContent("");
            }}
          >
            추가 문의 작성
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="dh-form-wrap" onSubmit={handleSubmit} noValidate>
      {/* STEP 01 */}
      <div className="dh-form-section">
        <small>STEP 01 / 문의 구분</small>
        <h2>어떤 상담이 필요하신가요?</h2>
        <div className="dh-type-grid" role="radiogroup" aria-label="문의 구분 선택">
          {INQUIRY_TYPES.map((t) => {
            const active = inquiryType === t.value;
            return (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={active}
                className={`dh-type-card${active ? " is-selected" : ""}`}
                onClick={() => setInquiryType(t.value)}
              >
                <b>{t.title}</b>
                <span>{t.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 02 */}
      <div className="dh-form-section">
        <small>STEP 02 / 현장 조건 및 내용</small>
        <h2>현장 조건이나 문의 내용을 알려주세요.</h2>
        <div className="dh-form-grid">
          <label>
            현장 또는 희망 지역
            <input
              type="text"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="예: 천안 성환읍 / 아산 산업단지"
            />
          </label>
          <label>
            예상 인원 또는 규모
            <input
              type="text"
              value={headcount}
              onChange={(e) => setHeadcount(e.target.value)}
              placeholder="예: 신호수 2명 / 환경관리 3명 / 구직 1명"
            />
          </label>
          <label>
            희망 시작 시기
            <input
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              placeholder="예: 즉시 가능 / 다음 달 초"
            />
          </label>
          <label>
            회사·기관명 (구직자는 생략 가능)
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="예: ○○건설 / ○○공공기관"
            />
          </label>
        </div>

        <label className="dh-field-full">
          문의 내용 *
          <textarea
            rows={5}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="필요하신 직무, 작업 환경, 근무 시간대 또는 구직 희망 직종을 자유롭게 적어 주세요."
          />
        </label>
      </div>

      {/* STEP 03 */}
      <div className="dh-form-section">
        <small>STEP 03 / 회신 연락처</small>
        <h2>회신 받으실 분의 정보를 남겨주세요.</h2>
        <div className="dh-form-grid">
          <label>
            성함 (담당자명) *
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
            />
          </label>
          <label>
            연락처 *
            <input
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-0000-0000"
            />
          </label>
          <label>
            이메일 (선택)
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@company.co.kr"
            />
          </label>
        </div>

        {/* Honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <label className="dh-agree">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>
            인력·환경관리 및 구직 상담 회신을 위해 성함, 연락처, 문의 내용을 수집·이용하는 데
            동의합니다. (목적 달성 후 지체 없이 파기)
          </span>
        </label>

        {error && (
          <p className="dh-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="dh-close-actions" style={{ marginTop: 22 }}>
          <button type="submit" className="dh-solid-btn" disabled={busy}>
            {busy ? "접수하는 중..." : "상담 신청 접수"} <span>↗</span>
          </button>
          <a href={DEAHANIN.phoneHref} className="dh-line-btn">
            전화로 바로 상담 ({DEAHANIN.phone}) <span>→</span>
          </a>
        </div>
      </div>
    </form>
  );
}
