// 챗봇상담 AI 호출. Claude(기본) → 실패하면 Gemini(예비) 순서로 답을 받는다.
// 비밀값(Cloudflare Workers 비밀값): ANTHROPIC_API_KEY, GEMINI_API_KEY
// 선택: CHAT_PROVIDER=gemini 로 두면 Gemini 를 먼저 쓴다. CHAT_CLAUDE_MODEL / CHAT_GEMINI_MODEL 로 모델을 바꿀 수 있다.
import { CHATBOT, buildSystemPrompt } from "./chatbot-knowledge";
import { publishedFacts } from "./chatbot-store";
import { serverEnv } from "./server-env";

export type ChatTurn = { role: "user" | "assistant"; content: string };
export type ChatAnswer = { reply: string; contact: boolean; provider: string };

const claudeModel = () => serverEnv("CHAT_CLAUDE_MODEL") || "claude-haiku-4-5";
const geminiModel = () => serverEnv("CHAT_GEMINI_MODEL") || "gemini-3.5-flash-lite";
const MAX_TOKENS = 700;
const TIMEOUT_MS = 20_000;

async function askClaude(system: string, turns: ChatTurn[]) {
  const key = serverEnv("ANTHROPIC_API_KEY");
  if (!key) throw new Error("ANTHROPIC_API_KEY 없음");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: claudeModel(), max_tokens: MAX_TOKENS, temperature: 0.3, system, messages: turns }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const d = (await r.json().catch(() => ({}))) as { content?: { type: string; text?: string }[]; error?: { message?: string } };
  const text = (d.content || []).filter((c) => c.type === "text").map((c) => c.text || "").join("\n").trim();
  if (!r.ok || !text) throw new Error(`claude ${r.status} ${d.error?.message || ""}`.slice(0, 200));
  return text;
}

async function askGemini(system: string, turns: ChatTurn[]) {
  const key = serverEnv("GEMINI_API_KEY");
  if (!key) throw new Error("GEMINI_API_KEY 없음");
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${geminiModel()}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: turns.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.content }] })),
      generationConfig: { maxOutputTokens: MAX_TOKENS, temperature: 0.3 },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const d = (await r.json().catch(() => ({}))) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string };
  };
  const text = (d.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
  if (!r.ok || !text) throw new Error(`gemini ${r.status} ${d.error?.message || ""}`.slice(0, 200));
  return text;
}

// 답 끝의 [연락처] 표시를 떼고, 마크다운 굵게·제목 기호를 지운다.
function tidy(raw: string) {
  const contact = raw.includes("[연락처]") || raw.includes(CHATBOT.contactMessage);
  const reply = raw
    .replace(/\s*\[연락처\]\s*/g, "\n")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 2000);
  return { reply, contact };
}

export async function answer(turns: ChatTurn[], page?: string): Promise<ChatAnswer> {
  const system = buildSystemPrompt(page, await publishedFacts());
  const order = serverEnv("CHAT_PROVIDER") === "gemini" ? ["gemini", "claude"] : ["claude", "gemini"];
  for (const p of order) {
    try {
      const raw = p === "claude" ? await askClaude(system, turns) : await askGemini(system, turns);
      return { ...tidy(raw), provider: p };
    } catch (e) {
      console.error("[chat] ai 실패", p, String(e).slice(0, 200));
    }
  }
  return { reply: CHATBOT.fallbackMessage, contact: true, provider: "none" };
}
