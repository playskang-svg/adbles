export const COMPANY = {
  name: "대한인력 주식회사",
  shortName: "대한인력",
  tagline: "현장에 꼭 맞는 사람, 끝까지 책임지는 관리.",
  lead: "대한인력은 건설·공공기관·기업의 환경관리와 인력 아웃소싱을 인증을 바탕으로 운영하는 전문 기업입니다.",
  subCopy: "현장 중심의 인력 운영과 세심한 현장 케어로, 발주처와 근로자 모두에게 든든한 파트너가 되겠습니다.",
  phone: "010-7102-4129",
  phoneHref: "tel:010-7102-4129",
  fax: "0504-265-8549",
  zip: "31008",
  address: "충청남도 천안시 서북구 성환읍 성환1로 267-1, 1층",
  addressShort: "충남 천안시 서북구 성환읍 성환1로 267-1, 1층",
  stationNote: "1호선 성환역 1번 출구에서 351m, 도보 약 5분",
  naverPlaceUrl: "https://map.naver.com/p/entry/place/2006987955",
  naverDirectionsUrl: "https://map.naver.com/p/directions/-/14149250.9,4426190.4,%EB%8C%80%ED%95%9C%EC%9D%B8%EB%A0%A5,,/-/transit?c=15.00,0,0,0,dh",
  siteUrl: "https://adbles.com/deahanin",
  industry: "인력공급 · 고용알선 · 환경관리 · 인력 아웃소싱",
} as const;

export const NAV_ITEMS = [
  { href: "/deahanin/company", label: "회사소개" },
  { href: "/deahanin/business", label: "사업분야" },
  { href: "/deahanin/cases", label: "현장사례" },
  { href: "/deahanin/safety", label: "안전관리" },
  { href: "/deahanin/recruit", label: "채용안내" },
  { href: "/deahanin/location", label: "오시는 길" },
] as const;

export const CORE_VALUES = [
  {
    no: "01",
    title: "신뢰",
    subtitle: "인증을 바탕으로 한 투명한 운영",
    desc: "발주처와 근로자 모두에게 투명한 기준을 제시합니다. 계약 조건, 투입 인력 자격, 현장 규칙을 명확하게 공유하고 지킵니다.",
  },
  {
    no: "02",
    title: "책임",
    subtitle: "배치 이후까지 이어지는 현장 관리",
    desc: "사람을 보내는 데서 끝나지 않습니다. 출근 확인, 작업 적응, 현장 이슈 조율까지 배치 이후의 전 과정을 끝까지 책임집니다.",
  },
  {
    no: "03",
    title: "상생",
    subtitle: "발주처와 근로자가 함께 오래 가는 구조",
    desc: "현장에는 안정된 인력을, 근로자에게는 안전하고 지속 가능한 일자리를 연결해 서로 신뢰할 수 있는 고용 생태계를 만듭니다.",
  },
] as const;

export const BUSINESS_AREAS = [
  {
    id: "outsourcing",
    no: "01",
    label: "인력 아웃소싱",
    title: "인력 아웃소싱",
    shortDesc: "생산직·건설현장·일반노무·사무직, 현장 조건에 맞는 인력 운영",
    detail:
      "제조 공장 생산라인, 건설 현장 신호수·보조, 물류·일반노무, 기업 사무지원까지 사업장별 업무 강도와 근무 형태를 사전에 파악해 적합한 인력을 배치하고 운영합니다.",
    targets: ["건설현장 신호수·현장 보조", "제조·물류 생산직", "일반노무·단기/장기 인력", "기업·기관 사무지원"],
  },
  {
    id: "environment",
    no: "02",
    label: "환경관리",
    title: "환경관리",
    shortDesc: "사업장·공공시설의 깨끗하고 안전한 환경 유지 관리",
    detail:
      "공공기관 청사, 기업 사옥, 산업단지 사업장의 일상 환경미화와 구역별 위생·안전 관리 기준을 수립해 쾌적한 근무 환경을 유지합니다.",
    targets: ["공공기관·관공서 시설 환경관리", "기업 사옥·업무시설 미화 운영", "산업단지·현장 구역 정비", "정기 점검 및 위생 품질 관리"],
  },
  {
    id: "employment",
    no: "03",
    label: "고용 연계",
    title: "고용 연계",
    shortDesc: "구인 기업과 구직자를 잇는 안정적인 고용 연결",
    detail:
      "구인 기업의 직무 요건과 구직자의 경력·희망 근무 조건을 세심하게 매칭해 조기 이탈을 줄이고 안정적인 장기 근속을 돕습니다.",
    targets: ["지역 기업 맞춤형 인재 알선", "생산·건설·노무·사무 구직 상담", "근무 조건·급여·출퇴근 사전 안내", "배치 후 정착 지원"],
  },
  {
    id: "field-care",
    no: "04",
    label: "현장 케어",
    title: "현장 케어",
    shortDesc: "배치 후 점검과 소통으로 이어지는 세심한 현장 관리",
    detail:
      "현장 담당자와 근로자 사이의 소통 창구를 상시 유지합니다. 출결·안전·업무 애로사항을 선제적으로 점검해 현장이 흔들리지 않게 관리합니다.",
    targets: ["투입 초기 적응 점검", "출결·근태 상시 관리", "현장 담당자 정기 소통", "결원·긴급 인력 신속 대응"],
  },
] as const;

