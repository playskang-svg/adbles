"use client";

import { useEffect, useRef, useState } from "react";
import { getPhoneHref, type StaffCompany } from "../../lib/staff-companies";

declare global {
  interface Window {
    naver?: {
      maps?: {
        LatLng: new (lat: number, lng: number) => unknown;
        Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
        Marker: new (opts: Record<string, unknown>) => unknown;
      };
    };
  }
}

export function StaffMapSection({ company }: { company: StaffCompany }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID || "";
  const phoneHref = getPhoneHref(company.phone);

  useEffect(() => {
    if (!clientId || !mapRef.current || !company.lat || !company.lng) return;
    const initMap = () => {
      if (!window.naver?.maps || !mapRef.current || !company.lat || !company.lng) return;
      const pos = new window.naver.maps.LatLng(company.lat, company.lng);
      const map = new window.naver.maps.Map(mapRef.current, {
        center: pos,
        zoom: 16,
        zoomControl: true,
      });
      new window.naver.maps.Marker({
        position: pos,
        map,
        title: company.name,
      });
      setMapReady(true);
    };

    if (window.naver?.maps) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${encodeURIComponent(clientId)}`;
    script.async = true;
    script.onload = initMap;
    document.head.appendChild(script);
  }, [clientId, company.lat, company.lng, company.name]);

  const coordText =
    company.lat && company.lng
      ? `${company.lat.toFixed(4)}° N / ${company.lng.toFixed(4)}° E`
      : `${company.regionFull} 위치 안내`;

  return (
    <section className="dh-location" aria-labelledby="staff-location-title">
      <div className="dh-map-box" aria-label={`${company.name} 약도 및 위치 안내 지도`}>
        {clientId && company.lat && company.lng ? (
          <div
            ref={mapRef}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: mapReady ? 3 : 0 }}
          />
        ) : null}

        {!mapReady && (
          <>
            <div className="dh-map-schematic-roads" aria-hidden="true">
              <i className="road-a" />
              <i className="road-b" />
            </div>
            <div className="dh-map-top-note">
              <span>{company.regionFull}</span>
              <span>{company.roadGuide || "오시는 길 약도"}</span>
            </div>
            <div className="dh-map-pin">
              <strong>{company.name}</strong>
              <span>{company.address}</span>
            </div>
            <div className="dh-map-bottom-bar">
              <span style={{ fontSize: 12, color: "var(--dh-ink)", fontWeight: 600 }}>
                {coordText}
              </span>
              <a
                href={company.naverPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dh-solid-btn"
                style={{ minHeight: 42, padding: "8px 16px", fontSize: 13 }}
              >
                네이버 플레이스 열기 <span>↗</span>
              </a>
            </div>
          </>
        )}
      </div>

      <div className="dh-location-info">
        <p className="dh-section-no">오시는 길 · 약도</p>
        <h2 id="staff-location-title">{company.address}</h2>
        <dl>
          <div>
            <dt>업체명</dt>
            <dd>{company.name}</dd>
          </div>
          <div>
            <dt>지역 · 업종</dt>
            <dd>
              {company.regionFull} · {company.industry}
            </dd>
          </div>
          {company.roadGuide ? (
            <div>
              <dt>찾아오는 길</dt>
              <dd>{company.roadGuide}</dd>
            </div>
          ) : null}
          <div>
            <dt>전화 상담</dt>
            <dd>
              {phoneHref ? (
                <a href={phoneHref} style={{ fontWeight: 700, color: "var(--dh-ink)" }}>
                  전화 바로 연결 ↗
                </a>
              ) : (
                <span>네이버 플레이스 확인</span>
              )}
            </dd>
          </div>
          <div>
            <dt>네이버 플레이스</dt>
            <dd>
              <a
                href={company.naverPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 700, color: "var(--dh-ink)" }}
              >
                플레이스 페이지 열기 ↗
              </a>
            </dd>
          </div>
          {company.blogUrl ? (
            <div>
              <dt>공식 블로그</dt>
              <dd>
                <a
                  href={company.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 700, color: "var(--dh-ink)" }}
                >
                  블로그 가기 ↗
                </a>
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="dh-close-actions">
          <a
            href={company.naverPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dh-solid-btn"
          >
            네이버 플레이스 열기 <span>↗</span>
          </a>
          {company.blogUrl ? (
            <a
              href={company.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dh-line-btn"
            >
              블로그 가기 <span>↗</span>
            </a>
          ) : null}
          {phoneHref ? (
            <a href={phoneHref} className="dh-line-btn">
              전화 상담 <span>→</span>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
