// 애드블스 명함·인쇄 주문 서버 (web.adbles.com/print, 2026-12-17)
// 흐름: 시안 선택 → 정보 입력 → 미리보기 → 주문 생성(pending) → 파일 업로드 → 페이앱 결제창
//       → 페이앱 통보(feedback, paid) → 와우프레스 전송(API 연동 전에는 관리자 수동 접수) → 관리자 /admin/print
// 바인딩: PRINT_DB (D1 adbles-print), PRINT_FILES (KV adbles-print-files)
// 변수: PRINT_OPEN ("true" 일 때만 일반 고객 주문·결제 허용. 그 전에는 관리자만 시험 주문 가능)
// 비밀값(wrangler secret put): PRINT_ADMIN_TOKEN, PAYAPP_USER_ID, PAYAPP_LINK_KEY, PAYAPP_LINK_VAL, (선택) PAYAPP_API_KEY,
//                            (선택, 와우 제휴 승인 후) WOW_API_URL, WOW_API_TOKEN
// 원칙: 비밀값은 환경변수만, 카드정보는 받지 않음(페이앱 결제창), 로그에 이름·전화·주소를 남기지 않음.
import { printPage, statusPage, adminPage } from './pages.js';

const MAX_FILE = 20 * 1024 * 1024;
const FILE_TTL = 60 * 60 * 24 * 400; // 고객 파일은 약 13개월 뒤 자동 삭제(재주문·분쟁 대응 기간)
const PAYAPP_ENDPOINT = 'https://api.payapp.kr/oapi/v2';
const PHONE_RE = /^01[016789]\d{7,8}$/;
const NO_RE = /^P\d{8}[A-Z0-9]{6}$/;
const TEMPLATES = ['modern', 'center', 'panel', 'dark', 'upload'];
const THEMES = ['navy', 'black', 'forest', 'wine'];
const CANCEL_STATES = ['8', '9', '16', '31', '32', '64'];
const PRINT_STATUS = ['waiting', 'manual', 'sent', 'printing', 'shipped', 'done', 'failed', 'test', 'cancelled'];
const SETTING_KEYS = {
  margin_rate: 'rate', ship_fee: 'int', ship_free_over: 'int', wow_ship_cost: 'int', wow_ship_free_over: 'int',
  nav_on: 'bool', banner_text: 'text', lead_days: 'text', biz_info: 'text',
};
const ADMIN_TTL = 12 * 3600;

const json = (d, status = 200, extra = {}) => new Response(JSON.stringify(d), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
});
const page = (body, index) => new Response(body, {
  headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', ...(index ? {} : { 'x-robots-tag': 'noindex, nofollow' }) },
});
const cookieOf = (request, name) => ((request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(name + '=')) || '').slice(name.length + 1);
const clean = (v, n) => String(v ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, n);
const digits = (v) => String(v ?? '').replace(/\D/g, '');
const parse = (s, d = null) => { try { return JSON.parse(s); } catch { return d; } };
const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
const isOpen = (env) => env.PRINT_OPEN === 'true';
const kst = () => new Date(Date.now() + 9 * 3600e3);

function safeEq(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function sha256hex(s) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
async function hmacHex(key, msg) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg)));
}
function newOrderNo() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const d = kst().toISOString().slice(0, 10).replace(/-/g, '');
  return 'P' + d + Array.from(crypto.getRandomValues(new Uint8Array(6)), (v) => A[v % 32]).join('');
}
const newToken = () => b64u(crypto.getRandomValues(new Uint8Array(18)));

// ---------- 설정·가격 (60초 캐시) ----------
let SET = null; let SET_AT = 0; let RULES = null; let RULES_AT = 0;
async function settings(env) {
  if (SET && Date.now() - SET_AT < 60000) return SET;
  const { results } = await env.PRINT_DB.prepare('SELECT k, v FROM print_settings').all();
  SET = Object.fromEntries(results.map((r) => [r.k, r.v])); SET_AT = Date.now();
  return SET;
}
async function rules(env) {
  if (RULES && Date.now() - RULES_AT < 60000) return RULES;
  const { results } = await env.PRINT_DB.prepare('SELECT * FROM print_price_rules ORDER BY product_code, id').all();
  RULES = results; RULES_AT = Date.now();
  return RULES;
}
function priceOf(rule, s) {
  const m = rule.margin_rate !== null && rule.margin_rate !== undefined ? Number(rule.margin_rate) : Number(s.margin_rate || 0.2);
  const sale = Math.ceil((rule.cost_price * (1 + m)) / 100) * 100;
  // 고객 택배비는 항상 받는다. ship_free_over 를 0보다 크게 넣었을 때만 그 금액 이상 무료(2026-12-18 사용자 지시: 택배비는 받는다).
  const freeOver = Number(s.ship_free_over || 0);
  const shipFee = freeOver > 0 && sale >= freeOver ? 0 : Number(s.ship_fee || 3000);
  const shipCost = rule.cost_price >= Number(s.wow_ship_free_over || 20000) ? 0 : Number(s.wow_ship_cost || 2970);
  return { cost: rule.cost_price, margin: m, sale, shipFee, shipCost, total: sale + shipFee };
}
async function publicConfig(env, admin) {
  const [s, rs] = await Promise.all([settings(env), rules(env)]);
  return {
    open: isOpen(env), admin: !!admin,
    lead_days: s.lead_days || '', biz_info: s.biz_info || '', banner_text: s.banner_text || '',
    ship_fee: Number(s.ship_fee || 3000), ship_free_over: Number(s.ship_free_over || 0),
    rules: rs.filter((r) => r.active).map((r) => { const p = priceOf(r, s); return { product: r.product_code, key: r.option_key, label: r.label, sale: p.sale, ship: p.shipFee, total: p.total }; }),
  };
}

