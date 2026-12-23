export const DEAHANIN = {
  name: "대한인력 주식회사",
  shortName: "대한인력",
  englishName: "DAEHAN MANPOWER CO., LTD.",
  siteUrl: "https://adbles.com/deahanin",
  phone: "010-7102-4129",
  phoneHref: "tel:010-7102-4129",
  fax: "0504-265-8549",
  address: "충청남도 천안시 서북구 성환읍 성환1로 267-1, 1층",
  postalCode: "31008",
  stationGuide: "1호선 성환역 1번 출구에서 351m, 도보 약 5분",
  coordinates: { lat: 36.9163, lng: 127.1319 },
  naverPlaceUrl: "https://map.naver.com/p/entry/place/2006987955",
  keywords: [
    "대한인력",
    "대한인력 주식회사",
    "천안 인력공급",
    "천안 인력사무소",
    "성환 인력",
    "환경관리",
    "인력 아웃소싱",
    "고용알선",
    "건설현장 인력",
    "공공기관 환경관리",
  ],
  headline: "현장에 꼭 맞는 사람,\n끝까지 책임지는 관리.",
  lead: "대한인력은 건설·공공기관·기업의 환경관리와 인력 아웃소싱을 인증을 바탕으로 운영하는 전문 기업입니다.",
  subCopy:
    "신뢰 · 책임 · 상생. 현장 중심의 인력 운영과 세심한 현장 케어로, 발주처와 근로자 모두에게 든든한 파트너가 되겠습니다.",
  companyIntro: [
    "믿을 수 있는 인력 관리와 세심한 현장 케어를 함께하는 대한인력 주식회사입니다.",
    "건설 현장부터 공공기관, 기업 사업장까지 — 현장마다 다른 조건에 꼭 맞는 인력을 연결하고, 환경관리까지 책임지며 안정적인 고용 연계를 만들어 갑니다.",
    "사람을 보내는 데서 끝나지 않습니다. 배치 이후의 현장 관리까지가 대한인력의 일입니다.",
  ],
} as const;

export interface BusinessArea {
  slug: string;
  order: string;
  category: "인력운영" | "환경관리" | "고용·현장";
  label: string;
  title: string;
  shortDesc: string;
  summary: string;
  target: string;
  scope: string;
  standard: string;
  image: string;
  imageAlt: string;
  quote: string;
  detailIntro: string;
  sequence: Array<{ step: string; tag: string; title: string; desc: string }>;
  checklist: Array<{ label: string; detail: string }>;
}

