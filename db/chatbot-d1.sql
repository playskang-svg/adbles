-- Ai애디 답변 내용 D1 표. 안티코가 D1 생성 후 1회 실행한다.
-- 예: wrangler d1 execute <DB이름> --remote --file=db/chatbot-d1.sql
CREATE TABLE IF NOT EXISTS chatbot_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  status TEXT NOT NULL CHECK (status IN ('draft','published','archived')),
  items_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  published_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_chatbot_versions_status ON chatbot_versions(status, id DESC);
