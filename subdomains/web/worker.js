// web.adbles.com / auto.adbles.com 이전용 워커.
// 원본 서비스(m.bizhelp.kr / on.bizhelp.kr)의 화면·신청·결제·관리 기능을 그대로 쓰면서
// 주소만 adbles.com 하위 도메인으로 보여준다. 원본 쪽 DB·비밀값·결제 연동은 건드리지 않는다.
// ORIGIN_HOST: 이 워커가 대신 받아 줄 원본 호스트. HOST_MAP: 응답 안에서 바꿔 쓸 주소 목록.
// TEXT_MAP: HTML 화면에서만 바꿔 쓸 글자(사이트 이름 등). INJECT_CSS: HTML </head> 앞에 넣을 스타일.

import { handlePrint, isPrintPath, printNav } from './print/server.js';

const TEXT_TYPES = /^(text\/|application\/(javascript|json|xml|rss\+xml|atom\+xml|manifest\+json|ld\+json)|image\/svg\+xml)/i;

function parseMap(env) {
  try { return JSON.parse(env.HOST_MAP || '{}'); } catch { return {}; }
}

function rewriteText(s, map) {
  for (const [from, to] of Object.entries(map)) s = s.split(from).join(to);
  return s;
}

function injectHtml(s, env) {
  let textMap = {};
  try { textMap = JSON.parse(env.TEXT_MAP || '{}'); } catch { textMap = {}; }
  s = rewriteText(s, textMap);
  if (env.INJECT_CSS && s.includes('</head>')) s = s.replace('</head>', '<style>' + env.INJECT_CSS + '</style></head>');
  return s;
}

function reverse(map) {
  const r = {};
  for (const [a, b] of Object.entries(map)) r[b] = a;
  return r;
}

// ---------- 애드블스 파트너 추적 ----------
// 파트너 링크(partner.adbles.com/r/코드/상품)를 누르면 .adbles.com 에 adb_ref 쿠키(90일)가 남는다.
// web.adbles.com/?ref=코드 로 바로 들어와도 같은 쿠키를 남긴다.
// 주문(POST /api/order)이 만들어지면 쿠키의 코드와 주문 토큰을 파트너 시스템(그룹웨어 Worker)에 알린다.
// 결제·취소 상태는 파트너 시스템이 원본 /api/order/<token> 으로 따로 확인한다.
// 비밀값: PARTNER_HOOK_KEY (그룹웨어 Worker 와 같은 값). 바인딩: PARTNER (서비스 adbles-groupware).
const REF_RE = /^ad[a-z0-9]{5}$/;
const REF_DAYS = 90;
const cookieOf = (request, name) => ((request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(name + '=')) || '').slice(name.length + 1);
const refCookie = (code) => `adb_ref=${code}; Path=/; Domain=adbles.com; Secure; SameSite=Lax; Max-Age=${REF_DAYS * 86400}`;

// 상담 신청(POST /api/lead, 맞춤형 상품 ERP·그룹웨어, AI 시범·본 구축)도 접수 번호(id)와 코드를 알린다(2026-12-17).
async function notifyPartner(env, path, payload) {
  if (!env.PARTNER_HOOK_KEY) return;
  const req = new Request(`https://partner.adbles.com/api/hook/${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-partner-key': env.PARTNER_HOOK_KEY },
    body: JSON.stringify(payload),
  });
  try {
    const r = env.PARTNER ? await env.PARTNER.fetch(req) : await fetch(req);
    if (!r.ok) console.error('partner hook', r.status);
  } catch (e) {
    console.error('partner hook', e && e.message);
  }
}

export default {
  async fetch(request, env, ctx) {
    const map = parseMap(env);
    const back = reverse(map);
    const url = new URL(request.url);
    const refFromUrl = (url.searchParams.get('ref') || '').toLowerCase();
    const refCode = REF_RE.test(refFromUrl) ? refFromUrl : cookieOf(request, 'adb_ref').toLowerCase();
    // 명함·인쇄 주문(/print, /api/print/*, /admin/print)은 이 워커가 직접 처리한다(원본 m.bizhelp.kr 과 무관).
    if (isPrintPath(url.pathname)) {
      const pr = await handlePrint(request, env, ctx, REF_RE.test(refCode) ? refCode : '');
      if (pr) {
        if (request.method === 'GET' && REF_RE.test(refFromUrl)) pr.headers.append('set-cookie', refCookie(refFromUrl));
        return pr;
      }
    }
    const isOrder = request.method === 'POST' && url.pathname === '/api/order' && REF_RE.test(refCode);
    const isLead = request.method === 'POST' && url.pathname === '/api/lead' && REF_RE.test(refCode);
    let orderBody = null;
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
    if (isOrder || isLead) {
      const raw = await request.text();
      try { orderBody = JSON.parse(raw); } catch { orderBody = null; }
      init.body = raw;
    } else if (!['GET', 'HEAD'].includes(request.method)) init.body = request.body;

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
    if (request.method === 'GET' && REF_RE.test(refFromUrl)) out.append('set-cookie', refCookie(refFromUrl));

    const type = out.get('content-type') || '';
    if (request.method === 'HEAD' || !TEXT_TYPES.test(type) || res.status === 204 || res.status === 304) {
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
    }
    // 실시간 스트림(채팅 등)은 그대로 흘려보낸다.
    if (/text\/event-stream/i.test(type)) {
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
    }
    let body = rewriteText(await res.text(), map);
    if (/text\/html/i.test(type)) body = await printNav(injectHtml(body, env), env);
    if (isOrder && res.ok && orderBody) {
      let token = '';
      try { token = String(JSON.parse(body).token || ''); } catch { token = ''; }
      if (token) {
        const job = notifyPartner(env, 'order', {
          code: refCode, token,
          name: orderBody.name, email: orderBody.email, phone: orderBody.phone,
          method: orderBody.method, plan: orderBody.plan,
        });
        if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
      }
    }
    if (isLead && res.ok && orderBody) {
      let id = 0;
      try { id = Number(JSON.parse(body).id) || 0; } catch { id = 0; }
      if (id > 0) {
        const job = notifyPartner(env, 'lead', {
          code: refCode, lead_id: id,
          name: orderBody.name, email: orderBody.email, phone: orderBody.phone,
          message: String(orderBody.message || '').slice(0, 1000),
        });
        if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
      }
    }
    out.delete('content-length');
    out.delete('content-encoding');
    out.delete('etag');
    return new Response(body, { status: res.status, statusText: res.statusText, headers: out });
  },
};