export const BUSINESS_AREAS: BusinessArea[] = [
  {
    slug: "outsourcing",
    order: "01",
    category: "인력운영",
    label: "인력 아웃소싱",
    title: "인력 아웃소싱",
    shortDesc: "생산직·건설현장·일반노무·사무직, 현장 조건에 맞는 인력 운영",
    summary: "건설·제조·물류·사무 현장의 작업 조건과 일정에 맞춰 검증된 인력을 안정적으로 운영합니다.",
    target: "건설사 · 제조기업 · 물류센터 · 공공기관",
    scope: "현장 조건 파악 · 인력 선발 · 배치 · 근태 및 현장 관리",
    standard: "현장 적합도 우선 선발과 배치 후 지속 소통",
    image: "/deahanin/biz-outsourcing.jpg",
    imageAlt: "안전조끼와 안전모를 착용하고 산업현장에서 업무를 조율하는 한국인 작업자들",
    quote: "사람을 보내는 데서 끝나지 않습니다. 현장이 안정적으로 돌아갈 때까지 함께 관리합니다.",
    detailIntro:
      "현장마다 작업 강도, 교대 시간, 안전 규정, 숙련도 기준이 다릅니다. 대한인력은 단순 인원 충원이 아니라 발주처의 공정 흐름과 작업 특성을 먼저 확인한 뒤, 조건에 맞는 인력을 선발해 배치하고 근태와 현장 적응까지 책임집니다.",
    sequence: [
      { step: "01", tag: "상담", title: "현장 조건 파악", desc: "업종, 직무 범위, 근무 시간, 필요 인원, 안전 기준을 먼저 정리합니다." },
      { step: "02", tag: "선발", title: "맞춤 인력 매칭", desc: "생산·건설·일반노무·사무 등 직무에 맞는 경력과 성실도를 기준으로 선발합니다." },
      { step: "03", tag: "배치", title: "안전 안내 및 투입", desc: "현장 투입 전 기본 안전 수칙과 작업 동선을 안내하고 일정에 맞춰 배치합니다." },
      { step: "04", tag: "관리", title: "배치 후 현장 케어", desc: "근태 확인, 결원 대비, 발주처 담당자와의 정기 소통으로 안정적 운영을 유지합니다." },
    ],
    checklist: [
      { label: "건설현장", detail: "신호수, 현장 정리, 자재 운반, 보조 노무 등 공정별 필요 인력 운영" },
      { label: "생산·제조", detail: "제조 라인, 포장, 검수, 물류 상하차 등 사업장 일정에 맞춘 인력 공급" },
      { label: "일반·사무", detail: "행정 보조, 현장 사무 지원, 시설 안내 등 기관·기업 맞춤형 인력 지원" },
      { label: "사후 관리", detail: "근태 점검, 교체·충원 신속 대응, 현장 애로사항 상시 소통" },
    ],
  },
  {
    slug: "environment",
    order: "02",
    category: "환경관리",
    label: "환경관리",
    title: "환경관리",
    shortDesc: "사업장·공공시설의 깨끗하고 안전한 환경 유지 관리",
    summary: "공공기관, 기업 사옥, 산업시설의 위생과 동선 안전을 체계적인 점검 기준으로 유지합니다.",
    target: "공공기관 · 기업 사업장 · 산업단지 · 대형 시설",
    scope: "정기 환경관리 · 시설 미화 · 작업 구역 정리 · 위생 점검",
    standard: "구역별 점검표 기반의 일관된 청결·안전 유지",
    image: "/deahanin/biz-environment.jpg",
    imageAlt: "깔끔한 한국 공공·기업 시설 외관과 보행로를 관리하는 환경관리 전문 인력",
    quote: "깨끗한 현장은 보기 좋은 공간을 넘어, 사고를 줄이고 업무 효율을 높이는 기본입니다.",
    detailIntro:
      "공공기관과 기업 사업장의 환경관리는 이용자와 근로자의 안전, 그리고 기관의 첫인상과 직결됩니다. 대한인력은 시설의 이용 시간대와 구역별 특성을 반영해 업무에 방해되지 않는 관리 동선을 설계하고 꾸준히 유지합니다.",
    sequence: [
      { step: "01", tag: "진단", title: "시설 구조·동선 확인", desc: "이용 인원, 주요 오염 구간, 관리 시간대와 안전 유의 구역을 확인합니다." },
      { step: "02", tag: "설계", title: "구역별 관리 계획", desc: "일일·주간·월간 단위로 구역별 관리 기준과 담당 배치를 수립합니다." },
      { step: "03", tag: "실행", title: "표준 작업 수행", desc: "안전 수칙을 준수하며 업무 시간과 동선을 고려해 세심하게 관리합니다." },
      { step: "04", tag: "점검", title: "정기 확인·개선", desc: "현장 점검과 발주처 피드백을 반영해 관리 품질을 일정하게 유지합니다." },
    ],
    checklist: [
      { label: "공공시설", detail: "민원 공간, 복도, 로비, 외곽 보행로 등 다중 이용 구역의 상시 환경 유지" },
      { label: "기업 사옥", detail: "업무 공간, 회의실, 공용부, 휴게 공간의 쾌적하고 단정한 상태 관리" },
      { label: "산업·현장", detail: "작업 구역 주변 정리정돈, 통행로 확보, 쾌적한 작업 환경 유지 지원" },
      { label: "품질 유지", detail: "담당 관리자 순회 점검 및 계절·행사별 집중 관리 대응" },
    ],
  },
  {
    slug: "employment",
    order: "03",
    category: "고용·현장",
    label: "고용 연계",
    title: "고용 연계",
    shortDesc: "구인 기업과 구직자를 잇는 안정적인 고용 연결",
    summary: "기업이 필요로 하는 역량과 구직자의 희망 조건을 세밀하게 맞춰 오래 일할 수 있는 연결을 만듭니다.",
    target: "천안·충남 구인 기업 · 생산/건설/노무/사무 구직자",
    scope: "구인 조건 정리 · 구직 상담 · 적합 매칭 · 입사 후 정착 지원",
    standard: "단기 알선을 넘어 기업과 근로자 모두가 만족하는 상생 매칭",
    image: "/deahanin/biz-employment.jpg",
    imageAlt: "현장 관리자와 근로자가 배치 일정표를 함께 확인하며 소통하는 모습",
    quote: "기업에는 믿고 맡길 사람을, 구직자에게는 안심하고 일할 현장을 연결합니다.",
    detailIntro:
      "구인 기업은 성실하게 오래 일할 인력을 찾고, 구직자는 근무 조건이 투명하고 안전한 일터를 찾습니다. 대한인력은 양측의 조건을 정확히 전달하고 조율해 불필요한 이직과 현장 공백을 줄입니다.",
    sequence: [
      { step: "01", tag: "접수", title: "구인·구직 조건 확인", desc: "기업의 직무·근무 조건과 구직자의 경력·희망 지역을 정확히 파악합니다." },
      { step: "02", tag: "상담", title: "1:1 맞춤 안내", desc: "현장 환경, 업무 내용, 출퇴근 여건을 투명하게 안내해 기대치를 맞춥니다." },
      { step: "03", tag: "연계", title: "신속한 면접·배치", desc: "조건이 맞는 기업과 구직자를 연결하고 출근 일정을 조율합니다." },
      { step: "04", tag: "상생", title: "초기 정착 소통", desc: "근무 시작 후 적응 상태를 살피며 안정적인 고용 관계를 돕습니다." },
    ],
    checklist: [
      { label: "생산·제조직", detail: "천안·아산·충남 산업단지 제조 및 물류 현장 일자리 연계" },
      { label: "건설·현장직", detail: "신호수, 현장 보조, 정리 인력 등 안전 기준을 갖춘 현장 연결" },
      { label: "일반노무·시설", detail: "사업장·공공기관 시설 및 환경관리 분야 안정 근무 연계" },
      { label: "사무·지원직", detail: "현장 사무, 일반 행정 보조 등 기업 맞춤형 인력 알선" },
    ],
  },
  {
    slug: "field-care",
    order: "04",
    category: "고용·현장",
    label: "현장 케어",
    title: "현장 케어",
    shortDesc: "배치 후 점검과 소통으로 이어지는 세심한 현장 관리",
    summary: "배치 이후에도 현장 관리자 소통, 안전 확인, 신속한 대체 인력 대응으로 운영 공백을 막습니다.",
    target: "인력·환경관리 위탁 발주처 및 소속 근로자",
    scope: "정기 현장 순찰 · 근태 점검 · 안전 보호구 확인 · 민원·요청 즉시 대응",
    standard: "배치 후에도 끊기지 않는 단일 담당 소통 체계",
    image: "/deahanin/field-signalman.webp",
    imageAlt: "대한인력 깃발을 메고 신호봉과 안전 장비를 갖춘 건설현장 신호수 실사 사진",
    quote: "현장의 작은 불편을 먼저 살피는 관리가 발주처의 신뢰와 무사고 현장을 만듭니다.",
    detailIntro:
      "인력 운영에서 진짜 차이는 배치 다음 날부터 드러납니다. 대한인력은 담당 관리자가 현장의 작업 환경, 안전 장비 착용 상태, 근로자 애로사항과 발주처 요청을 꾸준히 점검해 문제가 커지기 전에 해결합니다.",
    sequence: [
      { step: "01", tag: "점검", title: "배치 직후 적응 확인", desc: "투입 초기 업무 이해도와 현장 안전 수칙 숙지 여부를 확인합니다." },
      { step: "02", tag: "소통", title: "발주처·근로자 양방향 연락", desc: "현장 담당자와 근로자의 의견을 모두 듣고 조율합니다." },
      { step: "03", tag: "대응", title: "결원·증원 신속 조치", desc: "일정 변동이나 갑작스러운 결원 발생 시 빠르게 대체 방안을 마련합니다." },
      { step: "04", tag: "유지", title: "지속적 품질 개선", desc: "현장별 운영 기록을 바탕으로 더 안정적인 인력 운영 체계를 유지합니다." },
    ],
    checklist: [
      { label: "근태·배치", detail: "출근 확인 및 현장 투입 현황 상시 관리" },
      { label: "안전 확인", detail: "안전모·안전조끼·신호장비 등 기본 보호구 착용 상태 점검" },
      { label: "신속 대응", detail: "현장 요청 사항 및 인원 조정 필요 시 담당자 즉시 소통" },
      { label: "근로자 케어", detail: "현장 고충 청취 및 안전한 근무 여건 유지를 위한 상생 지원" },
    ],
  },
];

