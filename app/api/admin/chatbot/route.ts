// Ai애디 답변 내용 관리 API. 관리자 로그인 + ADMIN_ENABLED=1 일 때만 열린다.
// GET: 버전 목록(게시본·초안·보관) / PUT: 초안 저장 / POST {action:"publish"|"rollback", id?}
import { requireOwnerApi } from "../../../../lib/site-admin";
import {
  chatbotDb,
  defaultItems,
  listVersions,
  publishDraft,
  rollbackTo,
  saveDraft,
  type ChatbotItem,
} from "../../../../lib/chatbot-store";

const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });

export async function GET(request: Request) {
  const { response } = await requireOwnerApi(request);
  if (response) return response;
  if (!chatbotDb()) return json({ error: "CHATBOT_DB(D1) 바인딩이 아직 없습니다.", defaults: defaultItems() }, 503);
  try {
    return json({ versions: await listVersions(), defaults: defaultItems() });
  } catch (e) {
    return json({ error: `조회 실패: ${String(e).slice(0, 160)}` }, 500);
  }
}

function cleanItems(raw: unknown): ChatbotItem[] | null {
  if (!Array.isArray(raw) || !raw.length || raw.length > 40) return null;
  const items: ChatbotItem[] = [];
  for (const [i, r] of raw.entries()) {
    const title = typeof r?.title === "string" ? r.title.trim().slice(0, 80) : "";
    const body = typeof r?.body === "string" ? r.body.trim().slice(0, 6000) : "";
    if (!title || !body) return null;
    items.push({ key: typeof r?.key === "string" && r.key ? r.key.slice(0, 40) : `item-${i + 1}`, title, body });
  }
  return items;
}

export async function PUT(request: Request) {
  const { response } = await requireOwnerApi(request);
  if (response) return response;
  const body = (await request.json().catch(() => ({}))) as { items?: unknown };
  const items = cleanItems(body.items);
  if (!items) return json({ error: "항목 형식을 확인해 주세요. 제목과 내용이 모두 필요합니다." }, 400);
  try {
    return json({ ok: true, draftId: await saveDraft(items) });
  } catch (e) {
    return json({ error: String(e).slice(0, 200) }, 500);
  }
}

export async function POST(request: Request) {
  const { response } = await requireOwnerApi(request);
  if (response) return response;
  const body = (await request.json().catch(() => ({}))) as { action?: string; id?: number };
  try {
    if (body.action === "publish") return json({ ok: true, publishedId: await publishDraft() });
    if (body.action === "rollback" && Number.isInteger(body.id)) {
      await rollbackTo(body.id as number);
      return json({ ok: true, publishedId: body.id });
    }
    return json({ error: "action은 publish 또는 rollback(id 필요)입니다." }, 400);
  } catch (e) {
    return json({ error: String(e).slice(0, 200) }, 500);
  }
}
