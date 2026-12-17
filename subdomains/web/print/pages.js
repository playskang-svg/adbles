// 명함 주문 화면 HTML (서버에서 설정 JSON 을 심어서 내려준다). 동작은 /print/_a/app.js, 관리자는 /print/_a/admin.js
const V = '20261217c';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsonTag = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

const head = (title, desc, extra = '') => `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#12304a"><link rel="icon" href="https://adbles.com/favicon.ico">
<link rel="stylesheet" href="/print/_a/print.css?v=${V}">${extra}</head>`;

const top = `<header class="top"><div class="wrap"><a class="logo" href="/print"><span class="mark" aria-hidden="true"></span>애드블스 <b>명함</b></a>
<nav><a href="/print/order">주문 조회</a><a href="https://web.adbles.com/">웹솔루션</a></nav></div></header>`;

const foot = (biz) => `<footer class="foot"><div class="wrap"><p>${esc(biz)}</p>
<p><a href="https://web.adbles.com/terms">이용약관</a> · <a href="https://web.adbles.com/privacy">개인정보처리방침</a> · <a href="mailto:contact@adbles.com">contact@adbles.com</a></p>
<p>© 2026 애드블스</p></div></footer>`;

export function printPage(cfg) {
  const min = cfg.rules.filter((r) => r.product === 'basic').reduce((a, r) => Math.min(a, r.sale), Infinity);
  const minTxt = Number.isFinite(min) ? `${min.toLocaleString('ko-KR')}원` : '';
  return `${head('명함 온라인 주문 | 애드블스', `시안을 고르고 내용만 적으면 바로 주문하는 명함. 일반명함 500매 ${minTxt}부터, 택배로 받아요.`,
    '<link rel="canonical" href="https://web.adbles.com/print">')}
<body>${top}
<main class="wrap">
  <section class="hero">
    <h1>명함, 시안 고르고 내용만 적으면 주문 끝</h1>
    <p class="sub">일반명함 500매 <b>${minTxt}</b>부터 · ${esc(cfg.lead_days)}</p>
    ${cfg.open ? '' : '<p class="notice">지금은 오픈 준비 중이에요. 시안 만들기와 가격 확인은 바로 해 보실 수 있어요.</p>'}
    ${cfg.admin ? '<p class="notice admin">관리자로 접속 중이에요. 오픈 전에도 시험 주문을 할 수 있어요.</p>' : ''}
  </section>
  <div class="grid">
    <div class="form">
      <section class="step" id="s1">
        <h2><span>1</span>시안과 옵션</h2>
        <div class="field"><p class="lab">상품</p><div class="chips" id="optProduct"></div></div>
        <div class="field"><p class="lab">시안</p><div class="tpls" id="tpls"><p class="loading">시안을 불러오고 있어요</p></div></div>
        <div class="field" id="themeField"><p class="lab">색</p><div class="swatches" id="themes"></div></div>
        <div class="field"><p class="lab">인쇄면</p><div class="chips" id="optSide"></div></div>
        <div class="field" id="paperField"><p class="lab">종이</p><div class="chips" id="optPaper"></div></div>
        <div class="field" id="coatField"><p class="lab">코팅</p><div class="chips" id="optCoat"></div></div>
        <div class="field"><p class="lab">수량</p><div class="chips" id="optQty"></div></div>
      </section>
      <section class="step" id="s2">
        <h2><span>2</span>명함에 들어갈 내용</h2>
        <div id="designFields">
          <div class="row2">
            <label>회사·가게 이름<input id="f_company" maxlength="40" placeholder="애드블스" autocomplete="organization"></label>
            <label>이름 <em>*</em><input id="f_name" maxlength="20" placeholder="홍길동" autocomplete="name"></label>
          </div>
          <div class="row2">
            <label>직함·부서<input id="f_title" maxlength="40" placeholder="대표 / 마케팅팀 팀장" autocomplete="organization-title"></label>
            <label>휴대폰 <em>*</em><input id="f_phone" maxlength="20" inputmode="tel" placeholder="010-1234-5678" autocomplete="tel"></label>
          </div>
          <div class="row2">
            <label>전화 (선택)<input id="f_tel" maxlength="20" inputmode="tel" placeholder="02-123-4567"></label>
            <label>이메일<input id="f_email" maxlength="50" type="email" placeholder="name@company.com" autocomplete="email"></label>
          </div>
          <div class="row2">
            <label>홈페이지<input id="f_web" maxlength="50" placeholder="www.company.com"></label>
            <label>주소 (선택)<input id="f_addr" maxlength="60" placeholder="서울시 강남구 테헤란로 1"></label>
          </div>
          <label id="sloganRow">뒷면 한 줄 소개<input id="f_slogan" maxlength="40" placeholder="검색부터 매출까지 함께합니다"></label>
          <label class="check"><input type="checkbox" id="f_qr"> QR코드 넣기 (홈페이지, 지도, 카카오톡 채널 주소)</label>
          <input id="f_qrUrl" maxlength="60" placeholder="https://로 시작하는 주소" hidden>
        </div>
        <div id="uploadFields" hidden>
          <p class="guide">작업 크기는 <b>92×52mm</b>(재단 후 90×50mm)예요. 글자와 로고는 가장자리에서 <b>5mm 이상</b> 안쪽에 두세요.
            PDF, JPG, PNG 파일을 20MB까지 올릴 수 있고, 이미지는 300dpi(1087×614픽셀) 이상을 권해요.</p>
          <label class="file">앞면 파일 <em>*</em><input type="file" id="up_front" accept=".pdf,.jpg,.jpeg,.png,.ai,application/pdf,image/jpeg,image/png"></label>
          <label class="file" id="upBackRow">뒷면 파일 <em>*</em><input type="file" id="up_back" accept=".pdf,.jpg,.jpeg,.png,.ai,application/pdf,image/jpeg,image/png"></label>
        </div>
      </section>
      <section class="step" id="s3">
        <h2><span>3</span>받는 곳과 확인</h2>
        <div class="row2">
          <label>받는 분 <em>*</em><input id="r_name" maxlength="20" autocomplete="shipping name"></label>
          <label>휴대폰 <em>*</em><input id="r_phone" maxlength="20" inputmode="tel" autocomplete="shipping tel"></label>
        </div>
        <div class="addr">
          <input id="r_zip" placeholder="우편번호" readonly aria-label="우편번호">
          <button type="button" class="btn ghost" id="addrBtn">주소 찾기</button>
        </div>
        <div id="postLayer" class="post-layer" hidden></div>
        <input id="r_addr1" placeholder="주소 찾기를 눌러 주세요" readonly aria-label="주소">
        <input id="r_addr2" maxlength="60" placeholder="상세 주소 (동, 호수)" aria-label="상세 주소" autocomplete="shipping address-line2">
        <label>요청사항 (선택)<input id="r_memo" maxlength="100" placeholder="부재 시 문 앞에 놓아 주세요"></label>
        <div class="agree">
          <label class="check"><input type="checkbox" id="a_proof"> 미리보기의 글자, 번호, 색을 확인했어요. 적은 내용 그대로 인쇄돼요.</label>
          <label class="check"><input type="checkbox" id="a_privacy"> 주문과 배송을 위한 개인정보 수집·이용과 제작·배송 업체 제공에 동의해요.</label>
          <details class="terms"><summary>개인정보 안내 보기</summary>
            <p>수집 항목: 받는 분 이름, 휴대폰 번호, 배송 주소, 명함에 적은 내용과 인쇄 파일<br>
            이용 목적: 명함 제작, 배송, 주문 안내와 문의 응대<br>
            제공받는 곳: 인쇄 제작 협력사(와우프레스), 택배사. 제작과 배송에 필요한 정보만 전달해요.<br>
            결제: 페이앱 결제창에서 진행돼요. 카드번호는 애드블스가 받지도 저장하지도 않아요.<br>
            보관 기간: 계약·결제 기록은 전자상거래법에 따라 5년, 인쇄 파일은 약 13개월 뒤 자동 삭제해요.</p></details>
          <label class="check"><input type="checkbox" id="a_refund"> 맞춤 제작 상품이라 제작을 시작한 뒤에는 단순 변심 취소·환불이 어려운 점을 확인했어요.</label>
          <label class="check" id="testRow" hidden><input type="checkbox" id="a_test"> [관리자] 1,000원 테스트 결제로 주문하기 (와우프레스로 보내지 않음)</label>
        </div>
      </section>
    </div>
    <aside class="side"><div class="sticky">
      <section class="preview" aria-label="미리보기">
        <div class="pv-head"><div class="tabs" id="faces"><button type="button" data-face="front" aria-pressed="true">앞면</button><button type="button" data-face="back" aria-pressed="false">뒷면</button></div>
          <label class="check small"><input type="checkbox" id="guides"> 재단선 보기</label></div>
        <div class="card-frame" id="pvBox"><p class="loading">글꼴을 불러오고 있어요</p></div>
        <p class="pv-note" id="pvNote">화면 색은 실제 인쇄 색과 조금 다를 수 있어요.</p>
        <ul class="warns" id="warns"></ul>
      </section>
      <section class="sum" aria-label="결제 금액">
        <div><span>상품</span><b id="sumLabel">-</b></div>
        <div><span>상품 금액</span><b id="sumSale">-</b></div>
        <div><span>배송비</span><b id="sumShip">-</b></div>
        <div class="total"><span>합계</span><b id="sumTotal">-</b></div>
        <button type="button" class="btn primary big" id="orderBtn">결제하기</button>
        <p class="msg" id="msg" role="status" aria-live="polite"></p>
        <p class="tiny">${esc(cfg.lead_days)}. 결제는 페이앱 결제창에서 진행되고 카드번호는 저장하지 않아요.</p>
      </section>
    </div></aside>
  </div>
</main>
${foot(cfg.biz_info)}
<script id="cfg" type="application/json">${jsonTag(cfg)}</script>
<script src="/print/_a/opentype.min.js?v=${V}"></script>
<script src="/print/_a/qr.min.js?v=${V}"></script>
<script src="/print/_a/app.js?v=${V}"></script>
</body></html>`;
}

