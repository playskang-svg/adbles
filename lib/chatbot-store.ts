// Ai애디 답변 내용 저장소. 답변 항목을 D1에 버전으로 저장해 배포 없이 게시·되돌리기를 한다.
// 바인딩: CHATBOT_DB (D1). 바인딩이 없거나 표가 없으면 코드 기본값(lib/chatbot-knowledge.ts FACTS)을 쓴다.
// 표 구조: db/chatbot-d1.sql 참고. 게시된 버전이 없으면 기본값이 그대로 답한다(라이브 답변 무변경).
import { FACTS } from "./chatbot-knowledge";

export type ChatbotItem = { key: string; title: string; body: string };
export type ChatbotVersion = {
  id: number;
  status: "draft" | "published" | "archived";
  items: ChatbotItem[];
  createdAt: string;
  publishedAt: string | null;
};

type D1 = {
  prepare: (sql: string) => {
    bind: (...v: unknown[]) => {
      first: <T>() => Promise<T | null>;
      all: <T>() => Promise<{ results: T[] }>;
      run: () => Promise<unknown>;
    };
    first: <T>() => Promise<T | null>;
    all: <T>() => Promise<{ results: T[] }>;
    run: () => Promise<unknown>;
  };
  batch: (stmts: unknown[]) => Promise<unknown>;
};

let cfEnv: Record<string, unknown> = {};
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  cfEnv = require("cloudflare:workers").env || {};
} catch {
  cfEnv = {};
}

export function chatbotDb(): D1 | null {
  const db = cfEnv.CHATBOT_DB as D1 | undefined;
  return db && typeof db.prepare === "function" ? db : null;
}

/** 코드 기본 FACTS를 [제목] 단락별로 나눈 기본 항목 */
export function defaultItems(): ChatbotItem[] {
  const parts = FACTS.trim().split(/\n(?=\[[^\]]+\])/);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\s*/);
    return {
      key: `item-${i + 1}`,
      title: m ? m[1] : `항목 ${i + 1}`,
      body: part.trim(),
    };
  });
}

export function itemsToFacts(items: ChatbotItem[]): string {
  return items.map((it) => it.body.trim()).filter(Boolean).join("\n\n");
}

type Row = { id: number; status: string; items_json: string; created_at: string; published_at: string | null };
const toVersion = (r: Row): ChatbotVersion => ({
  id: r.id,
  status: r.status as ChatbotVersion["status"],
  items: JSON.parse(r.items_json) as ChatbotItem[],
  createdAt: r.created_at,
  publishedAt: r.published_at,
});

/** 지금 답에 쓸 사실 문구. 게시본이 없으면 코드 기본값. */
export async function publishedFacts(): Promise<string> {
  const db = chatbotDb();
  if (!db) return FACTS;
  try {
    const row = await db
      .prepare("SELECT items_json FROM chatbot_versions WHERE status='published' ORDER BY id DESC LIMIT 1")
      .first<{ items_json: string }>();
    if (!row) return FACTS;
    const facts = itemsToFacts(JSON.parse(row.items_json) as ChatbotItem[]);
    return facts || FACTS;
  } catch (e) {
    console.error("[chat] D1 답변 조회 실패, 기본값 사용", String(e).slice(0, 160));
    return FACTS;
  }
}

export async function listVersions(): Promise<ChatbotVersion[]> {
  const db = chatbotDb();
  if (!db) return [];
  const { results } = await db
    .prepare("SELECT id,status,items_json,created_at,published_at FROM chatbot_versions ORDER BY id DESC LIMIT 30")
    .all<Row>();
  return results.map(toVersion);
}

/** 초안 저장. 기존 초안은 지우고 새 초안 1건만 둔다. */
export async function saveDraft(items: ChatbotItem[]): Promise<number> {
  const db = chatbotDb();
  if (!db) throw new Error("CHATBOT_DB 바인딩이 없습니다");
  await db.prepare("DELETE FROM chatbot_versions WHERE status='draft'").run();
  await db
    .prepare("INSERT INTO chatbot_versions (status, items_json) VALUES ('draft', ?)")
    .bind(JSON.stringify(items))
    .run();
  const row = await db.prepare("SELECT id FROM chatbot_versions WHERE status='draft' ORDER BY id DESC LIMIT 1").first<{ id: number }>();
  return row?.id ?? 0;
}

/** 초안을 게시한다. 이전 게시본은 보관(archived)으로 남겨 되돌릴 수 있다. */
export async function publishDraft(): Promise<number> {
  const db = chatbotDb();
  if (!db) throw new Error("CHATBOT_DB 바인딩이 없습니다");
  const draft = await db.prepare("SELECT id FROM chatbot_versions WHERE status='draft' ORDER BY id DESC LIMIT 1").first<{ id: number }>();
  if (!draft) throw new Error("게시할 초안이 없습니다");
  await db.batch([
    db.prepare("UPDATE chatbot_versions SET status='archived' WHERE status='published'"),
    db.prepare("UPDATE chatbot_versions SET status='published', published_at=datetime('now') WHERE id=?").bind(draft.id),
  ]);
  return draft.id;
}

/** 보관된 버전을 다시 게시한다(되돌리기). */
export async function rollbackTo(id: number): Promise<void> {
  const db = chatbotDb();
  if (!db) throw new Error("CHATBOT_DB 바인딩이 없습니다");
  const target = await db.prepare("SELECT id FROM chatbot_versions WHERE id=? AND status='archived'").bind(id).first<{ id: number }>();
  if (!target) throw new Error("되돌릴 버전이 없습니다");
  await db.batch([
    db.prepare("UPDATE chatbot_versions SET status='archived' WHERE status='published'"),
    db.prepare("UPDATE chatbot_versions SET status='published', published_at=datetime('now') WHERE id=?").bind(id),
  ]);
}
