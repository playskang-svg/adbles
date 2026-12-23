"use client";

import { useState } from "react";
import { FIELD_CASES } from "../../../lib/deahanin-data";

const CATEGORIES = ["전체", "건설현장", "인력운영", "환경관리", "안전관리"] as const;

export function DeahaninCasesGallery() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("전체");

  const items = cat === "전체" ? FIELD_CASES : FIELD_CASES.filter((c) => c.category === cat);

  return (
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
  );
}
