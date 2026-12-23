"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DEAHANIN } from "../../../lib/deahanin-data";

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

export function DeahaninMapSection({ compact = false }: { compact?: boolean }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID || "";

  useEffect(() => {
    if (!clientId || !mapRef.current) return;
    const initMap = () => {
      if (!window.naver?.maps || !mapRef.current) return;
      const pos = new window.naver.maps.LatLng(DEAHANIN.coordinates.lat, DEAHANIN.coordinates.lng);
      const map = new window.naver.maps.Map(mapRef.current, {
        center: pos,
        zoom: 16,
        zoomControl: true,
      });
      new window.naver.maps.Marker({
        position: pos,
        map,
        title: DEAHANIN.name,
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
  }, [clientId]);

  return (
    <section className="dh-location dh-shell dh-reveal" aria-labelledby="dh-location-title">
      <div className="dh-map-box" aria-label="대한인력 주식회사 위치 안내 지도">
        {clientId ? (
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
              <span>1호선 성환역 1번 출구</span>
              <span>도보 약 5분 (351m)</span>
            </div>
            <div className="dh-map-pin">
              <strong>대한인력 주식회사</strong>
              <span>충남 천안시 서북구 성환읍 성환1로 267-1, 1층</span>
            </div>
            <div className="dh-map-bottom-bar">
              <span style={{ fontSize: 12, color: "var(--dh-ink)", fontWeight: 600 }}>
                36.9163° N / 127.1319° E
              </span>
              <a
                href={DEAHANIN.naverPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dh-solid-btn"
                style={{ minHeight: 42, padding: "8px 16px", fontSize: 13 }}
              >
                네이버지도에서 보기 <span>↗</span>
              </a>
            </div>
          </>
        )}
      </div>

      <div className="dh-location-info">
        <p className="dh-section-no">{compact ? "06 / 오시는 길" : "본사 위치 안내"}</p>
        <h2 id="dh-location-title">
          충청남도 천안시 서북구
          <br />
          성환읍 성환1로 267-1, 1층
        </h2>
        <dl>
          <div>
            <dt>대중교통</dt>
            <dd>{DEAHANIN.stationGuide}</dd>
          </div>
          <div>
            <dt>대표전화</dt>
            <dd>
              <a href={DEAHANIN.phoneHref} style={{ fontWeight: 700, color: "var(--dh-ink)" }}>
                {DEAHANIN.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>팩스</dt>
            <dd>{DEAHANIN.fax}</dd>
          </div>
          <div>
            <dt>우편번호</dt>
            <dd>{DEAHANIN.postalCode}</dd>
          </div>
        </dl>

        <div className="dh-close-actions">
          <a
            href={DEAHANIN.naverPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dh-solid-btn"
          >
            네이버지도 길찾기 <span>↗</span>
          </a>
          {compact ? (
            <Link href="/deahanin/location" className="dh-line-btn">
              오시는 길 상세 <span>→</span>
            </Link>
          ) : (
            <Link href="/deahanin/contact" className="dh-line-btn">
              방문·상담 신청 <span>→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
