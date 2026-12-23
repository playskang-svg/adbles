// 챗봇상담 AI 호출. Gemini(기본, 다중 모델 폴백) → 실패하면 Claude(예비) 순서로 답을 받는다.
// 비밀값(Cloudflare Workers 비밀값): GEMINI_API_KEY, ANTHROPIC_API_KEY
// 선택: CHAT_PROVIDER=claude 로 두면 Claude 를 먼저 쓴다. CHAT_GEMINI_MODEL / CHAT_CLAUDE_MODEL 로 모델을 바꿀 수 있다.
import { CHATBOT, buildSystemPrompt } from "./chatbot-knowledge";
import { serverEnv } from "./server-env";

export type ChatTurn = { role: "user" | "assistant"; content: string };
export type ChatAnswer = { reply: string; contact: boolean; provider: string };

const claudeModel = () => serverEnv("CHAT_CLAUDE_MODEL") || "claude-haiku-4-5";
const geminiModels = () => {
  const custom = serverEnv("CHAT_GEMINI_MODEL")?.trim();
  // 신규 Google AI Studio 프로젝트는 2.5 시리즈가 404이므로 3.5 계열로 폴백하고, 일시적 503 대비 1회 재시도한다.
  const defaults = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.5-flash-lite"];
  return custom ? [custom, ...defaults] : defaults;
};
const MAX_TOKENS = 700;
const TIMEOUT_MS = 15_000;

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

async function askGeminiModel(model: string, key: string, system: string, turns: ChatTurn[]) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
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
  if (!r.ok || !text) throw new Error(`gemini(${model}) ${r.status} ${d.error?.message || ""}`.slice(0, 200));
  return text;
}

async function askGemini(system: string, turns: ChatTurn[]) {
  const key = serverEnv("GEMINI_API_KEY");
  if (!key) throw new Error("GEMINI_API_KEY 없음");
  let lastError: unknown;
  for (const model of geminiModels()) {
    try {
      const text = await askGeminiModel(model, key, system, turns);
      return { text, model };
    } catch (e) {
      lastError = e;
      console.error("[chat] gemini 모델 실패", model, String(e).slice(0, 200));
    }
  }
  throw lastError instanceof Error ? lastError : new Error("gemini 모든 모델 실패");
}

// 답 끝의 [연락처] 표시를 떼고, 마크다운 굵게·제목 기호를 지운다.
function tidy(raw: string) {
  const contact = /\[연락처(?:\s*남기기)?\]/.test(raw) || raw.includes(CHATBOT.contactMessage);
  const reply = raw
    .replace(/\s*\[연락처(?:\s*남기기)?\]\s*/g, "\n")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 2000);
  return { reply, contact };
}

export async function answer(turns: ChatTurn[], page?: string): Promise<ChatAnswer> {
  const system = buildSystemPrompt(page);
  const order = serverEnv("CHAT_PROVIDER") === "claude" ? ["claude", "gemini"] : ["gemini", "claude"];
  for (const p of order) {
    try {
      if (p === "gemini") {
        const { text, model } = await askGemini(system, turns);
        return { ...tidy(text), provider: `gemini:${model}` };
      }
      const raw = await askClaude(system, turns);
      return { ...tidy(raw), provider: "claude" };
    } catch (e) {
      console.error("[chat] ai 실패", p, String(e).slice(0, 200));
    }
  }
  return { reply: CHATBOT.fallbackMessage, contact: true, provider: "none" };
}