// ---------- 주문 ----------
const getOrder = (env, no) => env.PRINT_DB.prepare('SELECT * FROM print_orders WHERE order_no = ?').bind(no).first();
const needFiles = (o, opt) => (o.template_id === 'upload' ? (opt.side === 'double' ? ['front', 'back'] : ['front']) : ['design']);
function filesOf(o) {
  const have = [];
  if (o.design_file_url) have.push('design');
  for (const k of parse(o.user_file_url, []) || []) if (!have.includes(k)) have.push(k);
  return have;
}
function maskName(n) { const a = Array.from(String(n || '')); return a.length <= 1 ? a.join('') : a[0] + '*'.repeat(a.length - 2) + (a.length > 2 ? a[a.length - 1] : '*'); }
function publicView(o, s) {
  const opt = parse(o.option_json, {}) || {};
  return {
    order_no: o.order_no, label: opt.label || '', template: o.template_id, amount: o.sale_price + o.ship_fee,
    sale: o.sale_price, ship: o.ship_fee, pay_status: o.pay_status, print_status: o.print_status, invoice_no: o.invoice_no || '',
    created_at: o.created_at, paid_at: o.paid_at, name: maskName(o.customer_name), lead_days: s.lead_days || '',
    need: needFiles(o, opt), have: filesOf(o), test: !!o.is_test,
  };
}
const tokenOk = (o, t) => !!o && !!o.upload_token && safeEq(o.upload_token, t);

function pickDesign(d) {
  d = d && typeof d === 'object' ? d : {};
  const out = {};
  for (const k of ['company', 'name', 'title', 'phone', 'tel', 'email', 'web', 'addr', 'slogan', 'qrUrl']) out[k] = clean(d[k], k === 'addr' ? 80 : 60);
  out.qr = !!d.qr;
  out.theme = THEMES.includes(d.theme) ? d.theme : 'navy';
  return out;
}

