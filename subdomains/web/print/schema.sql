-- 애드블스 명함·인쇄 주문 (web.adbles.com/print) D1: adbles-print
-- 금액은 모두 정수(원, 부가세 포함). 새 테이블만 만든다(기존 데이터와 무관).

CREATE TABLE IF NOT EXISTS print_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no TEXT NOT NULL UNIQUE,
  ref_code TEXT,
  product_code TEXT NOT NULL,
  template_id TEXT,
  option_json TEXT NOT NULL,
  design_json TEXT,
  design_file_url TEXT,
  user_file_url TEXT,
  preview_url TEXT,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  ship_zip TEXT,
  ship_addr1 TEXT,
  ship_addr2 TEXT,
  memo TEXT,
  cost_price INTEGER NOT NULL,
  ship_cost INTEGER NOT NULL DEFAULT 0,
  sale_price INTEGER NOT NULL,
  ship_fee INTEGER NOT NULL DEFAULT 0,
  margin_rate REAL NOT NULL,
  pay_status TEXT NOT NULL DEFAULT 'pending',
  pay_mul_no TEXT,
  pay_type TEXT,
  paid_at TEXT,
  cancelled_at TEXT,
  print_status TEXT NOT NULL DEFAULT 'waiting',
  wow_order_id TEXT,
  wow_sent_at TEXT,
  wow_tries INTEGER NOT NULL DEFAULT 0,
  wow_paid INTEGER NOT NULL DEFAULT 0,
  admin_memo TEXT,
  invoice_no TEXT,
  need_manual INTEGER NOT NULL DEFAULT 0,
  fail_reason TEXT,
  upload_token TEXT,
  is_test INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_print_orders_created ON print_orders(created_at);
CREATE INDEX IF NOT EXISTS idx_print_orders_pay ON print_orders(pay_status);

CREATE TABLE IF NOT EXISTS print_price_rules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_code TEXT NOT NULL,
  option_key TEXT NOT NULL,
  label TEXT NOT NULL,
  cost_price INTEGER NOT NULL,
  margin_rate REAL,
  wow_json TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(product_code, option_key)
);

CREATE TABLE IF NOT EXISTS print_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  thumb_url TEXT,
  base_pdf_url TEXT,
  editable_fields_json TEXT,
  sort INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS pay_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no TEXT,
  mul_no TEXT NOT NULL,
  pay_state TEXT NOT NULL,
  price INTEGER,
  verdict TEXT NOT NULL,
  raw_json TEXT,
  received_at TEXT NOT NULL DEFAULT (datetime('now')),
  -- 검증을 통과한 통보(verdict='ok')만 결제번호·상태별로 한 번 처리한다. 거절된 통보가 정상 통보를 막지 않게 verdict 를 포함한다.
  UNIQUE(mul_no, pay_state, verdict)
);

