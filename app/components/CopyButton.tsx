"use client";

import { useState } from "react";

// 프롬프트·명령 상자의 복사 버튼. 복사가 막힌 환경에서는 글자를 선택해 직접 복사하게 둔다.
export function CopyButton({ text, label = "복사" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="rw-copy"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* 선택해서 복사 */ }
      }}
    >
      {done ? "복사됨 ✓" : label}
    </button>
  );
}
