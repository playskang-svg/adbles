"use client";

import { useEffect, useState } from "react";
import { FIELD_CASES } from "../../../lib/dahanin-data";

const CATEGORIES = ["전체", "건설현장", "인력운영", "환경관리", "안전관리"] as const;

export function DahaninCasesGallery() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("전체");
  const [zoom, setZoom] = useState<{ src: string; alt: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const items = cat === "전체" ? FIELD_CASES : FIELD_CASES.filter((c) => c.category === cat);

  return (
    <>
      <section className="dh-shell">
        <div className="dh-filter-tools">
          <div className="dh-filter-cats" role="group" aria-label="현장 사례 분류">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={cat === c ? "is-active" : undefined}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "var(--dh-slate)", marginLeft: "auto" }}>
            {items.length}개 현장 운영 모습
          </span>
        </div>

        <div className="dh-mosaic">
          {items.map((item) => (
            <figure key={item.id}>
              <div className={`dh-mosaic-img${item.isRealPhoto ? " is-portrait" : ""}`}>
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
                <button
                  type="button"
                  className="dh-zoom-btn"
                  onClick={() =>
                    setZoom({
                      src: item.isRealPhoto ? "/dahanin/field-signalman.jpg" : item.image,
                      alt: item.imageAlt,
                      title: item.title,
                    })
                  }
                >
                  확대
                </button>
              </div>
              <figcaption>
                <p className="dh-case-meta">
                  {item.order} · {item.category} · {item.region}
                </p>
                <h2>{item.title}</h2>
                <p className="dh-case-desc">{item.summary}</p>
                <span style={{ display: "block", marginTop: 12, fontSize: 12, color: "var(--dh-slate)" }}>
                  {item.subtitle}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {zoom && (
        <div className="dh-lightbox" role="dialog" aria-modal="true" aria-label={zoom.title} onClick={() => setZoom(null)}>
          <div className="dh-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="dh-lightbox-head">
              <h3>{zoom.title}</h3>
              <button type="button" onClick={() => setZoom(null)}>
                닫기 ×
              </button>
            </div>
            <img src={zoom.src} alt={zoom.alt} />
          </div>
        </div>
      )}
    </>
  );
}
