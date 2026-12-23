import { NextResponse } from "next/server";

// 한주소오피스 전용 접수: 기존 web.adbles.com 상담 신청 백엔드(/api/lead)로 서버에서 전달한다.
// 브라우저 직접 호출은 CORS로 막혀 있어 이 경로가 중계한다. 성공은 백엔드 응답이 ok일 때만 알린다.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "입력 내용을 확인해 주세요." }, { status: 400 });
  }
  const s = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const company = s("company", 80);
  const name = s("name", 40);
  const phone = s("phone", 30);
  const email = s("email", 80);
  const current = s("current", 300);
  const leak = s("leak", 40);
  const memo = s("memo", 500);
  const website = s("website", 100); // 허니팟
  if (website) return NextResponse.json({ ok: true });
  if (!company || !name || !phone || !email) {
    return NextResponse.json({ error: "회사명, 담당자, 연락처, 이메일을 적어 주세요." }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{9,20}$/.test(phone)) {
    return NextResponse.json({ error: "연락처 형식을 확인해 주세요." }, { status: 400 });
  }
  const message = [
    "[상품] 한주소오피스",
    "[유입] adbles.com/hanjuso-office",
    `[회사] ${company}`,
    `[지금 쓰는 방식] ${current || "미기재"}`,
    `[가장 새는 지점] ${leak || "미선택"}`,
    memo ? `[남길 말] ${memo}` : "",
  ].filter(Boolean).join("\n").slice(0, 1000);
  try {
    const r = await fetch("https://web.adbles.com/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://web.adbles.com/", origin: "https://web.adbles.com" },
      body: JSON.stringify({ name, phone, email, message, page: "adbles.com/hanjuso-office/apply", website: "" }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.error) {
      return NextResponse.json({ error: data.error || "접수하지 못했습니다. 잠시 뒤 다시 보내 주세요." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "접수하지 못했습니다. 잠시 뒤 다시 보내 주세요." }, { status: 502 });
  }
}
