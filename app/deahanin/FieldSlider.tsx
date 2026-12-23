"use client";

import { useState } from "react";
import { FIELD_SCENES } from "./data";

export function FieldSlider() {
  const [idx, setIdx] = useState(0);
  const current = FIELD_SCENES[idx];

  const prev = () => setIdx((i) => (i === 0 ? FIELD_SCENES.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === FIELD_SCENES.length - 1 ? 0 : i + 1));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div className="dh-slider-controls">
          {FIELD_SCENES.map((scene, i) => (
            <button
              key={scene.no}
              type="button"
              onClick={() => setIdx(i)}
              aria-current={i === idx ? "true" : undefined}
              style={{
                borderColor: i === idx ? "var(--dh-teal)" : undefined,
                background: i === idx ? "var(--dh-teal)" : undefined,
                color: i === idx ? "#fff" : undefined,
              }}
            >
              {scene.no} · {scene.tag.split(" · ")[0]}
            </button>
          ))}
        </div>
        <div className="dh-slider-controls">
          <button type="button" onClick={prev} aria-label="이전 현장">←</button>
          <button type="button" onClick={next} aria-label="다음 현장">→</button>
        </div>
      </div>

      <div className="dh-grid-3">
        {FIELD_SCENES.map((scene, i) => (
          <article
            key={scene.no}
            className="dh-card"
            style={{
              borderColor: i === idx ? "var(--dh-teal)" : undefined,
              borderWidth: i === idx ? 2 : 1,
            }}
            onClick={() => setIdx(i)}
          >
            <div>
              <div className="dh-field-visual">
                <span>{scene.no} / {scene.tag}</span>
                <div>
                  <strong style={{ display: "block", fontSize: 17, marginBottom: 4 }}>{scene.title}</strong>
                  <small>{scene.meta}</small>
                </div>
              </div>
              <p>{scene.summary}</p>
            </div>
            <p style={{ marginTop: 14, fontSize: 12, color: "var(--dh-muted)" }}>
              * {scene.slotNote}
            </p>
          </article>
        ))}
      </div>

      <p style={{ marginTop: 16, fontSize: 13, color: "var(--dh-muted)" }}>
        현재 선택 현장: <strong>{current.no}. {current.title}</strong> ({current.meta})
      </p>
    </div>
  );
}
