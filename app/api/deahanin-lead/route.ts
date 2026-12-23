import { NextResponse } from "next/server";

// 대한인력 전용 상담 접수 중계: web.adbles.com/api/lead 로 안전하게 전달한다.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "입력 내용을 확인해 주세요." }, { status: 400 });
  }
  const s = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const type = s("type", 40) || "기업 인력 요청";
  const company = s("company", 80);
  const name = s("name", 40);
  const phone = s("phone", 30);
  const memo = s("message", 600);
  const website = s("website", 100);
  if (website) return NextResponse.json({ ok: true });
  if (!name || !phone) {
    return NextResponse.json({ error: "성함과 연락처를 입력해 주세요." }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{9,20}$/.test(phone)) {
    return NextResponse.json({ error: "연락처 형식을 확인해 주세요." }, { status: 400 });
  }
  const message = [
    "[업체] 대한인력 주식회사",
    "[유입] adbles.com/deahanin/contact",
    `[구분] ${type}`,
    company ? `[회사/현장] ${company}` : "",
    memo ? `[내용] ${memo}` : "",
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 1000);

  try {
    const r = await fetch("https://web.adbles.com/api/lead", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        referer: "https://web.adbles.com/",
        origin: "https://web.adbles.com",
      },
      body: JSON.stringify({
        name,
        phone,
        email: "contact@adbles.com",
        message,
        page: "adbles.com/deahanin/contact",
        website: "",
      }),
    });
    const data = (await r.json().catch(() => ({}))) as { error?: string };
    if (!r.ok || data.error) {
      return NextResponse.json({ error: data.error || "접수 중 문제가 발생했습니다." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "접수 중 문제가 발생했습니다. 전화(010-7102-4129)로 문의해 주세요." }, { status: 502 });
  }
}
