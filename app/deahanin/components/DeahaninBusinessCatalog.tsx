"use client";

import Link from "next/link";
import { useState } from "react";
import { BUSINESS_AREAS } from "../../../lib/deahanin-data";

const CATEGORIES = ["전체", "인력운영", "환경관리", "고용·현장"] as const;

export function DeahaninBusinessCatalog() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("전체");

  const items =
    category === "전체"
      ? BUSINESS_AREAS
      : BUSINESS_AREAS.filter((b) => b.category === category);

  return (
    <section className="dh-shell">
      <div className="dh-filter-tools">
        <div className="dh-filter-cats" role="group" aria-label="사업분야 분류">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? "is-active" : undefined}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 13, color: "var(--dh-slate)", marginLeft: "auto" }}>
          총 {items.length}개 사업분야
        </span>
      </div>

      <div className="dh-mosaic">
        {items.map((biz) => (
          <figure key={biz.slug}>
            <Link href={`/deahanin/business/${biz.slug}`}>
              <div className={`dh-mosaic-img${biz.slug === "field-care" ? " is-portrait" : ""}`}>
                <img src={biz.image} alt={biz.imageAlt} loading="lazy" />
              </div>
              <figcaption>
                <p className="dh-case-meta">
                  {biz.order} · {biz.category}
                </p>
                <h2>{biz.title}</h2>
                <p className="dh-case-desc">{biz.summary}</p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 14,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "var(--dh-ink)",
                    borderBottom: "1px solid var(--dh-ink)",
                    paddingBottom: 4,
                  }}
                >
                  상세 기준 보기 ↗
                </span>
              </figcaption>
            </Link>
          </figure>
        ))}
      </div>
    </section>
  );
}