export interface FieldCase {
  id: string;
  order: string;
  category: "건설현장" | "환경관리" | "인력운영" | "안전관리";
  region: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  isRealPhoto?: boolean;
}

export const FIELD_CASES: FieldCase[] = [
  {
    id: "signalman-field",
    order: "01",
    category: "건설현장",
    region: "충남 천안",
    title: "건설현장 신호수 및 안전 동선 운영",
    subtitle: "실제 현장 사진 · 대한인력 현장 배치",
    summary:
      "건설현장 진출입 차량과 보행자 안전을 지키는 신호수 배치 및 현장 안전 수칙 준수 운영 모습입니다.",
    image: "/deahanin/field-signalman.webp",
    imageAlt: "대한인력 깃발과 안전모, 안전조끼, 신호봉을 갖춘 건설현장 신호수 실사",
    isRealPhoto: true,
  },
  {
    id: "industrial-outsourcing",
    order: "02",
    category: "인력운영",
    region: "천안·아산 산업단지",
    title: "산업·물류 현장 맞춤 인력 아웃소싱",
    subtitle: "인력 운영 · 생산/물류/노무",
    summary:
      "공정 일정과 작업 특성에 맞춰 인력을 선발·배치하고, 근태와 현장 적응을 함께 관리합니다.",
    image: "/deahanin/biz-outsourcing.jpg",
    imageAlt: "산업시설 현장에서 안전장비를 착용하고 협업하는 인력 운영 모습",
  },
  {
    id: "public-environment",
    order: "03",
    category: "환경관리",
    region: "충남권 공공·기업 시설",
    title: "공공기관 및 기업 사업장 환경관리",
    subtitle: "환경관리 · 정기 위생·미화",
    summary:
      "시설 이용 동선과 업무 시간대를 고려한 구역별 관리 계획으로 쾌적하고 안전한 공간을 유지합니다.",
    image: "/deahanin/biz-environment.jpg",
    imageAlt: "공공 및 기업 시설의 깨끗한 외관과 보행로를 관리하는 환경관리 전문 인력",
  },
  {
    id: "safety-tbm",
    order: "04",
    category: "안전관리",
    region: "전 현장 공통 기준",
    title: "작업 전 안전 점검 및 현장 교육(TBM)",
    subtitle: "안전관리 · 배치 전·후 교육",
    summary:
      "작업 시작 전 보호구 착용 상태와 위험 요인을 함께 확인하고, 안전한 작업 기준을 우선으로 운영합니다.",
    image: "/deahanin/safety-briefing.jpg",
    imageAlt: "안전모와 안전조끼를 착용한 작업자들이 작업 전 안전 교육에 참여하는 모습",
  },
];

