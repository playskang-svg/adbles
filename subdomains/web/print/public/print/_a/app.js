/* 애드블스 명함 주문 화면 (web.adbles.com/print)
   글자는 opentype.js 로 곡선(아웃라인)으로 바꿔 CMYK 벡터 PDF 를 브라우저에서 만든다.
   작업 크기 92x52mm(도련 사방 1mm), 재단 90x50mm, 안전선은 재단선 안쪽 4mm. */
(function () {
  'use strict';
  var CFG = JSON.parse(document.getElementById('cfg').textContent);
  var $ = function (id) { return document.getElementById(id); };
  var won = function (n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; };

  // ---------- 단위·색 ----------
  var PT = 25.4 / 72, MM = 72 / 25.4, W = 92, H = 52, B = 1;
  var T = function (v) { return v + B; }; // 재단 좌표 → 작업 좌표
  var SAFE = { x0: 5, y0: 5, x1: 87, y1: 47 };
  var C = function (cmyk, rgb) { return { cmyk: cmyk, rgb: rgb }; };
  var WHITE = C([0, 0, 0, 0], '#ffffff'), TEXT = C([0, 0, 0, 0.85], '#3f3f41'), BLACK = C([0, 0, 0, 1], '#231f20');
  var THEMES = {
    navy: { name: '네이비', main: C([0.95, 0.75, 0.45, 0.4], '#12304a'), accent: C([0, 0.58, 0.8, 0], '#f6873d'), sub: C([0.82, 0.38, 0.42, 0.12], '#246b78') },
    black: { name: '블랙', main: C([0.6, 0.5, 0.45, 0.9], '#1f1f21'), accent: C([0.25, 0.35, 0.7, 0.05], '#b8955a'), sub: C([0, 0, 0, 0.65], '#636466') },
    forest: { name: '그린', main: C([0.85, 0.3, 0.75, 0.35], '#1d5b42'), accent: C([0.02, 0.22, 0.78, 0], '#f2c14e'), sub: C([0.7, 0.2, 0.6, 0.1], '#3f8a69') },
    wine: { name: '와인', main: C([0.25, 0.95, 0.65, 0.35], '#7d1f33'), accent: C([0.05, 0.3, 0.55, 0], '#e9b07a'), sub: C([0.25, 0.75, 0.5, 0.15], '#a54a5a') },
  };
  var TPLS = [['modern', '모던 라인'], ['center', '센터 클래식'], ['panel', '컬러 패널'], ['dark', '다크 시그니처'], ['upload', '내 파일 올리기']];
  var SAMPLE = { company: '애드블스', name: '홍길동', title: '대표', phone: '010-1234-5678', tel: '', email: 'hello@adbles.com', web: 'www.adbles.com', addr: '', slogan: '검색부터 매출까지 함께합니다', qr: false, qrUrl: '' };

  // ---------- 글꼴 ----------
  var FONT_FILES = { KM: 'SUIT-Medium.otf', KB: 'SUIT-Bold.otf', KX: 'SUIT-ExtraBold.otf', EM: 'Montserrat-500.woff', EB: 'Montserrat-700.woff' };
  var FALL = { EM: 'KM', EB: 'KB' };
  var F = {};
  function loadFonts() {
    return Promise.all(Object.keys(FONT_FILES).map(function (k) {
      return fetch('/print/_a/fonts/' + FONT_FILES[k]).then(function (r) { if (!r.ok) throw new Error('font'); return r.arrayBuffer(); })
        .then(function (b) { F[k] = opentype.parse(b); });
    }));
  }
  function shape(str, fk, pt, track) {
    var size = pt * PT, items = [], miss = [];
    Array.from(str).forEach(function (ch) {
      var k = fk, font = F[k], gi = font.charToGlyphIndex(ch);
      if (!gi && FALL[k]) { k = FALL[k]; font = F[k]; gi = font.charToGlyphIndex(ch); }
      if (!gi) {
        if (!/\s/.test(ch)) miss.push(ch);
        var sp = font.charToGlyph(' ');
        items.push({ k: k, font: font, g: sp, skip: true, adv: sp.advanceWidth * size / font.unitsPerEm });
        return;
      }
      var g = font.glyphs.get(gi);
      items.push({ k: k, font: font, g: g, skip: /\s/.test(ch), adv: g.advanceWidth * size / font.unitsPerEm });
    });
    for (var i = 0; i < items.length - 1; i++) {
      var a = items[i], b = items[i + 1];
      a.adv += (track || 0) * size;
      if (a.k === b.k && !a.skip && !b.skip) { try { a.adv += a.font.getKerningValue(a.g, b.g) * size / a.font.unitsPerEm; } catch (e) { /* 커닝 없음 */ } }
    }
    return { items: items, size: size, miss: miss, width: items.reduce(function (s, it) { return s + it.adv; }, 0) };
  }
  function rrect(x, y, w, h, r) {
    if (!r) return [{ type: 'M', x: x, y: y }, { type: 'L', x: x + w, y: y }, { type: 'L', x: x + w, y: y + h }, { type: 'L', x: x, y: y + h }, { type: 'Z' }];
    var k = 0.5523 * r;
    return [{ type: 'M', x: x + r, y: y }, { type: 'L', x: x + w - r, y: y },
      { type: 'C', x1: x + w - r + k, y1: y, x2: x + w, y2: y + r - k, x: x + w, y: y + r }, { type: 'L', x: x + w, y: y + h - r },
      { type: 'C', x1: x + w, y1: y + h - r + k, x2: x + w - r + k, y2: y + h, x: x + w - r, y: y + h }, { type: 'L', x: x + r, y: y + h },
      { type: 'C', x1: x + r - k, y1: y + h, x2: x, y2: y + h - r + k, x: x, y: y + h - r }, { type: 'L', x: x, y: y + r },
      { type: 'C', x1: x, y1: y + r - k, x2: x + r - k, y2: y, x: x + r, y: y }, { type: 'Z' }];
  }

  // ---------- 장면(한 면) ----------
  function Scene() { this.bg = WHITE; this.els = []; this.boxes = []; this.miss = []; this.over = []; this.qrMod = 0; }
  // x, y, w, h 는 작업 좌표(0~92, 0~52)
  Scene.prototype.rect = function (x, y, w, h, fill, r) { this.els.push({ cmds: rrect(x, y, w, h, r || 0), fill: fill }); };
  // 글자: x, y 는 재단 좌표(0~90, 0~50), y 는 글자 기준선
  Scene.prototype.text = function (str, fk, pt, x, y, fill, o) {
    o = o || {};
    str = String(str || '').trim();
    if (!str) return { width: 0, x0: x, pt: pt };
    var s = shape(str, fk, pt, o.track);
    if (o.maxW && s.width > o.maxW) {
      var min = o.minPt || pt * 0.7, p = pt;
      while (s.width > o.maxW && p > min) { p = Math.max(min, p - 0.25); s = shape(str, fk, p, o.track); }
      if (s.width > o.maxW + 0.05) this.over.push(o.label || str);
      pt = p;
    }
    var self = this;
    s.miss.forEach(function (c) { if (self.miss.indexOf(c) < 0) self.miss.push(c); });
    var sx = o.align === 'center' ? x - s.width / 2 : o.align === 'right' ? x - s.width : x;
    var cx = T(sx), cmds = [];
    s.items.forEach(function (it) { if (!it.skip) Array.prototype.push.apply(cmds, it.g.getPath(cx, T(y), s.size).commands); cx += it.adv; });
    if (cmds.length) this.els.push({ cmds: cmds, fill: fill });
    this.boxes.push({ x0: T(sx), x1: T(sx) + s.width, y0: T(y) - s.size * 0.74, y1: T(y) + s.size * 0.16, label: o.label || str });
    return { width: s.width, x0: sx, pt: pt };
  };
  Scene.prototype.qr = function (url, x, y, S) {
    var q;
    try { q = QRCore.create(url, { errorCorrectionLevel: 'M' }); } catch (e) { this.over.push('QR 주소'); return; }
    var n = q.modules.size, m = S / (n + 8), X0 = T(x), Y0 = T(y), cmds = [];
    this.rect(X0, Y0, S, S, WHITE, 0.6);
    for (var r = 0; r < n; r++) {
      var c = 0;
      while (c < n) {
        if (q.modules.get(r, c)) {
          var e = c;
          while (e + 1 < n && q.modules.get(r, e + 1)) e++;
          Array.prototype.push.apply(cmds, rrect(X0 + (4 + c) * m, Y0 + (4 + r) * m, (e - c + 1) * m, m, 0));
          c = e + 1;
        } else c++;
      }
    }
    this.els.push({ cmds: cmds, fill: BLACK, qr: true });
    this.boxes.push({ x0: X0 + 4 * m, x1: X0 + S - 4 * m, y0: Y0 + 4 * m, y1: Y0 + S - 4 * m, label: 'QR코드' });
    this.qrMod = m;
  };

  // 연락처 줄
  function contactRows(p) {
    var r = [];
    if (p.phone) r.push(['M', p.phone]); if (p.tel) r.push(['T', p.tel]); if (p.email) r.push(['E', p.email]);
    if (p.web) r.push(['W', p.web]); if (p.addr) r.push(['A', p.addr]);
    return r;
  }
  function drawRows(sc, rows, x, first, gap, labCol, valCol, maxW) {
    rows.forEach(function (row, i) {
      var y = first + i * gap;
      sc.text(row[0], 'EB', 5.6, x, y, labCol);
      sc.text(row[1], 'EM', 6.8, x + 3.9, y, valCol, { track: 0.01, maxW: maxW - 3.9, minPt: 5, label: '연락처 ' + row[0] });
    });
  }
  // 가운데 정렬 줄: [[라벨, 값], ...]
  function pairLine(sc, pairs, cx, y, labCol, valCol, maxW) {
    var vpt = 6.8, total;
    function measure() {
      total = 0;
      pairs.forEach(function (pr, i) { total += shape(pr[0], 'EB', 5.6).width + 1.3 + shape(pr[1], 'EM', vpt, 0.01).width + (i < pairs.length - 1 ? 3.6 : 0); });
    }
    measure();
    while (total > maxW && vpt > 5) { vpt = Math.max(5, vpt - 0.25); measure(); }
    if (total > maxW + 0.05) sc.over.push('연락처');
    var x = cx - total / 2;
    pairs.forEach(function (pr, i) {
      x += sc.text(pr[0], 'EB', 5.6, x, y, labCol).width + 1.3;
      x += sc.text(pr[1], 'EM', vpt, x, y, valCol, { track: 0.01 }).width + (i < pairs.length - 1 ? 3.6 : 0);
    });
  }
  function wrap2(str, fk, pt, maxW) {
    str = String(str || '').trim();
    if (!str || shape(str, fk, pt).width <= maxW) return str ? [str] : [];
    var sp = [], i;
    for (i = 0; i < str.length; i++) if (str[i] === ' ') sp.push(i);
    var cut = Math.floor(str.length / 2);
    if (sp.length) cut = sp.reduce(function (a, b) { return Math.abs(b - str.length / 2) < Math.abs(a - str.length / 2) ? b : a; });
    return [str.slice(0, cut).trim(), str.slice(cut).trim()];
  }

  // ---------- 시안 ----------
  function modernLike(sc, p, th, o, dark) {
    if (dark) sc.bg = th.main;
    var right = o.qrFront ? 69.5 : 84;
    var nameCol = dark ? WHITE : th.main, subCol = dark ? th.accent : th.sub, valCol = dark ? WHITE : TEXT;
    if (p.company) sc.text(p.company, 'KB', 8.6, 6, 10.2, dark ? WHITE : th.main, { track: 0.03, maxW: right - 6, minPt: 6, label: '회사 이름' });
    var rows = contactRows(p), gap = 3.35, first = 45.4 - (rows.length - 1) * gap;
    var nameY = Math.min(25, first - 11.2);
    sc.text(p.name, 'KB', 16, 6, nameY, nameCol, { track: 0.12, maxW: right - 6, minPt: 10, label: '이름' });
    if (p.title) sc.text(p.title, 'KM', 7.4, 6, nameY + 5, subCol, { maxW: 78, minPt: 5.5, label: '직함' });
    sc.rect(T(6), T(nameY + 7), 6, 0.55, th.accent, 0.27);
    drawRows(sc, rows, 6, first, gap, th.accent, valCol, 78);
    if (o.qrFront) sc.qr(p.qrUrl, 71.5, 4.5, 14);
  }
  var FRONT = {
    modern: function (sc, p, th, o) { modernLike(sc, p, th, o, false); },
    dark: function (sc, p, th, o) { modernLike(sc, p, th, o, true); },
    center: function (sc, p, th, o) {
      var lines = [], a = [];
      if (p.phone) a.push(['M', p.phone]); if (p.tel) a.push(['T', p.tel]); if (a.length) lines.push(a);
      if (p.email) lines.push([['E', p.email]]); if (p.web) lines.push([['W', p.web]]); if (p.addr) lines.push([['A', p.addr]]);
      var gap = 3.4, first = 45.2 - (lines.length - 1) * gap, nameY = Math.min(25.5, first - 10.8);
      if (p.company) sc.text(p.company, 'KB', 8, 45, 10.4, th.main, { align: 'center', track: 0.06, maxW: o.qrFront ? 50 : 76, minPt: 6, label: '회사 이름' });
      sc.text(p.name, 'KB', 16, 45, nameY, th.main, { align: 'center', track: 0.2, maxW: 70, minPt: 10, label: '이름' });
      if (p.title) sc.text(p.title, 'KM', 7.2, 45, nameY + 4.9, th.sub, { align: 'center', maxW: 76, minPt: 5.5, label: '직함' });
      sc.rect(T(42), T(nameY + 6.9), 6, 0.5, th.accent, 0.25);
      lines.forEach(function (ln, i) { pairLine(sc, ln, 45, first + i * gap, th.accent, TEXT, 78); });
      if (o.qrFront) sc.qr(p.qrUrl, 73.5, 4.5, 12);
    },
    panel: function (sc, p, th, o) {
      sc.rect(0, 0, T(30), H, th.main, 0);
      var cx = 15, comp = wrap2(p.company, 'KB', 8.2, 21);
      var cy = o.qrFront ? 14 : 25 - (comp.length - 1) * 1.9;
      comp.forEach(function (ln, i) { sc.text(ln, 'KB', 8.2, cx, cy + i * 3.8, WHITE, { align: 'center', maxW: 21, minPt: 5.5, label: '회사 이름' }); });
      sc.rect(T(cx - 3), T(cy + (comp.length ? (comp.length - 1) * 3.8 + 2.6 : 0)), 6, 0.5, th.accent, 0.25);
      if (o.qrFront) sc.qr(p.qrUrl, cx - 6.5, 27.5, 13);
      var x0 = 35, rows = contactRows(p), gap = 3.35, first = 45.4 - (rows.length - 1) * gap, nameY = Math.min(21, first - 11.2);
      sc.text(p.name, 'KB', 15.5, x0, nameY, th.main, { track: 0.12, maxW: 50, minPt: 10, label: '이름' });
      if (p.title) sc.text(p.title, 'KM', 7.2, x0, nameY + 4.9, th.sub, { maxW: 50, minPt: 5.5, label: '직함' });
      sc.rect(T(x0), T(nameY + 6.9), 6, 0.5, th.accent, 0.25);
      drawRows(sc, rows, x0, first, gap, th.accent, TEXT, 50);
    },
  };
  function back(sc, p, th, o, tpl) {
    var inv = tpl !== 'dark';
    sc.bg = inv ? th.main : WHITE;
    var fg = inv ? WHITE : th.main, sub = inv ? th.accent : th.sub, comp = p.company || p.name;
    if (!o.qrBack) {
      sc.text(comp, 'KX', 13, 45, 25.5, fg, { align: 'center', track: 0.05, maxW: 74, minPt: 8, label: '뒷면 회사 이름' });
      if (p.slogan) sc.text(p.slogan, 'KM', 7, 45, 31.5, sub, { align: 'center', maxW: 74, minPt: 5.5, label: '한 줄 소개' });
      sc.rect(T(42), T(p.slogan ? 34.2 : 29.2), 6, 0.5, th.accent, 0.25);
      if (p.web) sc.text(p.web, 'EM', 6.6, 45, 43.5, fg, { align: 'center', track: 0.04, maxW: 74, minPt: 5, label: '홈페이지' });
    } else {
      sc.text(comp, 'KX', 12, 8, 22, fg, { maxW: 54, minPt: 7.5, label: '뒷면 회사 이름' });
      if (p.slogan) sc.text(p.slogan, 'KM', 6.8, 8, 28, sub, { maxW: 54, minPt: 5.5, label: '한 줄 소개' });
      sc.rect(T(8), T(p.slogan ? 30.6 : 25.2), 6, 0.5, th.accent, 0.25);
      if (p.web) sc.text(p.web, 'EM', 6.4, 8, 43.5, fg, { track: 0.03, maxW: 54, minPt: 5, label: '홈페이지' });
      sc.qr(p.qrUrl, 66.5, 16, 17);
    }
  }
  function build(tpl, face, p, side) {
    var th = THEMES[p.theme] || THEMES.navy, sc = new Scene();
    var qrOn = !!(p.qr && /^https?:\/\/\S+\.\S+/.test(p.qrUrl || ''));
    var o = { qrFront: qrOn && side === 'single', qrBack: qrOn && side === 'double' };
    if (face === 'back') back(sc, p, th, o, tpl); else FRONT[tpl](sc, p, th, o);
    return sc;
  }

  // ---------- SVG·PDF ----------
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  function pathD(cmds) {
    return cmds.map(function (c) {
      if (c.type === 'M') return 'M' + r2(c.x) + ' ' + r2(c.y);
      if (c.type === 'L') return 'L' + r2(c.x) + ' ' + r2(c.y);
      if (c.type === 'C') return 'C' + r2(c.x1) + ' ' + r2(c.y1) + ' ' + r2(c.x2) + ' ' + r2(c.y2) + ' ' + r2(c.x) + ' ' + r2(c.y);
      if (c.type === 'Q') return 'Q' + r2(c.x1) + ' ' + r2(c.y1) + ' ' + r2(c.x) + ' ' + r2(c.y);
      return 'Z';
    }).join('');
  }
  function svg(sc, guides, label) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (guides ? '0 0 92 52' : '1 1 90 50') + '" role="img" aria-label="' + (label || '명함 미리보기') + '">';
    s += '<rect x="0" y="0" width="92" height="52" fill="' + sc.bg.rgb + '"/>';
    sc.els.forEach(function (e) { s += '<path d="' + pathD(e.cmds) + '" fill="' + e.fill.rgb + '"' + (e.qr ? ' shape-rendering="crispEdges"' : '') + '/>'; });
    if (guides) s += '<rect x="1" y="1" width="90" height="50" fill="none" stroke="#e5398f" stroke-width=".25"/><rect x="5" y="5" width="82" height="42" fill="none" stroke="#2a9df4" stroke-width=".18" stroke-dasharray=".9 .6"/>';
    return s + '</svg>';
  }
  function makePDF(scenes) {
    var Wp = W * MM, Hp = H * MM, objs = [], kids = [];
    var n = function (v) { return (Math.round(v * 1000) / 1000).toString(); };
    var X = function (x) { return x * MM; }, Y = function (y) { return (H - y) * MM; };
    var add = function (s) { objs.push(s); return objs.length; };
    var cat = add(null), pages = add(null);
    scenes.forEach(function (sc) {
      var cs = '';
      var ops = function (cmds) {
        var o = '', cx = 0, cy = 0, sx = 0, sy = 0;
        cmds.forEach(function (c) {
          if (c.type === 'M') { o += n(X(c.x)) + ' ' + n(Y(c.y)) + ' m\n'; cx = sx = c.x; cy = sy = c.y; }
          else if (c.type === 'L') { o += n(X(c.x)) + ' ' + n(Y(c.y)) + ' l\n'; cx = c.x; cy = c.y; }
          else if (c.type === 'C') { o += n(X(c.x1)) + ' ' + n(Y(c.y1)) + ' ' + n(X(c.x2)) + ' ' + n(Y(c.y2)) + ' ' + n(X(c.x)) + ' ' + n(Y(c.y)) + ' c\n'; cx = c.x; cy = c.y; }
          else if (c.type === 'Q') {
            var c1x = cx + 2 / 3 * (c.x1 - cx), c1y = cy + 2 / 3 * (c.y1 - cy), c2x = c.x + 2 / 3 * (c.x1 - c.x), c2y = c.y + 2 / 3 * (c.y1 - c.y);
            o += n(X(c1x)) + ' ' + n(Y(c1y)) + ' ' + n(X(c2x)) + ' ' + n(Y(c2y)) + ' ' + n(X(c.x)) + ' ' + n(Y(c.y)) + ' c\n'; cx = c.x; cy = c.y;
          } else if (c.type === 'Z') { o += 'h\n'; cx = sx; cy = sy; }
        });
        return o;
      };
      if (sc.bg.cmyk.some(function (v) { return v > 0; })) cs += sc.bg.cmyk.join(' ') + ' k\n0 0 ' + n(Wp) + ' ' + n(Hp) + ' re f\n';
      sc.els.forEach(function (e) { cs += e.fill.cmyk.join(' ') + ' k\n' + ops(e.cmds) + 'f\n'; });
      var cid = add('<< /Length ' + cs.length + ' >>\nstream\n' + cs + 'endstream');
      kids.push(add('<< /Type /Page /Parent ' + pages + ' 0 R /MediaBox [0 0 ' + n(Wp) + ' ' + n(Hp) + '] /BleedBox [0 0 ' + n(Wp) + ' ' + n(Hp) + '] /TrimBox [' + n(MM) + ' ' + n(MM) + ' ' + n(Wp - MM) + ' ' + n(Hp - MM) + '] /Resources << >> /Contents ' + cid + ' 0 R >>'));
    });
    objs[cat - 1] = '<< /Type /Catalog /Pages ' + pages + ' 0 R >>';
    objs[pages - 1] = '<< /Type /Pages /Kids [' + kids.map(function (i) { return i + ' 0 R'; }).join(' ') + '] /Count ' + kids.length + ' >>';
    var info = add('<< /Title (ADBLES business card 92x52mm trim 90x50mm) /Producer (adbles print web) >>');
    var out = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n', offs = [];
    objs.forEach(function (o, i) { offs.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var xref = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map(function (o) { return String(o).padStart(10, '0') + ' 00000 n \n'; }).join('');
    out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + cat + ' 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    var u = new Uint8Array(out.length);
    for (var i = 0; i < out.length; i++) u[i] = out.charCodeAt(i) & 255;
    return new Blob([u], { type: 'application/pdf' });
  }

  // ---------- 상태·옵션 ----------
  var S = { product: 'basic', side: 'single', coat: 'matte', paper: '219', qty: '500', tpl: 'modern', theme: 'navy', face: 'front', guides: false, files: { front: null, back: null }, fonts: false, busy: false };
  var DIMS = ['side', 'coat', 'paper', 'qty'];
  var LAB = {
    product: { basic: '일반명함', premium: '고급명함' }, side: { single: '단면', double: '양면' }, coat: { matte: '무광코팅', none: '코팅 없음' },
    paper: { 219: '219g 기본', 250: '250g 도톰', arte310: '아르떼 310g' },
  };
  var ORDER = { side: ['single', 'double'], coat: ['matte', 'none'], paper: ['219', '250', 'arte310'] };
  function rulesOf(product) { return CFG.rules.filter(function (r) { return r.product === product; }); }
  function split(r) { var a = r.key.split('|'); return { side: a[0], coat: a[1], paper: a[2], qty: a[3] }; }
  function curRule() { var k = DIMS.map(function (d) { return S[d]; }).join('|'); return CFG.rules.filter(function (r) { return r.product === S.product && r.key === k; })[0]; }
  function fix(changed) {
    if (curRule()) return;
    var best = null, bs = -1;
    rulesOf(S.product).forEach(function (r) {
      var v = split(r);
      if (changed && DIMS.indexOf(changed) >= 0 && v[changed] !== S[changed]) return;
      var sc = DIMS.reduce(function (a, d) { return a + (v[d] === S[d] ? 1 : 0); }, 0);
      if (sc > bs) { bs = sc; best = v; }
    });
    if (best) DIMS.forEach(function (d) { S[d] = best[d]; });
  }
  function values(dim) {
    var set = [];
    rulesOf(S.product).forEach(function (r) { var v = split(r)[dim]; if (set.indexOf(v) < 0) set.push(v); });
    if (dim === 'qty') return set.sort(function (a, b) { return a - b; });
    return (ORDER[dim] || []).filter(function (v) { return set.indexOf(v) >= 0; });
  }
  function chips(el, dim, list, label, extra) {
    el.innerHTML = list.map(function (v) {
      return '<button type="button" data-v="' + v + '" aria-pressed="' + (S[dim] === v) + '">' + label(v) + (extra ? extra(v) : '') + '</button>';
    }).join('');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      S[dim] = b.dataset.v;
      if (dim === 'product') { S.qty = values('qty')[0]; fix(null); } else fix(dim);
      renderOptions(); update();
    };
  }
  function renderOptions() {
    var prods = [];
    CFG.rules.forEach(function (r) { if (prods.indexOf(r.product) < 0) prods.push(r.product); });
    chips($('optProduct'), 'product', prods, function (v) { return LAB.product[v] || v; }, function (v) {
      var m = rulesOf(v).reduce(function (a, r) { return Math.min(a, r.sale); }, Infinity);
      return '<small>' + won(m) + '~</small>';
    });
    chips($('optSide'), 'side', values('side'), function (v) { return LAB.side[v]; });
    chips($('optPaper'), 'paper', values('paper'), function (v) { return LAB.paper[v] || v; });
    chips($('optCoat'), 'coat', values('coat'), function (v) { return LAB.coat[v]; });
    chips($('optQty'), 'qty', values('qty'), function (v) { return Number(v).toLocaleString('ko-KR') + '매'; }, function (v) {
      var k = [S.side, S.coat, S.paper, v].join('|'), r = CFG.rules.filter(function (x) { return x.product === S.product && x.key === k; })[0];
      return r ? '<small>' + won(r.sale) + '</small>' : '';
    });
  }
  function renderThemes() {
    $('themes').innerHTML = Object.keys(THEMES).map(function (k) {
      var t = THEMES[k];
      return '<button type="button" data-v="' + k + '" aria-pressed="' + (S.theme === k) + '"><i style="background:' + t.main.rgb + ';--acc:' + t.accent.rgb + '"></i>' + t.name + '</button>';
    }).join('');
  }
  $('themes').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; S.theme = b.dataset.v; renderThemes(); update(); };
  $('tpls').onclick = function (e) {
    var b = e.target.closest('.tpl'); if (!b) return;
    S.tpl = b.dataset.v; S.face = 'front'; update();
  };
  $('faces').onclick = function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; S.face = b.dataset.face; update(); };
  $('guides').onchange = function () { S.guides = this.checked; update(); };

  // ---------- 입력 ----------
  function fmtPhone(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (/^01\d{9}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    if (/^01\d{8}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    if (/^02\d{7,8}$/.test(d)) return d.slice(0, 2) + '-' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
    if (/^0\d{9,10}$/.test(d)) return d.slice(0, 3) + '-' + d.slice(3, d.length - 4) + '-' + d.slice(-4);
    return String(v || '').trim();
  }
  var FIELDS = ['company', 'name', 'title', 'phone', 'tel', 'email', 'web', 'addr', 'slogan', 'qrUrl'];
  function data() {
    var p = { qr: $('f_qr').checked, theme: S.theme };
    FIELDS.forEach(function (k) { p[k] = $('f_' + k).value.replace(/\s+/g, ' ').trim(); });
    p.phone = fmtPhone(p.phone); p.tel = p.tel ? fmtPhone(p.tel) : '';
    if (!p.qr) p.qrUrl = '';
    return p;
  }
  function isEmpty(p) { return !FIELDS.some(function (k) { return k !== 'qrUrl' && p[k]; }); }
  function viewData() { var p = data(); if (isEmpty(p)) { var s = Object.assign({}, SAMPLE, { theme: S.theme, qr: p.qr, qrUrl: p.qrUrl }); return { p: s, sample: true }; } return { p: p, sample: false }; }
  ['f_phone', 'f_tel'].forEach(function (id) { $(id).addEventListener('blur', function () { if (this.value) this.value = fmtPhone(this.value); update(); }); });
  FIELDS.forEach(function (k) { $('f_' + k).addEventListener('input', schedule); });
  $('f_qr').onchange = function () { $('f_qrUrl').hidden = !this.checked; if (this.checked && !$('f_qrUrl').value) $('f_qrUrl').value = 'https://'; update(); };
  $('f_name').addEventListener('blur', function () { if (!$('r_name').value) $('r_name').value = this.value.trim(); });
  $('f_phone').addEventListener('blur', function () { if (!$('r_phone').value) $('r_phone').value = this.value.trim(); });
  $('r_phone').addEventListener('blur', function () { if (this.value) this.value = fmtPhone(this.value); });

  // 내 파일 올리기
  function onFile(kind) {
    return function () {
      var f = this.files && this.files[0];
      S.files[kind] = null;
      if (!f) { update(); return; }
      var ext = (f.name.split('.').pop() || '').toLowerCase();
      var info = { file: f, name: f.name, ext: ext, type: f.type, w: 0, h: 0, url: '' };
      if (['pdf', 'ai', 'jpg', 'jpeg', 'png'].indexOf(ext) < 0) info.err = 'PDF, JPG, PNG 파일만 올릴 수 있어요.';
      else if (f.size > 20 * 1024 * 1024) info.err = '파일이 20MB보다 커요. 용량을 줄여 주세요.';
      S.files[kind] = info;
      if (!info.err && /^(jpe?g|png)$/.test(ext)) {
        info.url = URL.createObjectURL(f);
        var img = new Image();
        img.onload = function () { info.w = img.naturalWidth; info.h = img.naturalHeight; update(); };
        img.src = info.url;
      }
      if (kind === 'back') S.face = 'back'; else S.face = 'front';
      update();
    };
  }
  $('up_front').onchange = onFile('front');
  $('up_back').onchange = onFile('back');

  // 주소 찾기 (카카오 우편번호 서비스)
  $('addrBtn').onclick = function () {
    var layer = $('postLayer');
    var go = function () {
      layer.hidden = false;
      new window.daum.Postcode({
        width: '100%', height: '100%',
        oncomplete: function (d) { $('r_zip').value = d.zonecode; $('r_addr1').value = d.roadAddress || d.jibunAddress; layer.hidden = true; $('r_addr2').focus(); },
      }).embed(layer);
    };
    if (window.daum && window.daum.Postcode) return go();
    var s = document.createElement('script');
    s.src = 'https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    s.onload = go;
    s.onerror = function () { $('r_zip').readOnly = false; $('r_addr1').readOnly = false; msg('주소 검색을 불러오지 못했어요. 우편번호와 주소를 직접 적어 주세요.'); };
    document.head.appendChild(s);
  };

  // ---------- 화면 갱신 ----------
  var timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(update, 120); }
  function msg(t, ok) { var m = $('msg'); m.textContent = t || ''; m.className = 'msg' + (ok ? ' ok' : ''); }
  function checks(p, side, tpl) {
    var w = [];
    if (tpl === 'upload') {
      ['front', 'back'].forEach(function (k) {
        if (k === 'back' && side !== 'double') return;
        var f = S.files[k], nm = k === 'front' ? '앞면' : '뒷면';
        if (!f) return;
        if (f.err) { w.push(['bad', nm + ' 파일: ' + f.err]); return; }
        if (f.w) {
          var long = Math.max(f.w, f.h), short = Math.min(f.w, f.h), ratio = long / short;
          if (long < 1060) w.push(['warn', nm + ' 이미지 해상도가 낮아 흐리게 인쇄될 수 있어요(현재 ' + f.w + '×' + f.h + ', 권장 1087×614 이상).']);
          if (Math.abs(ratio - 92 / 52) > 0.09 && Math.abs(ratio - 1.8) > 0.09) w.push(['warn', nm + ' 이미지 비율이 명함(92×52mm)과 달라 일부가 잘리거나 여백이 생길 수 있어요.']);
        }
        if (/^(pdf|ai)$/.test(f.ext)) w.push(['warn', nm + ' 파일은 인쇄 담당자가 크기와 재단선을 확인한 뒤 제작해요. 문제가 있으면 연락드려요.']);
      });
      return w;
    }
    var faces = [build(tpl, 'front', p, side)];
    if (side === 'double') faces.push(build(tpl, 'back', p, side));
    var miss = [], over = [], edge = [], mod = 0;
    faces.forEach(function (sc) {
      sc.miss.forEach(function (c) { if (miss.indexOf(c) < 0) miss.push(c); });
      sc.over.forEach(function (c) { if (over.indexOf(c) < 0) over.push(c); });
      sc.boxes.forEach(function (b) { if (b.x0 < SAFE.x0 - 0.05 || b.x1 > SAFE.x1 + 0.05 || b.y0 < SAFE.y0 - 0.05 || b.y1 > SAFE.y1 + 0.05) { if (edge.indexOf(b.label) < 0) edge.push(b.label); } });
      if (sc.qrMod) mod = sc.qrMod;
    });
    if (miss.length) w.push(['bad', '명함 글꼴에 없는 글자는 빠지고 인쇄돼요: ' + miss.slice(0, 8).join(' ')]);
    if (over.length) w.push(['bad', '글자가 길어 칸에 다 들어가지 않아요: ' + over.join(', ') + '. 조금 줄여 주세요.']);
    if (edge.length) w.push(['warn', '재단선 가까이에 있는 글자가 있어요: ' + edge.join(', ')]);
    if (p.qr && !/^https?:\/\/\S+\.\S+/.test(p.qrUrl)) w.push(['bad', 'QR 주소를 https://로 시작하는 전체 주소로 적어 주세요.']);
    if (mod && mod < 0.3) w.push(['warn', 'QR 주소가 길어 점이 작게 찍혀요. 더 짧은 주소를 쓰면 잘 읽혀요.']);
    if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) w.push(['warn', '이메일 주소 형식을 확인해 주세요.']);
    return w;
  }
  function renderThumbs(p) {
    var box = $('tpls');
    if (!S.fonts) return;
    box.innerHTML = TPLS.map(function (t) {
      var inner = t[0] === 'upload' ? '<div class="up">PDF·JPG·PNG</div>' : svg(build(t[0], 'front', p, 'double'), false, t[1]);
      return '<button type="button" class="tpl" data-v="' + t[0] + '" aria-pressed="' + (S.tpl === t[0]) + '">' + inner + '<span>' + t[1] + '</span></button>';
    }).join('');
  }
  function update() {
    var rule = curRule(), upload = S.tpl === 'upload', dbl = S.side === 'double';
    if (!dbl && S.face === 'back') S.face = 'front';
    $('designFields').hidden = upload; $('uploadFields').hidden = !upload; $('themeField').hidden = upload;
    $('sloganRow').hidden = !dbl; $('upBackRow').hidden = !dbl;
    $('paperField').hidden = values('paper').length < 2 && S.product !== 'premium';
    $('coatField').hidden = values('coat').length < 2;
    var fb = $('faces').querySelectorAll('button');
    fb[0].setAttribute('aria-pressed', String(S.face === 'front')); fb[1].setAttribute('aria-pressed', String(S.face === 'back')); fb[1].disabled = !dbl;
    $('testRow').hidden = !CFG.admin;
    // 금액
    if (rule) {
      var test = CFG.admin && $('a_test').checked;
      $('sumLabel').textContent = rule.label.replace(/^(일반명함|고급명함) /, '$1 · ');
      $('sumSale').textContent = test ? '1,000원 (테스트)' : won(rule.sale);
      $('sumShip').textContent = test ? '0원' : rule.ship ? won(rule.ship) : '무료';
      $('sumTotal').textContent = won(test ? 1000 : rule.total);
    }
    var btn = $('orderBtn');
    if (!CFG.open && !CFG.admin) { btn.disabled = true; btn.textContent = '오픈 준비 중이에요'; }
    else { btn.disabled = S.busy; if (!S.busy) btn.textContent = rule ? won(CFG.admin && $('a_test').checked ? 1000 : rule.total) + ' 결제하기' : '옵션을 골라 주세요'; }
    if (!S.fonts) return;
    var v = viewData();
    renderThumbs(v.p);
    var pv = $('pvBox'), note = '화면 색은 실제 인쇄 색과 조금 다를 수 있어요.';
    if (upload) {
      var f = S.files[S.face];
      if (!f) pv.innerHTML = '<div class="filebox">' + (S.face === 'front' ? '앞면' : '뒷면') + ' 파일을 올리면 여기에 보여요</div>';
      else if (f.url) pv.innerHTML = '<img alt="올린 파일 미리보기" src="' + f.url + '">';
      else pv.innerHTML = '<div class="filebox"><b>' + f.name.replace(/[<>&"]/g, '') + '</b><br>' + (f.err ? f.err : 'PDF 파일은 인쇄 담당자가 확인해요') + '</div>';
    } else {
      pv.innerHTML = svg(build(S.tpl, S.face, v.p, S.side), S.guides, S.face === 'front' ? '앞면 미리보기' : '뒷면 미리보기');
      if (v.sample) note = '예시 내용으로 보여 드려요. 내용을 적으면 바로 바뀌어요.';
      else if (S.guides) note = '분홍 선은 재단선, 파란 점선 안쪽이 안전 영역이에요.';
    }
    $('pvNote').textContent = note;
    var w = upload ? checks(null, S.side, 'upload') : v.sample ? [] : checks(v.p, S.side, S.tpl);
    $('warns').innerHTML = w.map(function (x) { return '<li class="' + x[0] + '">' + x[1].replace(/[<>&]/g, '') + '</li>'; }).join('');
  }
  $('a_test').onchange = update;

  // ---------- 주문 ----------
  function fail(t, el) { msg(t); if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return false; }
  function validate(p) {
    if (!curRule()) return fail('옵션을 다시 골라 주세요.');
    if (S.tpl === 'upload') {
      if (!S.files.front) return fail('앞면 파일을 올려 주세요.', $('up_front'));
      if (S.side === 'double' && !S.files.back) return fail('뒷면 파일을 올려 주세요.', $('up_back'));
      var e = ['front', 'back'].map(function (k) { return S.files[k] && S.files[k].err; }).filter(Boolean)[0];
      if (e) return fail(e);
    } else {
      if (!p.name) return fail('명함에 들어갈 이름을 적어 주세요.', $('f_name'));
      if (!p.phone) return fail('명함에 들어갈 휴대폰 번호를 적어 주세요.', $('f_phone'));
      var bad = checks(p, S.side, S.tpl).filter(function (x) { return x[0] === 'bad'; })[0];
      if (bad) return fail(bad[1]);
    }
    if (!$('r_name').value.trim()) return fail('받는 분 이름을 적어 주세요.', $('r_name'));
    if (!/^01[016789]\d{7,8}$/.test($('r_phone').value.replace(/\D/g, ''))) return fail('받는 분 휴대폰 번호를 확인해 주세요.', $('r_phone'));
    if (!/^\d{5}$/.test($('r_zip').value.trim()) || !$('r_addr1').value.trim()) return fail('주소 찾기로 배송 주소를 넣어 주세요.', $('addrBtn'));
    if (!$('r_addr2').value.trim()) return fail('상세 주소(동, 호수)를 적어 주세요. 없으면 "없음"이라고 적어 주세요.', $('r_addr2'));
    if (!($('a_proof').checked && $('a_privacy').checked && $('a_refund').checked)) return fail('확인 항목 3개에 모두 체크해 주세요.', $('a_proof'));
    return true;
  }
  function api(url, opt) {
    return fetch(url, opt).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { d._status = r.status; return d; }); });
  }
  function busy(on, label) { S.busy = on; var b = $('orderBtn'); b.disabled = on; if (on && label) b.textContent = label; if (!on) update(); }
  $('orderBtn').onclick = function () {
    if (S.busy) return;
    msg('');
    if (!CFG.open && !CFG.admin) return msg('지금은 오픈 준비 중이라 주문을 받지 않아요.');
    if (!S.fonts && S.tpl !== 'upload') return msg('글꼴을 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요.');
    var p = S.tpl === 'upload' ? null : data();
    if (!validate(p)) return;
    busy(true, '인쇄 파일을 만드는 중');
    var uploads = [];
    if (S.tpl === 'upload') {
      uploads.push(['front', S.files.front.file, S.files.front.name]);
      if (S.side === 'double') uploads.push(['back', S.files.back.file, S.files.back.name]);
    } else {
      var scenes = [build(S.tpl, 'front', p, S.side)];
      if (S.side === 'double') scenes.push(build(S.tpl, 'back', p, S.side));
      uploads.push(['design', makePDF(scenes), 'design.pdf']);
    }
    var body = {
      product: S.product, side: S.side, coat: S.coat, paper: S.paper, qty: S.qty, template: S.tpl, design: p,
      name: $('r_name').value.trim(), phone: $('r_phone').value, zip: $('r_zip').value.trim(), addr1: $('r_addr1').value.trim(),
      addr2: $('r_addr2').value.trim(), memo: $('r_memo').value.trim(),
      agree: { proof: $('a_proof').checked, privacy: $('a_privacy').checked, refund: $('a_refund').checked },
      test: !!(CFG.admin && $('a_test').checked),
    };
    var ord = null;
    api('/api/print/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (d) {
        if (!d.order_no) throw new Error(d.error || '주문서를 만들지 못했어요.');
        ord = d;
        busy(true, '파일을 올리는 중');
        return uploads.reduce(function (pr, u) {
          return pr.then(function () {
            return api('/api/print/orders/' + d.order_no + '/file?kind=' + u[0] + '&t=' + encodeURIComponent(d.token), {
              method: 'PUT', headers: { 'content-type': u[1].type || 'application/octet-stream', 'x-file-name': encodeURIComponent(u[2]) }, body: u[1],
            }).then(function (x) { if (!x.ok) throw new Error(x.error || '파일을 올리지 못했어요.'); });
          });
        }, Promise.resolve());
      })
      .then(function () {
        busy(true, '결제창을 여는 중');
        return api('/api/print/orders/' + ord.order_no + '/pay?t=' + encodeURIComponent(ord.token), { method: 'POST' });
      })
      .then(function (d) {
        var done = '/print/done?no=' + ord.order_no + '&t=' + encodeURIComponent(ord.token);
        if (d.payurl) { location.href = d.payurl; return; }
        if (d.paid) { location.href = done; return; }
        busy(false);
        if (d.code === 'pay_not_ready') msg('주문서(' + ord.order_no + ')는 저장됐지만 카드 결제 연결을 준비하고 있어요. 관리 화면에서 확인해 주세요.');
        else msg(d.error || '결제창을 열지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      })
      .catch(function (e) { busy(false); msg(e.message || '연결이 잠시 끊겼어요. 다시 시도해 주세요.'); });
  };

  // ---------- 시작 ----------
  fix(null); renderOptions(); renderThemes(); update();
  loadFonts().then(function () { S.fonts = true; update(); })
    .catch(function () { $('pvBox').innerHTML = '<div class="filebox">글꼴을 불러오지 못했어요. 새로고침해 주세요.</div>'; });
})();
