// web.adbles.com / auto.adbles.com 이전용 워커.
// 원본 서비스(m.bizhelp.kr / on.bizhelp.kr)의 화면·신청·결제·관리 기능을 그대로 쓰면서
// 주소만 adbles.com 하위 도메인으로 보여준다. 원본 쪽 DB·비밀값·결제 연동은 건드리지 않는다.
// ORIGIN_HOST: 이 워커가 대신 받아 줄 원본 호스트. HOST_MAP: 응답 안에서 바꿔 쓸 주소 목록.

const TEXT_TYPES = /^(text\/|application\/(javascript|json|xml|rss\+xml|atom\+xml|manifest\+json|ld\+json)|image\/svg\+xml)/i;

function parseMap(env) {
  try { return JSON.parse(env.HOST_MAP || '{}'); } catch { return {}; }
}

function rewriteText(s, map) {
  for (const [from, to] of Object.entries(map)) s = s.split(from).join(to);
  return s;
}

function reverse(map) {
  const r = {};
  for (const [a, b] of Object.entries(map)) r[b] = a;
  return r;
}

export default {
  async fetch(request, env) {
    const map = parseMap(env);
    const back = reverse(map);
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, `https://${env.ORIGIN_HOST}`);

    const headers = new Headers(request.headers);
    for (const h of ['origin', 'referer']) {
      const v = headers.get(h);
      if (v) headers.set(h, rewriteText(v, back));
    }
    headers.set('x-forwarded-host', url.host);
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) headers.set('x-forwarded-for', ip);
    headers.delete('host');
    headers.delete('cf-connecting-ip');

    const init = { method: request.method, headers, redirect: 'manual' };
    if (!['GET', 'HEAD'].includes(request.method)) init.body = request.body;

    const res = await fetch(target.toString(), init);
    const out = new Headers(res.headers);

    const loc = out.get('location');
    if (loc) out.set('location', rewriteText(loc, map));

    // 쿠키는 원본 도메인에 묶이지 않게 Domain 속성을 뺀다.
    const cookies = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    if (cookies.length) {
      out.delete('set-cookie');
      for (const c of cookies) out.append('set-cookie', c.replace(/;\s*domain=[^;]*/gi, ''));
    }

    const type = out.get('content-type') || '';
    if (request.method === 'HEAD' || !TEXT_TYPES.test(type) || res.status === 204 || res.status === 304) {
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
    }
    // 실시간 스트림(채팅 등)은 그대로 흘려보낸다.
    if (/text\/event-stream/i.test(type)) {
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
    }
    const body = rewriteText(await res.text(), map);
    out.delete('content-length');
    out.delete('content-encoding');
    out.delete('etag');
    return new Response(body, { status: res.status, statusText: res.statusText, headers: out });
  },
};