export const CORE_VALUES = [
  {
    no: "01",
    title: "신뢰",
    en: "TRUST",
    desc: "약속한 인원과 일정, 현장 기준을 정확하게 지킵니다. 발주처와 근로자 모두에게 투명한 조건으로 소통합니다.",
  },
  {
    no: "02",
    title: "책임",
    en: "ACCOUNTABILITY",
    desc: "사람을 보내는 데서 끝나지 않습니다. 배치 이후의 근태, 안전, 현장 적응까지 하나의 책임선으로 관리합니다.",
  },
  {
    no: "03",
    title: "상생",
    en: "COEXISTENCE",
    desc: "기업에는 안정적인 인력 파트너로, 근로자에게는 안심하고 일할 수 있는 일터 연결로 함께 성장합니다.",
  },
];

export const OPERATION_STEPS = [
  {
    no: "01",
    title: "상담 접수",
    status: "전화·온라인",
    desc: "필요한 인력 규모, 업종, 환경관리 범위와 시작 일정을 확인합니다.",
  },
  {
    no: "02",
    title: "현장 파악",
    status: "조건 검토",
    desc: "작업 동선, 안전 유의사항, 근무 시간과 현장별 요구 조건을 정리합니다.",
  },
  {
    no: "03",
    title: "인력 배치",
    status: "선발·투입",
    desc: "조건에 맞는 인력을 선발하고 안전 안내를 거쳐 일정에 맞춰 배치합니다.",
  },
  {
    no: "04",
    title: "현장 케어",
    status: "지속 관리",
    desc: "배치 후 근태·안전 점검과 발주처 소통으로 안정적인 운영을 이어갑니다.",
  },
];

export const SAFETY_LEVELS = [
  {
    code: "STEP 1",
    title: "배치 전 안전 안내",
    desc: "현장별 작업 특성, 위험 구역, 비상 연락 체계를 투입 전 사전 안내합니다.",
  },
  {
    code: "STEP 2",
    title: "보호구·신호체계 확인",
    desc: "안전모, 안전조끼, 안전화, 신호봉 등 필수 장비 착용 상태를 작업 전 확인합니다.",
  },
  {
    code: "STEP 3",
    title: "위험 시 작업 중지 우선",
    desc: "기상 악화, 동선 간섭, 안전 조건 미확보 시 작업을 멈추고 현장 담당자와 즉시 협의합니다.",
  },
];

