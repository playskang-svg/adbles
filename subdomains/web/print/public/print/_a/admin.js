/* 명함 주문 관리 (web.adbles.com/admin/print) */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var won = function (n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; };
  var e = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var kst = function (s) { if (!s) return ''; var d = new Date(s.replace(' ', 'T') + 'Z'); return isNaN(d) ? s : d.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }); };
  var PAY = { pending: '결제 대기', paid: '결제 완료', cancelled: '취소', failed: '실패' };
  var PRINT = { waiting: '대기', manual: '수동 접수 필요', sent: '와우 접수', printing: '제작 중', shipped: '출고', done: '완료', failed: '전송 실패', test: '테스트', cancelled: '취소' };
  var state = { tab: 'orders', status: 'all', q: '', page: 0 };

  function api(path, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ 'x-print-admin': '1' }, opt.body ? { 'content-type': 'application/json' } : {}, opt.headers || {});
    return fetch('/api/print/admin/' + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { if (r.status === 401) { login(); throw new Error('login'); } if (!r.ok) throw new Error(d.error || ('오류 ' + r.status)); return d; });
    });
  }
  function login() {
    document.getElementById('logout').hidden = true;
    app.innerHTML = '<div class="panel" style="max-width:420px;margin:40px auto"><h3>관리자 로그인</h3><label>관리자 키<input id="tk" type="password" autocomplete="current-password"></label><button class="btn primary" id="go">들어가기</button><p class="err" id="er"></p></div>';
    var go = function () {
      fetch('/api/print/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: document.getElementById('tk').value.trim() }) })
        .then(function (r) { return r.json(); }).then(function (d) { if (d.ok) start(); else document.getElementById('er').textContent = d.error || '로그인 실패'; });
    };
    document.getElementById('go').onclick = go;
    document.getElementById('tk').onkeydown = function (ev) { if (ev.key === 'Enter') go(); };
  }
  document.getElementById('logout').onclick = function (ev) { ev.preventDefault(); fetch('/api/print/admin/logout', { method: 'POST' }).then(login); };

  function tabs() {
    var t = [['orders', '주문'], ['settle', '와우 정산'], ['prices', '가격'], ['settings', '설정']];
    return '<div class="tabsbar" id="tabs">' + t.map(function (x) { return '<button data-t="' + x[0] + '" aria-pressed="' + (state.tab === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><div id="view"></div>';
  }
  function start() {
    api('me').then(function () {
      document.getElementById('logout').hidden = false;
      app.innerHTML = tabs();
      document.getElementById('tabs').onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; state.tab = b.dataset.t; start(); };
      ({ orders: orders, settle: settle, prices: prices, settings: settings })[state.tab]();
    }).catch(function () {});
  }
  var view = function () { return document.getElementById('view'); };

  function cards(s) {
    var c = function (label, val, sub) { return '<div><span>' + label + '</span><b>' + val + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; };
    return '<div class="cards">' +
      c('오늘 결제', s.today.n + '건', won(s.today.rev) + ' · 예상 이익 ' + won(s.today.rev - s.today.cost)) +
      c('이번 달 결제', s.month.n + '건', won(s.month.rev) + ' · 예상 이익 ' + won(s.month.rev - s.month.cost)) +
      c('와우 미수금', won(s.wow_unpaid.cost), s.wow_unpaid.n + '건 (와우에 줄 돈)') +
      c('수동 처리 필요', s.manual + '건', '하루 안 결제 대기 ' + s.pending + '건') +
      c('연결 상태', s.open ? '주문 받는 중' : '오픈 전', '페이앱 ' + (s.payapp ? '연결됨' : '미연결') + ' · 와우API ' + (s.wow_api ? '연결됨' : '수동')) +
      '</div>';
  }
  function orders() {
    Promise.all([api('summary'), api('orders?status=' + state.status + '&q=' + encodeURIComponent(state.q) + '&page=' + state.page)]).then(function (r) {
      var s = r[0], d = r[1];
      var st = [['all', '전체'], ['paid', '결제 완료'], ['manual', '수동 처리'], ['pending', '결제 대기'], ['unpaid_wow', '와우 미정산'], ['cancelled', '취소'], ['test', '테스트']];
      var h = cards(s) + '<div class="bar"><div class="chips" id="st">' + st.map(function (x) { return '<button data-v="' + x[0] + '" aria-pressed="' + (state.status === x[0]) + '">' + x[1] + '</button>'; }).join('') +
        '</div><input id="q" placeholder="주문번호, 이름, 전화, 와우번호" value="' + e(state.q) + '"><button class="btn ghost small" id="qb">찾기</button></div>';
      h += '<table><thead><tr><th>주문</th><th>상품</th><th class="num">결제</th><th>상태</th><th class="hide-m">받는 분</th><th class="hide-m">와우</th></tr></thead><tbody>';
      if (!d.orders.length) h += '<tr><td colspan="6">주문이 없어요.</td></tr>';
      d.orders.forEach(function (o) {
        var pay = '<span class="tag ' + o.pay_status + '">' + (PAY[o.pay_status] || o.pay_status) + '</span>';
        var pr = '<span class="tag' + (o.need_manual ? ' warn' : '') + '">' + (PRINT[o.print_status] || o.print_status) + '</span>';
        h += '<tr class="row" data-no="' + o.order_no + '"><td><b>' + o.order_no + '</b>' + (o.is_test ? ' <span class="tag">테스트</span>' : '') + '<br><small>' + kst(o.created_at) + '</small></td><td>' + e(o.label) +
          '</td><td class="num">' + won(o.sale_price + o.ship_fee) + '<br><small>원가 ' + won(o.cost_price + o.ship_cost) + '</small></td><td>' + pay + ' ' + pr +
          '</td><td class="hide-m">' + e(o.customer_name) + '<br><small>' + e(o.customer_phone) + '</small></td><td class="hide-m">' + e(o.wow_order_id || '-') + (o.wow_order_id ? (o.wow_paid ? ' <span class="tag paid">정산</span>' : ' <span class="tag warn">미정산</span>') : '') + '</td></tr>';
      });
      h += '</tbody></table><div class="bar" style="margin-top:10px">' + (state.page ? '<button class="btn ghost small" id="prev">이전</button>' : '') + (d.more ? '<button class="btn ghost small" id="next">다음</button>' : '') + '</div>';
      view().innerHTML = h;
      document.getElementById('st').onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; state.status = b.dataset.v; state.page = 0; orders(); };
      var q = function () { state.q = document.getElementById('q').value.trim(); state.page = 0; orders(); };
      document.getElementById('qb').onclick = q;
      document.getElementById('q').onkeydown = function (ev) { if (ev.key === 'Enter') q(); };
      if (document.getElementById('prev')) document.getElementById('prev').onclick = function () { state.page--; orders(); };
      if (document.getElementById('next')) document.getElementById('next').onclick = function () { state.page++; orders(); };
      view().querySelector('tbody').onclick = function (ev) { var tr = ev.target.closest('tr.row'); if (tr) detail(tr.dataset.no); };
    }).catch(function (x) { if (x.message !== 'login') view().innerHTML = '<p class="err">' + e(x.message) + '</p>'; });
  }

  function detail(no) {
    api('orders/' + no).then(function (d) {
      var o = d.order, op = o.option || {}, ds = o.design;
      var total = o.sale_price + o.ship_fee, cost = o.cost_price + o.ship_cost;
      var row = function (k, v) { return '<dt>' + k + '</dt><dd>' + v + '</dd>'; };
      var h = '<p><button class="btn ghost small" id="back">목록으로</button></p>';
      if (o.fail_reason) h += '<p class="notice">' + e(o.fail_reason) + '</p>';
      h += '<div class="grid2"><div class="panel"><h3>주문 ' + o.order_no + (o.is_test ? ' (테스트)' : '') + '</h3><dl class="kv">' +
        row('상품', e(op.label)) + row('시안', e(o.template_id) + (op.theme ? ' · ' + e(op.theme) : '')) +
        row('결제', '<span class="tag ' + o.pay_status + '">' + (PAY[o.pay_status] || o.pay_status) + '</span> ' + won(total) + (o.pay_type ? ' · ' + e(o.pay_type) : '') + (o.pay_mul_no ? ' · 결제번호 ' + e(o.pay_mul_no) : '')) +
        row('금액', '판매 ' + won(o.sale_price) + ' + 배송 ' + won(o.ship_fee) + '<br>와우 원가 ' + won(o.cost_price) + ' + 택배 ' + won(o.ship_cost) + '<br>예상 이익 <b>' + won(total - cost) + '</b> (PG 수수료 별도)') +
        row('주문 시각', kst(o.created_at) + (o.paid_at ? ' / 결제 ' + kst(o.paid_at) : '')) +
        row('파트너', e(o.ref_code || '-')) + '</dl></div>';
      h += '<div class="panel"><h3>와우프레스 접수용</h3><dl class="kv">' +
        row('상품 코드', e(JSON.stringify(op.wow || {}))) +
        row('받는 분', e(o.customer_name) + ' · ' + e(o.customer_phone)) +
        row('주소', '(' + e(o.ship_zip) + ') ' + e(o.ship_addr1) + ' ' + e(o.ship_addr2 || '')) +
        row('요청사항', e(o.memo || '-')) +
        row('인쇄 파일', d.files.length ? d.files.map(function (f) { return '<a href="/api/print/admin/file/' + o.order_no + '/' + f.kind + '" target="_blank" rel="noopener">' + e(f.kind) + ' (' + Math.round((f.size || 0) / 1024) + 'KB)</a>'; }).join(' · ') : '없음') +
        '</dl></div></div>';
      if (ds) h += '<div class="panel"><h3>명함 내용</h3><dl class="kv">' + ['company', 'name', 'title', 'phone', 'tel', 'email', 'web', 'addr', 'slogan', 'qrUrl'].filter(function (k) { return ds[k]; }).map(function (k) { return row(k, e(ds[k])); }).join('') + '</dl></div>';
      h += '<div class="panel"><h3>처리</h3><div class="grid2"><div>' +
        '<label>와우 주문번호<input id="wow" value="' + e(o.wow_order_id || '') + '"></label>' +
        '<label>송장번호<input id="inv" value="' + e(o.invoice_no || '') + '"></label>' +
        '<label>제작 상태<select id="ps" class="sel">' + Object.keys(PRINT).map(function (k) { return '<option value="' + k + '"' + (o.print_status === k ? ' selected' : '') + '>' + PRINT[k] + '</option>'; }).join('') + '</select></label>' +
        '</div><div>' +
        '<label class="check"><input type="checkbox" id="wp"' + (o.wow_paid ? ' checked' : '') + '> 와우프레스에 원가 정산함</label>' +
        '<label class="check"><input type="checkbox" id="nm"' + (o.need_manual ? ' checked' : '') + '> 수동 처리 필요 표시</label>' +
        '<label>메모<textarea id="memo" rows="3" style="width:100%">' + e(o.admin_memo || '') + '</textarea></label></div></div>' +
        '<div class="bar"><button class="btn primary" id="save">저장</button><button class="btn ghost" id="wowb">와우 다시 보내기</button>' +
        (o.pay_status === 'pending' ? '<button class="btn ghost" id="mpaid">결제 수동 확인</button>' : '') +
        (o.pay_status !== 'cancelled' ? '<button class="btn ghost" id="mcancel">주문 취소 표시</button>' : '') + '</div><p class="err" id="er"></p></div>';
      if (d.events.length) h += '<div class="panel"><h3>결제 통보 기록</h3><table><tr><th>시각</th><th>결제번호</th><th>상태</th><th class="num">금액</th><th>판정</th></tr>' +
        d.events.map(function (v) { return '<tr><td>' + kst(v.received_at) + '</td><td>' + e(v.mul_no) + '</td><td>' + e(v.pay_state) + '</td><td class="num">' + won(v.price) + '</td><td>' + e(v.verdict) + '</td></tr>'; }).join('') + '</table></div>';
      view().innerHTML = h;
      var $ = function (id) { return document.getElementById(id); };
      $('back').onclick = orders;
      var post = function (body) { return api('orders/' + no, { method: 'POST', body: JSON.stringify(body) }).then(function () { detail(no); }).catch(function (x) { $('er').textContent = x.message; }); };
      $('save').onclick = function () { post({ wow_order_id: $('wow').value, invoice_no: $('inv').value, print_status: $('ps').value, wow_paid: $('wp').checked, need_manual: $('nm').checked, admin_memo: $('memo').value }); };
      $('wowb').onclick = function () { api('orders/' + no + '/wow', { method: 'POST', body: '{}' }).then(function () { detail(no); }).catch(function (x) { $('er').textContent = x.message; }); };
      if ($('mpaid')) $('mpaid').onclick = function () { if (confirm('결제를 받은 것이 확실한가요? (계좌 입금 확인, 테스트 등)')) post({ pay_status: 'paid' }); };
      if ($('mcancel')) $('mcancel').onclick = function () { if (confirm('이 주문을 취소로 표시할까요? 카드 결제 취소는 페이앱 관리자에서 따로 해야 해요.')) post({ pay_status: 'cancelled', print_status: 'cancelled' }); };
    }).catch(function (x) { if (x.message !== 'login') view().innerHTML = '<p class="err">' + e(x.message) + '</p>'; });
  }

  function settle() {
    state.status = 'unpaid_wow';
    api('summary').then(function (s) {
      view().innerHTML = '<div class="panel"><h3>와우프레스 미수금</h3><p>와우API는 결제 기능이 없어 먼저 주문하고 나중에 원가를 정산해요. 아래 금액이 와우프레스에 보낼 돈이에요.</p>' +
        '<div class="cards"><div><span>미정산 합계</span><b>' + won(s.wow_unpaid.cost) + '</b><small>' + s.wow_unpaid.n + '건</small></div></div>' +
        '<p><a class="btn ghost" href="/api/print/admin/export.csv">미정산 목록 엑셀(CSV) 받기</a></p>' +
        '<p class="guide">정산을 마친 주문은 주문 상세에서 "와우프레스에 원가 정산함"에 체크해 주세요. 주문 탭의 "와우 미정산" 필터로 모아 볼 수 있어요.</p></div>';
    }).catch(function () {});
  }

  function prices() {
    api('prices').then(function (d) {
      var h = '<div class="panel"><h3>가격표</h3><p class="guide">판매가 = 원가 × (1 + 마진율), 100원 단위 올림. 마진율 칸을 비우면 설정의 기본 마진율을 써요. 원가는 와우프레스 화면의 총 결제금액(부가세 포함)이에요.</p>' +
        '<table><tr><th>상품</th><th class="num">와우 원가</th><th class="num">마진율</th><th class="num">판매가</th><th class="num">고객 배송비</th><th class="num">와우 택배비</th><th class="num">건당 이익</th><th>판매</th><th></th></tr>';
      d.rules.forEach(function (r) {
        h += '<tr data-id="' + r.id + '"><td>' + e(r.label) + '</td><td class="num"><input class="c" type="number" value="' + r.cost_price + '" style="width:90px"></td>' +
          '<td class="num"><input class="m" type="number" step="0.01" value="' + (r.margin_rate == null ? '' : r.margin_rate) + '" placeholder="기본" style="width:70px"></td>' +
          '<td class="num">' + won(r.sale) + '</td><td class="num">' + won(r.shipFee) + '</td><td class="num">' + won(r.shipCost) + '</td><td class="num">' + won(r.sale + r.shipFee - r.cost - r.shipCost) + '</td>' +
          '<td><input class="a" type="checkbox"' + (r.active ? ' checked' : '') + '></td><td><button class="btn ghost small sv">저장</button></td></tr>';
      });
      view().innerHTML = h + '</table><p class="err" id="er"></p></div>';
      view().querySelector('table').onclick = function (ev) {
        var b = ev.target.closest('.sv'); if (!b) return;
        var tr = b.closest('tr');
        api('prices', { method: 'POST', body: JSON.stringify({ id: Number(tr.dataset.id), cost_price: Number(tr.querySelector('.c').value), margin_rate: tr.querySelector('.m').value, active: tr.querySelector('.a').checked }) })
          .then(prices).catch(function (x) { document.getElementById('er').textContent = x.message; });
      };
    }).catch(function () {});
  }

  function settings() {
    Promise.all([api('settings'), api('summary')]).then(function (r) {
      var s = r[0].settings, m = r[1];
      var f = function (k, label, hint) { return '<label>' + label + '<input id="s_' + k + '" value="' + e(s[k] || '') + '">' + (hint ? '<small>' + hint + '</small>' : '') + '</label>'; };
      view().innerHTML = '<div class="grid2"><div class="panel"><h3>금액</h3>' +
        f('margin_rate', '기본 마진율', '0.2 = 20%') + f('ship_fee', '고객 배송비(원)') + f('ship_free_over', '고객 무료배송 기준(상품 금액, 원)', '0이면 무료배송 없이 항상 택배비를 받아요') +
        f('wow_ship_cost', '와우 택배비(원)') + f('wow_ship_free_over', '와우 무료배송 기준(원가, 원)') + '</div>' +
        '<div class="panel"><h3>노출</h3>' +
        '<label class="check"><input type="checkbox" id="s_nav_on"' + (s.nav_on === '1' ? ' checked' : '') + '> web.adbles.com 메뉴에 "명함 주문" 링크 보이기</label>' +
        f('banner_text', '띠배너 문구') + f('lead_days', '제작 기간 안내') + f('biz_info', '사업자 정보(주문 화면 아래)', '통신판매업 신고번호를 받으면 여기에 넣어 주세요') +
        '<p class="guide">주문 접수: ' + (m.open ? '열림' : '오픈 전 (PRINT_OPEN=false, 관리자만 시험 주문)') + '<br>페이앱: ' + (m.payapp ? '연결됨' : '연동 키 미등록') + '<br>와우API: ' + (m.wow_api ? '연결됨' : '수동 접수 모드') + '</p></div></div>' +
        '<button class="btn primary" id="save">설정 저장</button><p class="err" id="er"></p>';
      document.getElementById('save').onclick = function () {
        var b = { nav_on: document.getElementById('s_nav_on').checked };
        ['margin_rate', 'ship_fee', 'ship_free_over', 'wow_ship_cost', 'wow_ship_free_over', 'banner_text', 'lead_days', 'biz_info'].forEach(function (k) { b[k] = document.getElementById('s_' + k).value; });
        api('settings', { method: 'POST', body: JSON.stringify(b) }).then(function () { document.getElementById('er').textContent = '저장했어요. 다른 서버에는 1분 안에 반영돼요.'; }).catch(function (x) { document.getElementById('er').textContent = x.message; });
      };
    }).catch(function () {});
  }

  start();
})();
