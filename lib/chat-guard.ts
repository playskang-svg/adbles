// 챗봇 API 보호: 허용한 사이트에서 온 요청만 받고, 같은 IP의 연타를 막는다(크레딧 보호).
// 서버 인스턴스 안에서만 세는 간단한 한도라 완벽하지는 않다. 답 길이·대화 길이 제한과 함께 쓴다.

const ALLOWED = [/^https:\/\/(www\.)?adbles\.com$/, /^https:\/\/adbles-com\.[a-z0-9-]+\.workers\.dev$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];

export function originAllowed(request: Request) {
  const o = request.headers.get("origin");
  if (!o) return false;
  return ALLOWED.some((re) => re.test(o));
}

export function clientIp(request: Request) {
  return request.headers.get("cf-connecting-ip") || (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
}

const hits = new Map<string, number[]>();
/** key 로 windowMs 안에 max 번을 넘으면 true(막힘) */
export function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(key) || []).filter((t) => t > now - windowMs);
  if (list.length >= max) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  return false;
}

export const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });
