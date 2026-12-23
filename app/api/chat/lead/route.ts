// Ai애디 '담당자와 직접 상담' 접수. 담당자 메일(CHAT_LEAD_TO, 기본 contact@adbles.com+adbleseddy@muse.ai)로 대화 요약·내용과 함께 보낸다.
import { clientIp, json, limited, originAllowed } from "../../../../lib/chat-guard";
import { mailReady, sendLeadMail } from "../../../../lib/chat-mail";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const str = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

function parseContact(raw: string) {
  if (EMAIL_RE.test(raw)) return { email: raw.toLowerCase(), phone: "" };
  const d = raw.replace(/[\s\-().+]/g, "").replace(/^82(?=1)/, "0");
  if (/^01[016789]\d{7,8}$/.test(d) || /^0(2|[3-6][1-5]|70)\d{7,8}$/.test(d)) {
    const phone = d.length === 11 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : d;
    return { email: "", phone };
  }
  return null;
}

export async function POST(request: Request) {
  if (!originAllowed(request)) return json({ error: "허용되지 않은 요청이에요." }, 403);
  const ip = clientIp(request);
  if (limited(`lead:${ip}`, 5, 3_600_000)) return json({ error: "잠시 뒤 다시 시도해 주세요." }, 429);

  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json({ error: "요청 형식을 확인해 주세요." }, 400);
  }
  if (b.website) return json({ ok: true }); // 봇용 숨김 칸
  const contact = parseContact(str(b.contact, 100));
  if (!contact) return json({ error: "연락받으실 휴대폰 번호나 이메일을 정확히 적어 주세요.", field: "contact" }, 400);
  if (b.agree !== true) return json({ error: "개인정보 수집·이용에 동의해 주세요.", field: "agree" }, 400);

  const name = str(b.name, 40);
  if (!name) return json({ error: "성함을 적어 주세요.", field: "name" }, 400);
  const message = str(b.message, 1000);
  const page = str(b.page, 200);
  const transcript = (Array.isArray(b.transcript) ? b.transcript : [])
    .slice(-20)
    .map((m) => ({ who: (m as { role?: string })?.role === "user" ? "손님" : "Ai애디", text: str((m as { content?: unknown })?.content, 1200) }))
    .filter((m) => m.text);

  // 파트너 링크(partner.adbles.com/r/...)로 들어온 손님이면 영업코드를 같이 적는다. 계약되면 그룹웨어 > 파트너 관리에서 이 코드로 주문을 등록한다.
  const refCode = (/(?:^|;\s*)adb_ref=(ad[a-z0-9]{5})(?:;|$)/i.exec(request.headers.get("cookie") || "")?.[1] || "").toLowerCase();
  const who = [name || "이름 없음", contact.phone || contact.email].join(" · ") + (refCode ? ` · 파트너 ${refCode}` : "");
  const firstAsk = transcript.find((m) => m.who === "손님")?.text || message || "-";
  const summary = `상담 요약: ${firstAsk.slice(0, 160)}${transcript.length ? ` (대화 ${transcript.length}건)` : ""}`;
  const lines = [
    "애드블스 Ai애디에서 연락처가 접수됐습니다.",
    summary,
    "",
    `이름: ${name || "-"}`,
    `연락처: ${contact.phone || contact.email}`,
    ...(refCode ? [`파트너 영업코드: ${refCode} (계약되면 그룹웨어 > 관리자 > 파트너 관리에서 주문 등록)`] : []),
    `문의 내용: ${message || "-"}`,
    `보던 페이지: ${page || "-"}`,
    `접수 시각: ${new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}`,
    "",
    "[Ai애디 대화]",
    ...(transcript.length ? transcript.map((m) => `${m.who}: ${m.text}`) : ["(대화 없음)"]),
  ];
  const html = `<div style="font:15px/1.7 -apple-system,'Malgun Gothic',sans-serif;max-width:600px;color:#172025">
<p style="font-size:18px;font-weight:700;margin:0 0 10px">Ai애디 연락처 접수</p>
<table style="border-collapse:collapse;font-size:15px">
<tr><td style="padding:4px 14px 4px 0;color:#5b6b72">이름</td><td><b>${esc(name || "-")}</b></td></tr>
<tr><td style="padding:4px 14px 4px 0;color:#5b6b72">연락처</td><td><b>${esc(contact.phone || contact.email)}</b></td></tr>${refCode ? `
<tr><td style="padding:4px 14px 4px 0;color:#5b6b72">파트너 영업코드</td><td><b style="color:#c2560c">${esc(refCode)}</b> <span style="color:#687087;font-size:13px">계약되면 그룹웨어 &gt; 파트너 관리에서 주문 등록</span></td></tr>` : ""}
<tr><td style="padding:4px 14px 4px 0;color:#5b6b72;vertical-align:top">문의 내용</td><td style="white-space:pre-wrap">${esc(message || "-")}</td></tr>
<tr><td style="padding:4px 14px 4px 0;color:#5b6b72">보던 페이지</td><td>${esc(page || "-")}</td></tr>
</table>
<p style="margin:18px 0 6px;font-weight:700">Ai애디 대화</p>
<div style="background:#f4f7f8;border-radius:10px;padding:12px 14px">${
    transcript.length
      ? transcript.map((m) => `<p style="margin:0 0 8px;white-space:pre-wrap"><b style="color:${m.who === "손님" ? "#c2560c" : "#23767f"}">${m.who}</b> ${esc(m.text)}</p>`).join("")
      : "<p style=\"margin:0\">(대화 없음)</p>"
  }</div>
<p style="font-size:12px;color:#687087;margin-top:18px">adbles.com Ai애디에서 자동으로 보낸 메일입니다. 손님 동의를 받은 연락처이며 상담 목적으로만 씁니다.</p></div>`;

  // 메일이 실패해도 서버 기록(Cloudflare 로그)에는 남긴다
  console.log("[chat-lead]", JSON.stringify({ name, contact: contact.phone || contact.email, message: message.slice(0, 200), page, ref: refCode || undefined }));
  if (!mailReady()) {
    console.error("[chat-lead] SMTP_USER/SMTP_PASSWORD 없음");
    return json({ error: "접수 준비 중이에요. 잠시 뒤 다시 시도해 주세요." }, 503);
  }
  try {
    await sendLeadMail({ subject: `[애드블스 Ai애디] 상담 요청 · ${who}`, text: lines.join("\n"), html, replyTo: contact.email || undefined });
  } catch (e) {
    console.error("[chat-lead] 메일 실패", String(e).slice(0, 200));
    return json({ error: "접수 중 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요." }, 502);
  }
  return json({ ok: true });
}
