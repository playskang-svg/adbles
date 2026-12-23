"use client";

// Ai애디 답변 내용 관리. 항목별로 고쳐 초안 저장 → 게시하면 배포 없이 바로 반영되고,
// 이전 게시본은 보관돼 되돌릴 수 있다. API: /api/admin/chatbot (관리자 로그인 필요)
import { useCallback, useEffect, useState } from "react";

type Item = { key: string; title: string; body: string };
type Version = { id: number; status: string; items: Item[]; createdAt: string; publishedAt: string | null };

export default function ChatbotAdminPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [versions, setVersions] = useState<Version[]>([]);
  const [msg, setMsg] = useState("불러오는 중…");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/chatbot");
    const d = (await r.json().catch(() => ({}))) as { versions?: Version[]; defaults?: Item[]; error?: string };
    if (!r.ok) {
      setMsg(d.error || "불러오지 못했습니다. 관리자 로그인과 ADMIN_ENABLED 설정을 확인해 주세요.");
      if (d.defaults) setItems(d.defaults);
      return;
    }
    const vs = d.versions || [];
    setVersions(vs);
    const current = vs.find((v) => v.status === "draft") || vs.find((v) => v.status === "published");
    setItems(current ? current.items : d.defaults || []);
    setMsg(current ? "" : "아직 게시본이 없어 코드 기본값을 보여줍니다. 고쳐서 초안 저장 후 게시하세요.");
  }, []);

  useEffect(() => { load(); }, [load]);

  const call = async (fn: () => Promise<Response>, done: string) => {
    setBusy(true);
    try {
      const r = await fn();
      const d = (await r.json().catch(() => ({}))) as { error?: string };
      setMsg(r.ok ? done : d.error || "실패했습니다.");
      if (r.ok) await load();
    } finally {
      setBusy(false);
    }
  };

  const saveDraft = () =>
    call(
      () => fetch("/api/admin/chatbot", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ items }) }),
      "초안을 저장했습니다. 아직 손님 답변에는 반영되지 않았습니다.",
    );
  const publish = () =>
    call(
      () => fetch("/api/admin/chatbot", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "publish" }) }),
      "게시했습니다. 지금부터 챗봇이 이 내용으로 답합니다.",
    );
  const rollback = (id: number) =>
    call(
      () => fetch("/api/admin/chatbot", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "rollback", id }) }),
      "이전 버전으로 되돌렸습니다.",
    );

  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "32px 20px 80px", fontFamily: "-apple-system,'Malgun Gothic',sans-serif", color: "#172025" }}>
      <h1 style={{ fontSize: 24, margin: "0 0 8px" }}>Ai애디 답변 내용</h1>
      <p style={{ color: "#5b6b72", lineHeight: 1.7, margin: "0 0 20px" }}>
        항목별로 고치고 초안을 저장한 뒤 게시하면, 배포 없이 바로 챗봇 답변에 반영됩니다.
        웹사이트에 없는 가격·기간·성과는 넣지 마세요.
      </p>
      {msg && <p style={{ background: "#f4f7f8", borderRadius: 10, padding: "12px 14px", lineHeight: 1.6 }}>{msg}</p>}
      {items.map((it, i) => (
        <section key={it.key} style={{ marginTop: 24 }}>
          <input
            value={it.title}
            onChange={(e) => setItems(items.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
            style={{ width: "100%", fontSize: 17, fontWeight: 700, padding: "8px 10px", border: "1px solid #d5dde0", borderRadius: 8 }}
          />
          <textarea
            value={it.body}
            rows={Math.min(16, Math.max(4, it.body.split("\n").length + 1))}
            onChange={(e) => setItems(items.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)))}
            style={{ width: "100%", marginTop: 8, padding: "10px", border: "1px solid #d5dde0", borderRadius: 8, lineHeight: 1.7, fontFamily: "inherit" }}
          />
        </section>
      ))}
      <div style={{ display: "flex", gap: 10, marginTop: 28, flexWrap: "wrap" }}>
        <button disabled={busy} onClick={saveDraft} style={{ padding: "12px 20px", borderRadius: 10, border: "1px solid #23767f", background: "#fff", color: "#23767f", fontWeight: 700, cursor: "pointer" }}>
          초안 저장
        </button>
        <button disabled={busy} onClick={publish} style={{ padding: "12px 20px", borderRadius: 10, border: "none", background: "#23767f", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          게시하기
        </button>
      </div>
      {versions.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 18 }}>버전 기록</h2>
          <ul style={{ lineHeight: 2, paddingLeft: 18 }}>
            {versions.map((v) => (
              <li key={v.id}>
                #{v.id} · {v.status === "published" ? "게시 중" : v.status === "draft" ? "초안" : "보관"} · {v.publishedAt || v.createdAt}
                {v.status === "archived" && (
                  <button disabled={busy} onClick={() => rollback(v.id)} style={{ marginLeft: 10, cursor: "pointer" }}>
                    이 버전으로 되돌리기
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
