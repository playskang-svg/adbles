"use client";

import { useEffect, useState } from "react";
import type { InteriorCompany } from "../../lib/interior-companies";
import "./StaffNoticePopup.css";

const STORAGE_PREFIX = "adbles_interior_notice_hide_";
const HIDE_MS = 24 * 60 * 60 * 1000;

export function InteriorNoticePopup({ company }: { company: InteriorCompany }) {
  const [open, setOpen] = useState(false);
  const storageKey = `${STORAGE_PREFIX}${company.slug}`;

  useEffect(() => {
    try {
      const hiddenUntil = Number(window.localStorage.getItem(storageKey) || "0");
      if (hiddenUntil > Date.now()) return;
    } catch {
      // storage unavailable
    }
    setOpen(true);
  }, [storageKey]);

  const dismissForDay = () => {
    try {
      window.localStorage.setItem(storageKey, String(Date.now() + HIDE_MS));
    } catch {
      // ignore
    }
    setOpen(false);
  };

  if (!open) return null;

  const mailSubject = encodeURIComponent(`[${company.name}] 홈페이지 정식 사용·제작/삭제 문의`);
  const mailBody = encodeURIComponent(
    `업체명: ${company.name}\n페이지 주소: https://interior.adbles.com/${company.slug}\n문의 내용(정식 사용 / 유료 커스터마이징 제작 / 페이지 내림 요청): `,
  );
  const mailtoHref = `mailto:contact@adbles.com?subject=${mailSubject}&body=${mailBody}`;

  return (
    <div
      className="st-notice-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="in-notice-title"
    >
      <div className="st-notice-card">
        <div className="st-notice-head">
          <span className="st-notice-badge">공지사항</span>
          <button
            type="button"
            className="st-notice-x"
            onClick={dismissForDay}
            aria-label="공지 닫기 (하루 동안 다시 보지 않기)"
          >
            ×
          </button>
        </div>

        <h2 id="in-notice-title" className="st-notice-title">
          공개 자료로 제작된 검색형 웹사이트 안내
        </h2>

        <p className="st-notice-alert">
          이 홈페이지는 사업주 동의 없이 온라인에 공개되었으며, 언제든지 종료될 수 있습니다.
        </p>

        <div className="st-notice-body">
          <p>
            본 페이지는 네이버 플레이스 등 <strong>공개된 정보만으로 제작한 검색형 웹사이트</strong>
            입니다.
          </p>
          <p>
            정식 사용 및 <strong>유료 제작 후 맞춤 커스터마이징</strong>(업체 실제 시공 사진·포트폴리오·문구·도메인
            연결 등)이 가능하며, 관련 문의는{" "}
            <a href={mailtoHref} className="st-notice-mail-inline">
              contact@adbles.com
            </a>{" "}
            으로 연락해 주세요.
          </p>
          <p className="st-notice-remove">
            이 홈페이지를 내리길 원하시는 경우에도 메일로 회신 주시면 확인 즉시 내려드리겠습니다.
          </p>
        </div>

        <div className="st-notice-links">
          <a
            href="https://web.adbles.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="st-notice-btn is-line"
          >
            템플릿 보기 ↗
          </a>
          <a
            href="https://adbles.com/pricing"
            target="_blank"
            rel="noopener noreferrer"
            className="st-notice-btn is-line"
          >
            가격 안내 ↗
          </a>
          <a href={mailtoHref} className="st-notice-btn is-pri">
            메일 보내기
          </a>
        </div>

        <div className="st-notice-foot">
          <button type="button" className="st-notice-close-day" onClick={dismissForDay}>
            오늘 하루 다시 보지 않기 · 닫기
          </button>
        </div>
      </div>
    </div>
  );
}