export const RECRUIT_ROLES = [
  {
    no: "01",
    title: "건설현장 · 신호수",
    target: "건설현장 진출입 안내, 신호수, 현장 정리 및 보조",
    note: "안전장비 착용 및 현장 안전 수칙 준수 가능자",
  },
  {
    no: "02",
    title: "생산직 · 물류현장",
    target: "제조 라인, 포장, 검수, 입출고 및 물류 보조",
    note: "천안·아산 및 인근 산업단지 근무 가능자",
  },
  {
    no: "03",
    title: "환경관리 · 시설미화",
    target: "공공기관, 기업 사옥, 사업장 환경 유지 관리",
    note: "성실하고 꼼꼼한 장기 근무 희망자 우대",
  },
  {
    no: "04",
    title: "일반노무 · 사무지원",
    target: "일반 현장 지원, 행정·사무 보조 등 맞춤 직무",
    note: "희망 근무 형태와 경력에 따라 1:1 상담 안내",
  },
];

export const NOTICES = [
  {
    no: "01",
    tag: "안내",
    title: "대한인력 주식회사 공식 웹사이트 오픈 안내",
    date: "2026.12.23",
    summary:
      "건설·공공기관·기업 발주처 상담과 구직자 일자리 문의를 더 편하게 이용하실 수 있도록 공식 홈페이지를 개설했습니다.",
    body: [
      "대한인력 주식회사 홈페이지를 방문해 주셔서 감사합니다.",
      "인력 아웃소싱, 환경관리, 고용 연계, 현장 케어 등 주요 사업 안내와 함께 온라인 상담 신청, 오시는 길(성환역 1번 출구 도보 5분) 정보를 한눈에 확인하실 수 있습니다.",
      "인력 요청 및 구직 상담은 전화(010-7102-4129) 또는 상담 신청 페이지에서 접수해 주시면 담당자가 신속히 안내드리겠습니다.",
    ],
  },
  {
    no: "02",
    tag: "상담",
    title: "천안·충남 건설·기업·공공기관 인력 및 환경관리 상담 접수 안내",
    date: "2026.12.23",
    summary:
      "현장 일정과 필요 인원, 작업 조건을 남겨주시면 확인 후 맞춤 운영 방안을 안내드립니다.",
    body: [
      "대한인력은 건설현장, 공공기관, 기업 사업장의 조건에 맞는 인력 아웃소싱과 환경관리를 운영합니다.",
      "현장 위치, 필요 직무, 예상 시작일을 전화 또는 온라인 상담 신청으로 전달해 주시면 조건을 검토해 안내드리겠습니다.",
    ],
  },
  {
    no: "03",
    tag: "채용",
    title: "생산직·건설현장·환경관리·일반노무 구직 상담 상시 접수",
    date: "2026.12.23",
    summary:
      "희망 직종과 근무 가능 지역을 알려주시면 적합한 현장 일자리를 안내해 드립니다.",
    body: [
      "생산직, 건설현장(신호수·보조), 환경관리, 일반노무, 사무지원 분야 구직 상담을 상시 받고 있습니다.",
      "채용 안내 페이지 또는 대표번호(010-7102-4129)로 편하게 문의해 주세요.",
    ],
  },
];

export function buildDeahaninJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${DEAHANIN.siteUrl}#organization`,
    name: DEAHANIN.name,
    alternateName: [DEAHANIN.shortName, "천안 대한인력", "성환 대한인력"],
    url: DEAHANIN.siteUrl,
    telephone: "+82-10-7102-4129",
    faxNumber: "+82-504-265-8549",
    description:
      "건설·공공기관·기업의 환경관리, 인력 아웃소싱, 고용 연계, 현장 케어를 인증을 바탕으로 운영하는 충남 천안 인력공급 전문 기업 대한인력 주식회사입니다.",
    image: `${DEAHANIN.siteUrl.replace("/deahanin", "")}/deahanin/field-signalman.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "서북구 성환읍 성환1로 267-1, 1층",
      addressLocality: "천안시",
      addressRegion: "충청남도",
      postalCode: DEAHANIN.postalCode,
      addressCountry: "KR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: DEAHANIN.coordinates.lat,
      longitude: DEAHANIN.coordinates.lng,
    },
    areaServed: ["충청남도 천안시", "충청남도 아산시", "충청남도", "경기도 남부"],
    sameAs: [DEAHANIN.naverPlaceUrl],
    knowsAbout: ["인력공급", "고용알선", "환경관리", "인력 아웃소싱", "건설현장 인력", "현장 케어"],
  };
}