export function statusPage(cfg) {
  return `${head('명함 주문 조회 | 애드블스', '명함 주문 상태와 배송을 확인해요.')}
<body>${top}
<main class="wrap narrow">
  <section class="step" id="lookup">
    <h2>주문 조회</h2>
    <p class="guide">주문번호와 주문할 때 적은 휴대폰 번호 뒷자리 4개를 넣어 주세요.</p>
    <div class="row2"><label>주문번호<input id="q_no" maxlength="15" placeholder="P20261217ABC123" autocapitalize="characters"></label>
    <label>휴대폰 뒷자리 4개<input id="q_last4" maxlength="4" inputmode="numeric"></label></div>
    <button type="button" class="btn primary" id="q_btn">조회하기</button>
    <p class="msg" id="q_msg" role="status"></p>
  </section>
  <section class="step" id="result" hidden>
    <h2 id="r_title">주문 상태</h2>
    <ol class="flow" id="r_flow"></ol>
    <dl class="kv" id="r_info"></dl>
    <p class="guide" id="r_note"></p>
    <p><a class="btn ghost" href="/print">명함 새로 만들기</a></p>
  </section>
</main>
${foot(cfg.biz_info)}
<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var won = function (n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; };
  var qs = new URLSearchParams(location.search);
  var steps = [['pending', '결제 대기'], ['paid', '결제 완료'], ['sent', '제작 접수'], ['printing', '제작 중'], ['shipped', '출고']];
  function stage(o) {
    if (o.pay_status === 'cancelled') return -1;
    if (o.pay_status !== 'paid') return 0;
    var p = o.print_status;
    if (p === 'shipped' || p === 'done') return 4;
    if (p === 'printing') return 3;
    if (p === 'sent') return 2;
    return 1;
  }
  function show(o) {
    $('lookup').hidden = true; $('result').hidden = false;
    var s = stage(o);
    $('r_title').textContent = s < 0 ? '취소된 주문이에요' : s === 0 ? '결제를 기다리고 있어요' : s === 4 ? '명함이 출고됐어요' : '주문이 접수됐어요';
    $('r_flow').innerHTML = steps.map(function (st, i) { return '<li class="' + (s >= i ? 'on' : '') + '">' + st[1] + '</li>'; }).join('');
    var rows = [['주문번호', o.order_no], ['상품', o.label], ['결제 금액', won(o.amount) + (o.ship ? ' (배송비 ' + won(o.ship) + ' 포함)' : '')], ['주문한 분', o.name]];
    if (o.invoice_no) rows.push(['송장번호', o.invoice_no]);
    if (o.test) rows.push(['구분', '테스트 주문']);
    $('r_info').innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + String(r[1]).replace(/[<>&]/g, '') + '</dd>'; }).join('');
    $('r_note').textContent = s === 0 ? '결제창을 닫으셨다면 명함 주문 화면에서 다시 주문해 주세요.' : s > 0 ? (o.lead_days || '') + '. 문의는 contact@adbles.com 으로 주문번호와 함께 보내 주세요.' : '';
    return s;
  }
  var tries = 0;
  function poll(no, t) {
    fetch('/api/print/orders/' + encodeURIComponent(no) + '?t=' + encodeURIComponent(t)).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.order) { $('q_msg').textContent = d.error || '주문을 찾지 못했어요.'; return; }
      var s = show(d.order);
      if (s === 0 && ++tries < 6) setTimeout(function () { poll(no, t); }, 3000);
    }).catch(function () { $('q_msg').textContent = '연결이 잠시 끊겼어요. 새로고침해 주세요.'; });
  }
  if (qs.get('no') && qs.get('t')) poll(qs.get('no'), qs.get('t'));
  $('q_btn').onclick = function () {
    $('q_msg').textContent = '';
    fetch('/api/print/lookup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ no: $('q_no').value.trim().toUpperCase(), last4: $('q_last4').value }) })
      .then(function (r) { return r.json(); }).then(function (d) { if (d.order) show(d.order); else $('q_msg').textContent = d.error || '주문을 찾지 못했어요.'; })
      .catch(function () { $('q_msg').textContent = '연결이 잠시 끊겼어요. 다시 시도해 주세요.'; });
  };
})();
</script>
</body></html>`;
}

export function adminPage() {
  return `${head('명함 주문 관리 | 애드블스', '관리자 전용')}
<body class="admin">
<header class="top"><div class="wrap"><a class="logo" href="/admin/print"><span class="mark" aria-hidden="true"></span>명함 주문 <b>관리</b></a>
<nav><a href="/print" target="_blank" rel="noopener">주문 화면</a><a href="#" id="logout" hidden>로그아웃</a></nav></div></header>
<main class="wrap" id="app"><p class="loading">불러오는 중</p></main>
<script src="/print/_a/admin.js?v=${V}"></script>
</body></html>`;
}
