// 챗봇상담 AI 호출. Gemini 전용(adblesbiz@gmail.com 프로젝트 키, 3.5 모델 폴백 + 일시적 503 재시도).
// 비밀값(Cloudflare Workers 비밀값): GEMINI_API_KEY
// 선택: CHAT_GEMINI_MODEL 로 기본 모델을 바꿀 수 있다.
import { CHATBOT, buildSystemPrompt } from "./chatbot-knowledge";
import { serverEnv } from "./server-env";

export type ChatTurn = { role: "user" | "assistant"; content: string };
export type ChatAnswer = { reply: string; contact: boolean; provider: string };

const geminiModels = () => {
  const custom = serverEnv("CHAT_GEMINI_MODEL")?.trim();
  // 신규 Google AI Studio 프로젝트는 3.5 계열을 사용한다. 503 일시 과부하에 대비해 폴백 후 1회 재시도한다.
  const defaults = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.5-flash-lite"];
  return custom ? [custom, ...defaults] : defaults;
};
const MAX_TOKENS = 700;
const TIMEOUT_MS = 15_000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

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
  const list = geminiModels();
  let lastError: unknown;
  for (let i = 0; i < list.length; i++) {
    const model = list[i];
    if (i > 0) await wait(600);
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
  try {
    const { text, model } = await askGemini(system, turns);
    return { ...tidy(text), provider: `gemini:${model}` };
  } catch (e) {
    console.error("[chat] ai 실패", String(e).slice(0, 200));
    return { reply: CHATBOT.fallbackMessage, contact: true, provider: "none" };
  }
}
