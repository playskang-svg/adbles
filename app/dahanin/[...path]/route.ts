import { NextResponse } from "next/server";

// 대한인력 슬러그 변경: /dahanin/* → /deahanin/* (2026-12-23)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const url = new URL(request.url);
  url.pathname = `/deahanin/${path.join("/")}`;
  return NextResponse.redirect(url, 308);
}