async function createOrder(request, env, refCode, admin) {
  let b;
  try { b = await request.json(); } catch { return json({ error: '요청을 읽지 못했어요. 새로고침 후 다시 시도해 주세요.' }, 400); }
  if (!isOpen(env) && !admin) return json({ error: '명함 주문은 오픈 준비 중이에요. 시안 만들기와 가격 확인만 먼저 해 보실 수 있어요.', code: 'closed' }, 403);
  const s = await settings(env);
  const product = String(b.product || '');
  const opt = { side: String(b.side || ''), coat: String(b.coat || ''), paper: String(b.paper || ''), qty: String(b.qty || '') };
  const key = [opt.side, opt.coat, opt.paper, opt.qty].join('|');
  const rule = (await rules(env)).find((r) => r.product_code === product && r.option_key === key && r.active);
  if (!rule) return json({ error: '선택한 옵션을 찾지 못했어요. 옵션을 다시 골라 주세요.' }, 400);
  const tpl = String(b.template || '');
  if (!TEMPLATES.includes(tpl)) return json({ error: '시안을 골라 주세요.' }, 400);
  const name = clean(b.name, 30); const phone = digits(b.phone);
  const zip = digits(b.zip).slice(0, 5); const addr1 = clean(b.addr1, 200); const addr2 = clean(b.addr2, 100); const memo = clean(b.memo, 200);
  if (!name) return json({ error: '받는 분 이름을 적어 주세요.' }, 400);
  if (!PHONE_RE.test(phone)) return json({ error: '받는 분 휴대폰 번호를 확인해 주세요.' }, 400);
  if (zip.length !== 5 || !addr1) return json({ error: '배송 주소를 주소 찾기로 넣어 주세요.' }, 400);
  if (!(b.agree && b.agree.proof && b.agree.privacy && b.agree.refund)) return json({ error: '확인 항목 3개에 모두 체크해 주세요.' }, 400);
  let design = null;
  if (tpl !== 'upload') {
    design = pickDesign(b.design);
    if (!design.name || !design.phone) return json({ error: '명함에 들어갈 이름과 휴대폰 번호를 적어 주세요.' }, 400);
  }
  const test = !!(admin && b.test === true);
  const p = priceOf(rule, s);
  const option = { product, ...opt, qty: Number(opt.qty), label: rule.label, theme: design ? design.theme : null, wow: parse(rule.wow_json, null) };
  const token = newToken();
  const ref = /^ad[a-z0-9]{5}$/.test(refCode || '') ? refCode : null;
  for (let i = 0; i < 4; i++) {
    const no = newOrderNo();
    try {
      await env.PRINT_DB.prepare(
        `INSERT INTO print_orders (order_no, ref_code, product_code, template_id, option_json, design_json, customer_name, customer_phone,
          ship_zip, ship_addr1, ship_addr2, memo, cost_price, ship_cost, sale_price, ship_fee, margin_rate, upload_token, is_test, print_status)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      ).bind(no, ref, product, tpl, JSON.stringify(option), design ? JSON.stringify(design) : null, name, phone,
        zip, addr1, addr2 || null, memo || null, test ? 0 : p.cost, test ? 0 : p.shipCost, test ? 1000 : p.sale, test ? 0 : p.shipFee, p.margin,
        token, test ? 1 : 0, test ? 'test' : 'waiting').run();
      const o = { template_id: tpl };
      return json({ order_no: no, token, amount: test ? 1000 : p.total, need: needFiles(o, opt) });
    } catch (e) {
      if (!/UNIQUE/i.test(String(e && e.message))) throw e;
    }
  }
  return json({ error: '주문번호를 만들지 못했어요. 다시 시도해 주세요.' }, 500);
}

function sniff(u) {
  if (u.length > 4 && u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44 && u[3] === 0x46) return 'application/pdf';
  if (u.length > 3 && u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) return 'image/jpeg';
  if (u.length > 8 && u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47) return 'image/png';
  return null;
}

async function uploadFile(request, env, no, kind, t) {
  const o = await getOrder(env, no);
  if (!tokenOk(o, t)) return json({ error: '주문을 찾지 못했어요.' }, 404);
  if (o.pay_status !== 'pending') return json({ error: '결제가 끝난 주문은 파일을 바꿀 수 없어요. 문의해 주세요.' }, 409);
  if (Date.now() - Date.parse(o.created_at.replace(' ', 'T') + 'Z') > 24 * 3600e3) return json({ error: '주문한 지 하루가 지나 새로 주문해 주세요.' }, 409);
  const opt = parse(o.option_json, {}) || {};
  if (!needFiles(o, opt).includes(kind)) return json({ error: '이 주문에 필요한 파일이 아니에요.' }, 400);
  const len = Number(request.headers.get('content-length') || 0);
  if (len > MAX_FILE) return json({ error: '파일은 20MB까지 올릴 수 있어요.' }, 413);
  const buf = new Uint8Array(await request.arrayBuffer());
  if (!buf.length) return json({ error: '빈 파일이에요.' }, 400);
  if (buf.length > MAX_FILE) return json({ error: '파일은 20MB까지 올릴 수 있어요.' }, 413);
  const type = sniff(buf);
  if (!type || (kind === 'design' && type !== 'application/pdf')) return json({ error: 'PDF, JPG, PNG 파일만 올릴 수 있어요.' }, 415);
  let fname = '';
  try { fname = clean(decodeURIComponent(request.headers.get('x-file-name') || ''), 80); } catch { fname = ''; }
  const key = `f/${no}/${kind}`;
  await env.PRINT_FILES.put(key, buf, { metadata: { type, size: buf.length, name: fname || kind }, expirationTtl: FILE_TTL });
  if (kind === 'design') {
    await env.PRINT_DB.prepare("UPDATE print_orders SET design_file_url = ?, updated_at = datetime('now') WHERE id = ?").bind('kv:' + key, o.id).run();
  } else {
    const list = parse(o.user_file_url, []) || [];
    if (!list.includes(kind)) list.push(kind);
    await env.PRINT_DB.prepare("UPDATE print_orders SET user_file_url = ?, updated_at = datetime('now') WHERE id = ?").bind(JSON.stringify(list), o.id).run();
  }
  return json({ ok: true, kind, type, size: buf.length });
}

// ---------- 페이앱 ----------
const payapp = (env) => ({ userId: env.PAYAPP_USER_ID, linkKey: env.PAYAPP_LINK_KEY, linkVal: env.PAYAPP_LINK_VAL, apiKey: env.PAYAPP_API_KEY });
const payappReady = (env) => { const p = payapp(env); return !!(p.userId && p.linkKey && p.linkVal); };

async function startPay(request, env, no, t, admin, origin) {
  const o = await getOrder(env, no);
  if (!tokenOk(o, t)) return json({ error: '주문을 찾지 못했어요.' }, 404);
  if (o.pay_status === 'paid') return json({ paid: true });
  if (o.pay_status !== 'pending') return json({ error: '이미 취소된 주문이에요. 새로 주문해 주세요.' }, 409);
  if (!isOpen(env) && !admin) return json({ error: '명함 주문은 오픈 준비 중이에요.', code: 'closed' }, 403);
  const opt = parse(o.option_json, {}) || {};
  const missing = needFiles(o, opt).filter((k) => !filesOf(o).includes(k));
  if (missing.length) return json({ error: '인쇄 파일이 아직 올라가지 않았어요. 다시 시도해 주세요.', missing }, 409);
  if (!payappReady(env)) return json({ error: '카드 결제 연결을 준비하고 있어요. 주문서는 저장됐어요.', code: 'pay_not_ready', order_no: no }, 503);
  const P = payapp(env);
  const total = o.sale_price + o.ship_fee;
  const r = await fetch(PAYAPP_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded; charset=utf-8' },
    body: new URLSearchParams({
      cmd: 'payrequest', userid: P.userId,
      goodname: `${o.is_test ? '[테스트] ' : ''}애드블스 ${opt.label || '명함'}`.slice(0, 60),
      price: String(total), recvphone: o.customer_phone,
      memo: `애드블스 명함 주문 ${no}`, smsuse: 'n',
      feedbackurl: `${origin}/api/print/pay/feedback`,
      returnurl: `${origin}/print/done?no=${no}&t=${encodeURIComponent(t)}`,
      var1: no, checkretry: 'y',
    }),
  });
  const res = Object.fromEntries(new URLSearchParams(await r.text()));
  if (res.state !== '1' || !res.payurl) {
    await env.PRINT_DB.prepare("UPDATE print_orders SET fail_reason = ?, updated_at = datetime('now') WHERE id = ?").bind(`결제창 요청 실패: ${res.errorMessage || r.status}`.slice(0, 300), o.id).run();
    return json({ error: res.errorMessage || '결제창을 열지 못했어요. 잠시 뒤 다시 시도해 주세요.' }, 502);
  }
  await env.PRINT_DB.prepare("UPDATE print_orders SET pay_mul_no = ?, updated_at = datetime('now') WHERE id = ?").bind(String(res.mul_no || ''), o.id).run();
  return json({ payurl: res.payurl });
}

// 페이앱 결제 통보(서버→서버). 검증: userid·linkkey·linkval(+hash), 주문번호(var1), 금액. 같은 통보가 여러 번 와도 한 번만 처리한다.
async function payFeedback(request, env, ctx) {
  if (!payappReady(env)) return new Response('FAIL', { status: 400 });
  const P = payapp(env);
  const f = Object.fromEntries(new URLSearchParams(await request.text()));
  let bad = null;
  if (!safeEq(f.userid, P.userId)) bad = 'userid';
  else if (!safeEq(f.linkkey, P.linkKey)) bad = 'linkkey';
  else if (!safeEq(f.linkval, P.linkVal)) bad = 'linkval';
  else if (P.apiKey && f.hash && f.hash.toLowerCase() !== await sha256hex(String(f.userid) + String(f.responsedate) + P.apiKey)) bad = 'hash';
  const no = String(f.var1 || '');
  const o = !bad && NO_RE.test(no) ? await getOrder(env, no) : null;
  if (!bad && !o) bad = 'order';
  const state = String(f.pay_state || '');
  const price = Number(f.price);
  if (!bad && state === '4' && price !== o.sale_price + o.ship_fee) bad = 'price';
  const raw = {};
  for (const k of ['mul_no', 'pay_state', 'price', 'pay_type', 'pay_date', 'reqdate', 'canceldate', 'var1', 'card_name']) if (f[k] !== undefined) raw[k] = String(f[k]).slice(0, 60);
  const mul = String(f.mul_no || '-').slice(0, 40);
  const ins = await env.PRINT_DB.prepare('INSERT OR IGNORE INTO pay_events (order_no, mul_no, pay_state, price, verdict, raw_json) VALUES (?,?,?,?,?,?)')
    .bind(o ? o.order_no : (NO_RE.test(no) ? no : null), mul, state.slice(0, 4), Number.isFinite(price) ? price : null, bad || 'ok', JSON.stringify(raw)).run();
  if (bad) {
    console.error('[print pay] 통보 거절', bad, mul);
    if (bad === 'price' && o) {
      await env.PRINT_DB.prepare("UPDATE print_orders SET need_manual = 1, fail_reason = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(`결제 금액 불일치: 통보 ${price}원, 주문 ${o.sale_price + o.ship_fee}원 (결제번호 ${mul})`, o.id).run();
    }
    return new Response('FAIL', { status: 400 });
  }
  if (!ins.meta.changes) return new Response('SUCCESS'); // 같은 통보 재전송
  if (state === '4') {
    const r = await env.PRINT_DB.prepare(
      "UPDATE print_orders SET pay_status = 'paid', pay_mul_no = ?, pay_type = ?, paid_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND pay_status = 'pending'",
    ).bind(mul, String(f.pay_type || '').slice(0, 10), o.id).run();
    if (r.meta.changes) {
      const job = sendWow(env, o.order_no);
      if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
    } else if (o.pay_status === 'paid' && o.pay_mul_no !== mul) {
      await env.PRINT_DB.prepare("UPDATE print_orders SET need_manual = 1, fail_reason = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(`중복 결제 의심: 결제번호 ${o.pay_mul_no}, ${mul} 중 하나 취소 필요`, o.id).run();
    } else if (o.pay_status === 'cancelled') {
      await env.PRINT_DB.prepare("UPDATE print_orders SET need_manual = 1, fail_reason = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(`취소된 주문에 결제 완료 통보(결제번호 ${mul}): 확인 필요`, o.id).run();
    }
  } else if (CANCEL_STATES.includes(state)) {
    const r = await env.PRINT_DB.prepare(
      "UPDATE print_orders SET pay_status = 'cancelled', cancelled_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND pay_mul_no = ? AND pay_status IN ('pending','paid')",
    ).bind(o.id, mul).run();
    if (r.meta.changes && o.pay_status === 'paid') {
      await env.PRINT_DB.prepare("UPDATE print_orders SET need_manual = 1, print_status = CASE WHEN wow_order_id IS NULL THEN 'cancelled' ELSE print_status END, fail_reason = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(o.wow_order_id ? '결제 취소됨: 와우프레스 주문 취소 여부 확인 필요' : '결제 취소됨', o.id).run();
    }
  }
  return new Response('SUCCESS');
}

// ---------- 와우프레스 ----------
// 와우API는 결제 기능이 없어 선주문 후 미수금으로 정산한다. 규격 문서는 제휴 승인 뒤에 받으므로,
// 그 전에는 결제 완료 주문을 '수동 접수 필요'로 표시하고 관리자가 와우프레스에 직접 접수한 뒤 주문번호를 입력한다.
async function wowSubmit(env, o) {
  // 제휴 승인 후 받은 규격대로 채운다(인증 헤더, 상품·옵션 코드 option_json.wow, 파일 URL, 배송지).
  throw new Error('와우API 규격 확인 전이라 자동 전송을 하지 않아요');
}
async function sendWow(env, no) {
  const o = await getOrder(env, no);
  if (!o || o.pay_status !== 'paid' || o.wow_order_id) return;
  const set = (sql, ...v) => env.PRINT_DB.prepare(sql).bind(...v, o.id).run();
  if (o.is_test) return set("UPDATE print_orders SET print_status = 'test', fail_reason = ?, updated_at = datetime('now') WHERE id = ?", '테스트 주문이라 와우프레스로 보내지 않음');
  if (!(env.WOW_API_URL && env.WOW_API_TOKEN)) {
    return set("UPDATE print_orders SET need_manual = 1, print_status = 'manual', fail_reason = ?, updated_at = datetime('now') WHERE id = ?",
      '와우API 연동 전: 와우프레스에 직접 접수한 뒤 와우 주문번호를 입력해 주세요');
  }
  let last = '';
  for (let i = 0; i < 3; i++) {
    try {
      const id = await wowSubmit(env, o);
      return set("UPDATE print_orders SET wow_order_id = ?, wow_sent_at = datetime('now'), wow_tries = wow_tries + 1, print_status = 'sent', need_manual = 0, fail_reason = NULL, updated_at = datetime('now') WHERE id = ?", String(id));
    } catch (e) {
      last = String((e && e.message) || e).slice(0, 200);
      await set("UPDATE print_orders SET wow_tries = wow_tries + 1 WHERE id = ?");
      if (i < 2) await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  return set("UPDATE print_orders SET need_manual = 1, print_status = 'failed', fail_reason = ?, updated_at = datetime('now') WHERE id = ?", '와우 전송 실패: ' + last);
}

// ---------- 관리자 ----------
async function adminOk(request, env) {
  if (!env.PRINT_ADMIN_TOKEN) return false;
  const [exp, sig] = cookieOf(request, 'padm').split('.');
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return safeEq(sig, await hmacHex(env.PRINT_ADMIN_TOKEN, 'padm.' + exp));
}
async function adminLogin(request, env) {
  const b = await request.json().catch(() => ({}));
  if (!env.PRINT_ADMIN_TOKEN || !safeEq(String(b.token || ''), env.PRINT_ADMIN_TOKEN)) {
    await new Promise((r) => setTimeout(r, 900));
    return json({ error: '관리자 키가 맞지 않아요.' }, 401);
  }
  const exp = Math.floor(Date.now() / 1000) + ADMIN_TTL;
  const sig = await hmacHex(env.PRINT_ADMIN_TOKEN, 'padm.' + exp);
  return json({ ok: true }, 200, { 'set-cookie': `padm=${exp}.${sig}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${ADMIN_TTL}` });
}
function kstStartUtc(kind) {
  const k = kst();
  const y = k.getUTCFullYear(); const m = k.getUTCMonth(); const d = k.getUTCDate();
  const start = kind === 'month' ? Date.UTC(y, m, 1) : Date.UTC(y, m, d);
  return new Date(start - 9 * 3600e3).toISOString().slice(0, 19).replace('T', ' ');
}
async function adminSummary(env) {
  const q = (where, ...v) => env.PRINT_DB.prepare(
    `SELECT COUNT(*) n, COALESCE(SUM(sale_price + ship_fee),0) rev, COALESCE(SUM(cost_price + ship_cost),0) cost FROM print_orders WHERE is_test = 0 AND ${where}`,
  ).bind(...v).first();
  const [today, month, unpaid, manual, pending] = await Promise.all([
    q("pay_status = 'paid' AND paid_at >= ?", kstStartUtc('day')),
    q("pay_status = 'paid' AND paid_at >= ?", kstStartUtc('month')),
    q("pay_status = 'paid' AND wow_order_id IS NOT NULL AND wow_paid = 0"),
    env.PRINT_DB.prepare("SELECT COUNT(*) n FROM print_orders WHERE need_manual = 1 AND pay_status IN ('paid','cancelled')").first(),
    env.PRINT_DB.prepare("SELECT COUNT(*) n FROM print_orders WHERE pay_status = 'pending' AND created_at >= datetime('now','-1 day')").first(),
  ]);
  return { today, month, wow_unpaid: unpaid, manual: manual.n, pending: pending.n, open: isOpen(env), payapp: payappReady(env), wow_api: !!(env.WOW_API_URL && env.WOW_API_TOKEN) };
}
async function adminOrders(env, url) {
  const st = url.searchParams.get('status') || 'all';
  const qx = clean(url.searchParams.get('q'), 40);
  const pg = Math.max(0, Number(url.searchParams.get('page') || 0) | 0);
  const where = []; const v = [];
  if (st === 'paid') where.push("pay_status = 'paid'");
  else if (st === 'pending') where.push("pay_status = 'pending'");
  else if (st === 'cancelled') where.push("pay_status = 'cancelled'");
  else if (st === 'manual') where.push('need_manual = 1');
  else if (st === 'unpaid_wow') where.push("pay_status = 'paid' AND wow_order_id IS NOT NULL AND wow_paid = 0");
  else if (st === 'test') where.push('is_test = 1');
  if (qx) { where.push('(order_no LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ? OR wow_order_id LIKE ?)'); const l = `%${qx}%`; v.push(l, l, `%${digits(qx) || qx}%`, l); }
  const sql = `SELECT order_no, product_code, template_id, option_json, customer_name, customer_phone, sale_price, ship_fee, cost_price, ship_cost,
    pay_status, print_status, wow_order_id, wow_paid, invoice_no, need_manual, fail_reason, is_test, ref_code, created_at, paid_at
    FROM print_orders ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY id DESC LIMIT 51 OFFSET ?`;
  const { results } = await env.PRINT_DB.prepare(sql).bind(...v, pg * 50).all();
  return { orders: results.slice(0, 50).map((r) => ({ ...r, label: (parse(r.option_json, {}) || {}).label || '', option_json: undefined })), more: results.length > 50, page: pg };
}
async function adminOrder(env, no) {
  const o = await getOrder(env, no);
  if (!o) return null;
  const { keys } = await env.PRINT_FILES.list({ prefix: `f/${no}/` });
  const ev = await env.PRINT_DB.prepare('SELECT mul_no, pay_state, price, verdict, received_at FROM pay_events WHERE order_no = ? ORDER BY id').bind(no).all();
  return { order: { ...o, upload_token: undefined, option: parse(o.option_json, {}), design: parse(o.design_json, null) }, files: keys.map((k) => ({ kind: k.name.split('/').pop(), ...(k.metadata || {}) })), events: ev.results };
}
async function adminUpdate(request, env, ctx, no) {
  const o = await getOrder(env, no);
  if (!o) return json({ error: '주문 없음' }, 404);
  const b = await request.json().catch(() => ({}));
  const sets = []; const v = [];
  if (b.wow_order_id !== undefined) {
    const w = clean(b.wow_order_id, 40);
    sets.push('wow_order_id = ?'); v.push(w || null);
    if (w && !o.wow_order_id) { sets.push("wow_sent_at = datetime('now')", 'need_manual = 0', 'fail_reason = NULL'); if (['waiting', 'manual', 'failed'].includes(o.print_status)) sets.push("print_status = 'sent'"); }
  }
  if (b.invoice_no !== undefined) { sets.push('invoice_no = ?'); v.push(clean(b.invoice_no, 40) || null); }
  if (b.print_status !== undefined && PRINT_STATUS.includes(b.print_status)) { sets.push('print_status = ?'); v.push(b.print_status); }
  if (b.wow_paid !== undefined) { sets.push('wow_paid = ?'); v.push(b.wow_paid ? 1 : 0); }
  if (b.need_manual !== undefined) { sets.push('need_manual = ?'); v.push(b.need_manual ? 1 : 0); }
  if (b.admin_memo !== undefined) { sets.push('admin_memo = ?'); v.push(clean(b.admin_memo, 500) || null); }
  let paidNow = false;
  if (b.pay_status === 'paid' && o.pay_status === 'pending') { sets.push("pay_status = 'paid'", "paid_at = datetime('now')", "pay_type = 'manual'"); paidNow = true; }
  if (b.pay_status === 'cancelled' && o.pay_status !== 'cancelled') sets.push("pay_status = 'cancelled'", "cancelled_at = datetime('now')");
  if (!sets.length) return json({ error: '바꿀 내용이 없어요.' }, 400);
  sets.push("updated_at = datetime('now')");
  await env.PRINT_DB.prepare(`UPDATE print_orders SET ${sets.join(', ')} WHERE id = ?`).bind(...v, o.id).run();
  if (paidNow) { const job = sendWow(env, no); if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job; }
  return json({ ok: true });
}
async function adminSettings(request, env) {
  if (request.method === 'GET') return json({ settings: await settings(env) });
  const b = await request.json().catch(() => ({}));
  const stmts = [];
  for (const [k, type] of Object.entries(SETTING_KEYS)) {
    if (b[k] === undefined) continue;
    let val = b[k];
    if (type === 'rate') { val = Number(val); if (!(val >= 0 && val <= 1)) return json({ error: '마진율은 0~1 사이(예: 0.2)로 적어 주세요.' }, 400); val = String(val); }
    else if (type === 'int') { val = Number(val); if (!Number.isInteger(val) || val < 0 || val > 1e7) return json({ error: `${k} 값을 확인해 주세요.` }, 400); val = String(val); }
    else if (type === 'bool') val = val === true || val === '1' || val === 1 ? '1' : '0';
    else val = clean(val, 300);
    stmts.push(env.PRINT_DB.prepare("INSERT INTO print_settings (k, v, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(k) DO UPDATE SET v = excluded.v, updated_at = excluded.updated_at").bind(k, val));
  }
  if (stmts.length) await env.PRINT_DB.batch(stmts);
  SET = null; RULES = null;
  return json({ ok: true, settings: await settings(env) });
}
async function adminPrices(request, env) {
  if (request.method === 'GET') {
    const s = await settings(env);
    const { results } = await env.PRINT_DB.prepare('SELECT * FROM print_price_rules ORDER BY product_code, id').all();
    return json({ rules: results.map((r) => ({ ...r, ...priceOf(r, s) })) });
  }
  const b = await request.json().catch(() => ({}));
  const id = Number(b.id);
  const cost = Number(b.cost_price);
  if (!Number.isInteger(id) || !Number.isInteger(cost) || cost < 0 || cost > 1e7) return json({ error: '원가를 확인해 주세요.' }, 400);
  let m = b.margin_rate === '' || b.margin_rate === null || b.margin_rate === undefined ? null : Number(b.margin_rate);
  if (m !== null && !(m >= 0 && m <= 1)) return json({ error: '마진율은 비우거나 0~1 사이로 적어 주세요.' }, 400);
  await env.PRINT_DB.prepare("UPDATE print_price_rules SET cost_price = ?, margin_rate = ?, active = ?, updated_at = datetime('now') WHERE id = ?").bind(cost, m, b.active ? 1 : 0, id).run();
  RULES = null;
  return json({ ok: true });
}
async function adminExport(env) {
  const { results } = await env.PRINT_DB.prepare(
    "SELECT order_no, wow_order_id, option_json, cost_price, ship_cost, sale_price, ship_fee, paid_at, wow_sent_at FROM print_orders WHERE is_test = 0 AND pay_status = 'paid' AND wow_order_id IS NOT NULL AND wow_paid = 0 ORDER BY id",
  ).all();
  const esc = (x) => `"${String(x ?? '').replace(/"/g, '""')}"`;
  const rows = [['주문번호', '와우주문번호', '상품', '와우원가', '와우택배비', '와우정산합계', '판매가', '고객배송비', '결제시각(UTC)', '와우전송(UTC)']];
  for (const r of results) {
    rows.push([r.order_no, r.wow_order_id, (parse(r.option_json, {}) || {}).label, r.cost_price, r.ship_cost, r.cost_price + r.ship_cost, r.sale_price, r.ship_fee, r.paid_at, r.wow_sent_at]);
  }
  return new Response('\ufeff' + rows.map((r) => r.map(esc).join(',')).join('\r\n'), {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="wow-unpaid-${kst().toISOString().slice(0, 10)}.csv"`, 'cache-control': 'no-store' },
  });
}
async function adminFile(env, no, kind) {
  const r = await env.PRINT_FILES.getWithMetadata(`f/${no}/${kind}`, { type: 'stream' });
  if (!r || !r.value) return new Response('파일 없음', { status: 404 });
  const m = r.metadata || {};
  const ext = m.type === 'application/pdf' ? 'pdf' : m.type === 'image/png' ? 'png' : 'jpg';
  return new Response(r.value, { headers: { 'content-type': m.type || 'application/octet-stream', 'content-disposition': `inline; filename="${no}-${kind}.${ext}"`, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
}

// ---------- web.adbles.com 메뉴에 '명함 주문' 링크 (설정 nav_on = 1 일 때만) ----------
export async function printNav(body, env) {
  if (!env.PRINT_DB || body.includes('href="/print"')) return body;
  let s;
  try { s = await settings(env); } catch { return body; }
  if (s.nav_on !== '1') return body;
  return body
    .replace(/(<nav class="nav-links" id="nav-links"[^>]*>[\s\S]*?)(<\/nav>)/, '$1<a href="/print">명함 주문</a>$2')
    .replace(/(<nav aria-label="바닥 메뉴">[\s\S]*?)(<\/nav>)/, '$1<a href="/print">명함 주문</a>$2');
}

export const isPrintPath = (p) => p === '/print' || p.startsWith('/print/') || p.startsWith('/api/print/') || p === '/admin/print' || p === '/admin/print/';

// ---------- 라우터 ----------
export async function handlePrint(request, env, ctx, refCode) {
  const url = new URL(request.url);
  const p = url.pathname;
  const m = request.method;
  if (!env.PRINT_DB || !env.PRINT_FILES) return json({ error: '명함 주문 설정이 아직 연결되지 않았어요.' }, 503);
  try {
    if (p === '/print' || p === '/print/') {
      if (m !== 'GET' && m !== 'HEAD') return json({ error: 'method' }, 405);
      const admin = await adminOk(request, env);
      return page(printPage(await publicConfig(env, admin)), isOpen(env));
    }
    if (p === '/print/done' || p === '/print/order') return page(statusPage({ biz_info: (await settings(env)).biz_info || '' }), false);
    if (p.startsWith('/print/')) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
    if (p === '/admin/print' || p === '/admin/print/') return page(adminPage(), false);

    // 고객 API
    if (p === '/api/print/config' && m === 'GET') return json(await publicConfig(env, await adminOk(request, env)));
    if (p === '/api/print/orders' && m === 'POST') return createOrder(request, env, refCode, await adminOk(request, env));
    if (p === '/api/print/pay/feedback' && m === 'POST') return payFeedback(request, env, ctx);
    if (p === '/api/print/lookup' && m === 'POST') {
      const b = await request.json().catch(() => ({}));
      const no = String(b.no || '').trim().toUpperCase(); const last4 = digits(b.last4);
      const o = NO_RE.test(no) && last4.length === 4 ? await getOrder(env, no) : null;
      if (!o || !o.customer_phone.endsWith(last4)) { await new Promise((r) => setTimeout(r, 600)); return json({ error: '주문번호와 휴대폰 뒷자리 4개를 확인해 주세요.' }, 404); }
      return json({ order: publicView(o, await settings(env)) });
    }
    const om = p.match(/^\/api\/print\/orders\/(P\d{8}[A-Z0-9]{6})(?:\/(file|pay))?$/);
    if (om) {
      const no = om[1]; const t = url.searchParams.get('t') || request.headers.get('x-order-token') || '';
      if (!om[2] && m === 'GET') {
        const o = await getOrder(env, no);
        if (!tokenOk(o, t)) return json({ error: '주문을 찾지 못했어요.' }, 404);
        return json({ order: publicView(o, await settings(env)) });
      }
      if (om[2] === 'file' && m === 'PUT') return uploadFile(request, env, no, url.searchParams.get('kind') || '', t);
      if (om[2] === 'pay' && m === 'POST') return startPay(request, env, no, t, await adminOk(request, env), url.origin);
      return json({ error: 'method' }, 405);
    }

    // 관리자 API
    if (p === '/api/print/admin/login' && m === 'POST') return adminLogin(request, env);
    if (p === '/api/print/admin/logout' && m === 'POST') return json({ ok: true }, 200, { 'set-cookie': 'padm=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0' });
    if (p.startsWith('/api/print/admin/')) {
      if (!(await adminOk(request, env))) return json({ error: '로그인이 필요해요.', login: true }, 401);
      if (m !== 'GET' && request.headers.get('x-print-admin') !== '1') return json({ error: 'csrf' }, 403);
      const sub = p.slice('/api/print/admin/'.length);
      if (sub === 'me') return json({ ok: true });
      if (sub === 'summary') return json(await adminSummary(env));
      if (sub === 'orders' && m === 'GET') return json(await adminOrders(env, url));
      if (sub === 'settings') return adminSettings(request, env);
      if (sub === 'prices') return adminPrices(request, env);
      if (sub === 'export.csv') return adminExport(env);
      const fo = sub.match(/^file\/(P\d{8}[A-Z0-9]{6})\/(design|front|back)$/);
      if (fo && m === 'GET') return adminFile(env, fo[1], fo[2]);
      const ao = sub.match(/^orders\/(P\d{8}[A-Z0-9]{6})(\/wow)?$/);
      if (ao && !ao[2] && m === 'GET') { const d = await adminOrder(env, ao[1]); return d ? json(d) : json({ error: '주문 없음' }, 404); }
      if (ao && !ao[2] && m === 'POST') return adminUpdate(request, env, ctx, ao[1]);
      if (ao && ao[2] && m === 'POST') {
        await env.PRINT_DB.prepare("UPDATE print_orders SET need_manual = 0, fail_reason = NULL WHERE order_no = ? AND wow_order_id IS NULL").bind(ao[1]).run();
        await sendWow(env, ao[1]);
        return json({ ok: true, order: (await adminOrder(env, ao[1]))?.order });
      }
      return json({ error: 'not found' }, 404);
    }
    if (p.startsWith('/api/print/')) return json({ error: 'not found' }, 404);
  } catch (e) {
    console.error('[print] 오류', p, (e && e.message) || e);
    return json({ error: '잠시 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.' }, 500);
  }
  return null;
}
