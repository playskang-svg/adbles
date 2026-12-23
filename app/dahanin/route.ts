import { NextResponse } from "next/server";

// 대한인력 슬러그 변경: /dahanin → /deahanin (2026-12-23)
export function GET(request: Request) {
  const url = new URL(request.url);
  url.pathname = "/deahanin";
  return NextResponse.redirect(url, 308);
}