CREATE TABLE IF NOT EXISTS print_settings (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 기본 설정 (이미 있으면 그대로 둔다)
INSERT OR IGNORE INTO print_settings (k, v) VALUES
  ('margin_rate', '0.2'),
  ('ship_fee', '3000'),
  ('ship_free_over', '20000'),
  ('wow_ship_cost', '2970'),
  ('wow_ship_free_over', '20000'),
  ('nav_on', '0'),
  ('banner_text', '명함 500매 3,960원부터 · 시안 고르고 바로 주문'),
  ('lead_days', '영업일 기준 2~4일 제작 후 택배 출고'),
  ('biz_info', '운영 애드블스 · 대표 박서희 · 사업자등록번호 479-93-02093 · 통신판매업 신고번호 (신고 후 표시) · contact@adbles.com'),
  ('keep_years', '5');

-- 템플릿 4종 + 내 파일 올리기
INSERT OR IGNORE INTO print_templates (id, name, editable_fields_json, sort, active) VALUES
  ('modern', '모던 라인', '["company","name","title","phone","email","web","qr"]', 1, 1),
  ('center', '센터 클래식', '["company","name","title","phone","email","web","qr"]', 2, 1),
  ('panel', '컬러 패널', '["company","name","title","phone","email","web","qr"]', 3, 1),
  ('dark', '다크 시그니처', '["company","name","title","phone","email","web","qr"]', 4, 1),
  ('upload', '내 파일 올리기', '[]', 9, 1);

-- 와우프레스 원가표 (2026-12-17 사이트 화면 '총 결제금액', 부가세 포함)
-- 일반명함 ProdNo 40073, 90x50, 최소 500매 / 단면 ColorNo 255, 양면 256 / 무광코팅 22902, 무코팅 22901 / 219g 22907, 250g 22908
INSERT OR IGNORE INTO print_price_rules (product_code, option_key, label, cost_price, wow_json) VALUES
  ('basic', 'single|matte|219|500',  '일반명함 단면 무광코팅 219g 500매', 3960,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22907,"qty":500}'),
  ('basic', 'single|matte|219|1000', '일반명함 단면 무광코팅 219g 1000매', 7040, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22907,"qty":1000}'),
  ('basic', 'single|matte|219|2000', '일반명함 단면 무광코팅 219g 2000매', 13310, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22907,"qty":2000}'),
  ('basic', 'single|matte|250|500',  '일반명함 단면 무광코팅 250g 500매', 4180,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22908,"qty":500}'),
  ('basic', 'single|matte|250|1000', '일반명함 단면 무광코팅 250g 1000매', 7480, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22908,"qty":1000}'),
  ('basic', 'single|matte|250|2000', '일반명함 단면 무광코팅 250g 2000매', 14300, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22902,"paper":22908,"qty":2000}'),
  ('basic', 'single|none|219|500',   '일반명함 단면 무코팅 219g 500매', 3410,   '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22907,"qty":500}'),
  ('basic', 'single|none|219|1000',  '일반명함 단면 무코팅 219g 1000매', 5940,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22907,"qty":1000}'),
  ('basic', 'single|none|219|2000',  '일반명함 단면 무코팅 219g 2000매', 11550, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22907,"qty":2000}'),
  ('basic', 'single|none|250|500',   '일반명함 단면 무코팅 250g 500매', 3410,   '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22908,"qty":500}'),
  ('basic', 'single|none|250|1000',  '일반명함 단면 무코팅 250g 1000매', 5940,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22908,"qty":1000}'),
  ('basic', 'single|none|250|2000',  '일반명함 단면 무코팅 250g 2000매', 11550, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":255,"coat":22901,"paper":22908,"qty":2000}'),
  ('basic', 'double|matte|219|500',  '일반명함 양면 무광코팅 219g 500매', 4950,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22907,"qty":500}'),
  ('basic', 'double|matte|219|1000', '일반명함 양면 무광코팅 219g 1000매', 9570, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22907,"qty":1000}'),
  ('basic', 'double|matte|219|2000', '일반명함 양면 무광코팅 219g 2000매', 18590, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22907,"qty":2000}'),
  ('basic', 'double|matte|250|500',  '일반명함 양면 무광코팅 250g 500매', 5390,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22908,"qty":500}'),
  ('basic', 'double|matte|250|1000', '일반명함 양면 무광코팅 250g 1000매', 10340, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22908,"qty":1000}'),
  ('basic', 'double|matte|250|2000', '일반명함 양면 무광코팅 250g 2000매', 19800, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22902,"paper":22908,"qty":2000}'),
  ('basic', 'double|none|219|500',   '일반명함 양면 무코팅 219g 500매', 4510,   '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22907,"qty":500}'),
  ('basic', 'double|none|219|1000',  '일반명함 양면 무코팅 219g 1000매', 8690,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22907,"qty":1000}'),
  ('basic', 'double|none|219|2000',  '일반명함 양면 무코팅 219g 2000매', 16720, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22907,"qty":2000}'),
  ('basic', 'double|none|250|500',   '일반명함 양면 무코팅 250g 500매', 4510,   '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22908,"qty":500}'),
  ('basic', 'double|none|250|1000',  '일반명함 양면 무코팅 250g 1000매', 8690,  '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22908,"qty":1000}'),
  ('basic', 'double|none|250|2000',  '일반명함 양면 무코팅 250g 2000매', 16720, '{"ProdNo":40073,"SizeNo":5458,"ColorNo":256,"coat":22901,"paper":22908,"qty":2000}'),
  -- 특수지명함 ProdNo 40070, 아르떼 울트라화이트 310g 양면
  ('premium', 'double|none|arte310|200', '고급명함 아르떼 310g 양면 200매', 7370,  '{"ProdNo":40070,"paper":"arte-ultrawhite-310","ColorNo":256,"qty":200}'),
  ('premium', 'double|none|arte310|400', '고급명함 아르떼 310g 양면 400매', 14960, '{"ProdNo":40070,"paper":"arte-ultrawhite-310","ColorNo":256,"qty":400}');
