// 챗봇상담 답변 API. 화면: app/components/ChatWidget.tsx, 내용: lib/chatbot-knowledge.ts
import { answer, type ChatTurn } from "../../../lib/chat-ai";
import { clientIp, json, limited, originAllowed } from "../../../lib/chat-guard";

const MAX_TURNS = 16; // 최근 대화만 보낸다(크레딧 보호)
const MAX_USER_CHARS = 600;
const DAILY_MAX = 2000; // 서버 인스턴스당 하루 답변 한도

export async function POST(request: Request) {
  if (!originAllowed(request)) return json({ error: "허용되지 않은 요청이에요." }, 403);
  const ip = clientIp(request);
  if (limited(`chat:m:${ip}`, 12, 60_000) || limited(`chat:h:${ip}`, 80, 3_600_000)) {
    return json({ error: "질문이 너무 빨라요. 잠시 뒤 다시 보내 주세요." }, 429);
  }
  if (limited("chat:day", DAILY_MAX, 86_400_000)) {
    return json({ error: "오늘 상담이 많이 몰렸어요. 연락처를 남겨주시면 담당자가 연락드리도록 하겠습니다.", contact: true }, 429);
  }

  let body: { messages?: unknown; page?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "요청 형식을 확인해 주세요." }, 400);
  }
  const raw = Array.isArray(body.messages) ? body.messages : [];
  const turns: ChatTurn[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    const role = (m as ChatTurn)?.role === "assistant" ? "assistant" : (m as ChatTurn)?.role === "user" ? "user" : null;
    const content = typeof (m as ChatTurn)?.content === "string" ? (m as ChatTurn).content.trim() : "";
    if (!role || !content) continue;
    const text = content.slice(0, role === "user" ? MAX_USER_CHARS : 2000);
    // 같은 쪽 말이 이어지면 합친다(Claude는 번갈아 와야 한다)
    if (turns.length && turns[turns.length - 1].role === role) turns[turns.length - 1].content += `\n${text}`;
    else turns.push({ role, content: text });
  }
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") return json({ error: "질문을 입력해 주세요." }, 400);

  const page = typeof body.page === "string" ? body.page.slice(0, 120) : undefined;
  const a = await answer(turns, page);
  console.log("[chat]", a.provider, ip, JSON.stringify(turns[turns.length - 1].content.slice(0, 80)));
  return json({ reply: a.reply, contact: a.contact });
}

export function GET() {
  return json({ error: "허용되지 않은 요청이에요." }, 405);
}