export const PROCESS_STEPS = [
  {
    no: "01",
    title: "상담 접수",
    desc: "전화(010-7102-4129) 또는 온라인 폼으로 현장 위치, 필요 직종, 투입 시기를 확인합니다.",
  },
  {
    no: "02",
    title: "현장 파악",
    desc: "작업 환경, 안전 수칙, 근무 시간, 필요 인원 조건을 구체적으로 점검해 기준을 맞춥니다.",
  },
  {
    no: "03",
    title: "인력 배치",
    desc: "사전 안전교육과 근무 안내를 마친 적합한 인력을 일정에 맞춰 현장에 투입합니다.",
  },
  {
    no: "04",
    title: "현장 케어",
    desc: "배치 후 출결·적응·안전 상태를 정기적으로 확인하며 발주처와 긴밀히 소통합니다.",
  },
] as const;

export const FIELD_SCENES = [
  {
    no: "01",
    tag: "건설현장 · 안전유도",
    title: "건설현장 신호수 및 현장 보조 운영",
    meta: "충남·천안권 현장 대응",
    summary: "차량 진출입 통제, 보행자 안전 유도, 현장 정리 등 기초 안전 수칙을 준수하는 인력을 배치합니다.",
    slotNote: "대표 현장 사진(신호수) 적용 슬롯",
  },
  {
    no: "02",
    tag: "공공기관 · 시설관리",
    title: "공공시설 및 사업장 환경관리",
    meta: "구역별 점검 체크리스트 운영",
    summary: "이용객과 근무자의 동선을 고려한 시간대별 환경관리로 깨끗하고 안전한 시설을 유지합니다.",
    slotNote: "환경관리 현장 사진 추가 슬롯",
  },
  {
    no: "03",
    tag: "제조 · 물류 사업장",
    title: "생산직·물류 인력 아웃소싱",
    meta: "주간·교대 근무 조건 맞춤 배치",
    summary: "공정 특성과 성수기 물동량 변화에 맞춰 안정적인 인력 수급과 근태 관리를 지원합니다.",
    slotNote: "생산·물류 현장 사진 추가 슬롯",
  },
] as const;

export const SAFETY_STANDARDS = [
  {
    no: "01",
    title: "투입 전 안전교육",
    desc: "현장 투입 전 기본 안전 수칙, 위험 구역 인지, 비상 연락 체계를 빠짐없이 안내합니다.",
  },
  {
    no: "02",
    title: "개인 보호구 착용 확인",
    desc: "안전모·안전화·형광조끼·신호봉 등 현장별 필수 보호구 구비와 착용 상태를 점검합니다.",
  },
  {
    no: "03",
    title: "현장 위험요인 사전 공유",
    desc: "발주처 안전관리자와 작업 구간·중장비 동선·기상 변화 등 위험요인을 사전에 공유합니다.",
  },
  {
    no: "04",
    title: "배치 후 정기 소통·점검",
    desc: "근로자 건강 상태와 현장 애로사항을 수시로 확인해 무리한 작업이나 사고 요인을 예방합니다.",
  },
] as const;

export const RECRUIT_ROLES = [
  {
    title: "건설현장 · 신호수 · 현장보조",
    desc: "현장 출입 통제, 안전 유도, 자재 정리 등 기초 안전교육 이수 후 투입",
  },
  {
    title: "생산직 · 제조 · 물류",
    desc: "천안·아산 및 인근 산업단지 제조라인, 포장·검수, 물류 상하차·입출고",
  },
  {
    title: "환경관리 · 시설미화",
    desc: "공공기관, 기업 사옥, 사업장 구역별 정기 환경유지 관리",
  },
  {
    title: "일반노무 · 사무지원",
    desc: "단기·장기 현장 지원 및 사업장 행정·문서 보조 업무",
  },
] as const;

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    description: COMPANY.lead,
    url: COMPANY.siteUrl,
    telephone: "+82-10-7102-4129",
    faxNumber: "+82-504-265-8549",
    address: {
      "@type": "PostalAddress",
      streetAddress: "성환읍 성환1로 267-1, 1층",
      addressLocality: "천안시 서북구",
      addressRegion: "충청남도",
      postalCode: COMPANY.zip,
      addressCountry: "KR",
    },
    areaServed: ["천안시", "아산시", "충청남도", "평택시"],
    sameAs: [COMPANY.naverPlaceUrl],
    knowsAbout: ["인력공급", "고용알선", "환경관리", "인력 아웃소싱", "건설현장 인력", "현장 케어"],
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
