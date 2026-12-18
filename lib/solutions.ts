import { webServices, type SubService } from "./web-services";

// 애드블스 웹솔루션 3종. 홈·솔루션 페이지·상단 메뉴가 같은 데이터를 쓴다.
// 성과 수치(전환율·매출 증가 등)는 확인된 사례가 생기기 전까지 쓰지 않는다.

export type Solution = {
  slug: "ads" | "homepage" | "automation";
  label: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
  forWhom: string[];
  includes: { title: string; body: string }[];
  process: string[];
  faq: [string, string][];
  // 마스코트 애디가 '제공하는 일' 앞에서 하는 말 (한 페이지에 애디는 한 번만)
  mascot?: { includes: string };
  // 하위 서비스 (웹사이트 제작: 검색형 홈페이지·랜딩·상세페이지·그룹웨어 등)
  subs?: SubService[];
};

const allSolutions: Solution[] = [
  {
    slug: "ads",
    mascot: { includes: "클릭 수보다 중요한 건 문의예요. 어떤 광고가 문의·구매로 이어졌는지까지 추적해서 보여 드려요." },
    label: "온라인·SNS광고대행",
    title: "온라인·SNS광고대행 — 은퇴 후 사업, 광고비가 문의로 바뀌는지 보이게",
    summary: "5060 창업을 준비하는 분이 첫 고객을 만날 수 있도록, 네이버·구글 검색광고, 인스타그램·페이스북 SNS광고, 당근 광고를 업종과 예산에 맞게 세팅하고, 클릭이 아니라 문의·구매로 이어지는지까지 추적해 운영합니다.",
    image: "/hero-images/hero1.jpg",
    imageAlt: "광고 성과 대시보드를 함께 보며 회의하는 광고대행 팀",
    ctaHref: "/contact?service=ads",
    ctaLabel: "광고 진단 요청하기",
    forWhom: [
      "퇴직 후 창업해 광고를 시작했는데 어떤 키워드·소재에서 문의가 오는지 모르는 사장님",
      "네이버 검색광고와 SNS 광고를 따로 맡겨 관리가 흩어진 회사",
      "작은 예산으로 지역 고객부터 확실히 잡고 싶은 매장·병원·학원",
    ],
    includes: [
      { title: "채널 설계", body: "네이버 검색·플레이스, 구글 검색·디스플레이, 메타(인스타그램·페이스북), 당근 비즈니스 중 업종에 맞는 조합을 고릅니다." },
      { title: "키워드·타깃 세팅", body: "실제 구매 의도가 있는 검색어와 지역·연령·관심사 타깃을 나눠 예산이 새는 곳을 줄입니다." },
      { title: "소재·랜딩 연결", body: "광고 문구와 이미지를 만들고, 광고를 누른 사람이 도착하는 페이지까지 같은 메시지로 맞춥니다." },
      { title: "전환 추적과 리포트", body: "GA4·픽셀·전화·문의 폼 전환을 연결해 어떤 광고가 문의를 만들었는지 정기 리포트로 공유합니다." },
    ],
    process: ["현재 광고 계정·예산 진단", "채널·키워드·타깃 설계", "소재 제작과 랜딩 점검", "집행·전환 추적 세팅", "주간 최적화와 월간 리포트"],
    faq: [
      ["최소 광고비가 있나요?", "채널마다 시작 가능한 금액이 다릅니다. 진단 후 업종과 목표에 맞는 시작 예산을 함께 정합니다."],
      ["광고 계정은 누구 소유인가요?", "광고 계정과 결제 수단은 고객 명의로 만들고, 애드블스는 운영 권한만 받아 관리합니다."],
    ],
  },
  {
    slug: "homepage",
    mascot: { includes: "핵심은 두 가지예요. 검색 성과를 홈페이지에 띄워 고칠 곳을 짚어 드리고, 그룹웨어는 홈페이지에 붙박이로 만들어 쓰시던 ERP·회계 프로그램과 이어요." },
    label: "웹사이트 제작",
    title: "웹사이트 제작 — 은퇴 후 사업 홈페이지부터 랜딩·상세페이지, 붙박이형 그룹웨어까지",
    summary: "5060 창업을 준비하는 분이 검색으로 첫 고객을 만날 수 있도록, 검색으로 고객이 찾아오는 홈페이지를 중심으로 랜딩페이지·상세페이지, 회사에 맞춘 ERP·그룹웨어, 리뉴얼과 검색등록까지 한 팀이 맡습니다. 웹사이트는 개발비 0원에 월 19,000원부터(1년 선결제), 그룹웨어는 초기 900,000원부터에 월 50,000원입니다(부가세 별도, 런칭 프로모션 할인가).",
    subs: webServices,
    image: "/hero-images/hero2.jpg",
    imageAlt: "듀얼 모니터로 반응형 홈페이지와 그룹웨어 화면을 작업하는 웹디자이너",
    ctaHref: "/contact?service=consult",
    ctaLabel: "무료 상담 요청하기",
    forWhom: [
      "은퇴 후 사업 홈페이지는 만들었는데 검색에 얼마나 나오는지, 무엇을 고쳐야 하는지 모르는 분",
      "광고 없이 검색으로 들어오는 고객(유입)을 꾸준히 늘리고 싶은 업체",
      "시중 그룹웨어가 우리 업무와 맞지 않아 결국 엑셀·메신저로 돌아간 회사",
      "ERP·기간계·회계 프로그램에 같은 내용을 두 번, 세 번 입력하고 있는 사무실",
    ],
    includes: [
      { title: "검색 결과를 사이트에 탑재", body: "구글·네이버에서 우리 사이트가 어떤 검색어로 몇 번 보이고 몇 번 눌렸는지를 홈페이지 관리 화면에 바로 띄웁니다. 따로 분석 도구를 열지 않아도 지금 상태를 볼 수 있습니다." },
      { title: "개선 포인트와 방향 제시", body: "노출은 많은데 클릭이 적은 페이지, 순위가 조금만 오르면 되는 검색어, 비어 있는 주제를 짚어 다음에 고칠 것과 새로 만들 페이지를 정해 드립니다." },
      { title: "유입을 늘리는 검색 구조", body: "업종·지역 검색어로 페이지를 나누고 제목·설명·구조화 데이터·사이트맵을 처음부터 갖춰, 광고비 없이도 검색으로 고객이 들어오게 만듭니다." },
      { title: "홈페이지에 붙박이로 만드는 그룹웨어", body: "기성품을 빌려 쓰는 방식이 아니라 우리 회사 홈페이지 안에 그룹웨어를 맞춤 개발합니다. 홈페이지 공지·자료가 그룹웨어 게시판과 이어지고, 메일·사내레터·결재·자료실을 우리 업무 순서대로 구성해 운영을 최적화합니다." },
      { title: "ERP·기간계·회계 프로그램 연동", body: "이미 쓰고 있는 ERP, 주문·재고·배차 같은 기간계 프로그램, 회계 프로그램과 데이터를 주고받게 연결해 같은 내용을 여러 번 입력하는 일을 줄입니다. 연동 범위는 쓰고 계신 프로그램을 확인한 뒤 정합니다." },
      { title: "개발비 0원, 월 19,000원부터", body: "웹사이트 기본형은 월 19,000원, 프리미엄은 월 49,000원(1년 선결제)이고, 맞춤형 ERP·그룹웨어는 초기 900,000원부터 + 유지보수 월 50,000원입니다. 시중 평균 대비 런칭 프로모션 할인가이며 부가세 별도, 회사 이메일 외부 유료 계정은 실비 별도입니다." },
    ],
    process: ["업종·검색어와 현재 업무 흐름 분석", "홈페이지 구조·그룹웨어 기능 범위 확정", "제작과 기존 프로그램 연동", "검색엔진 등록·검색 성과 화면 연결", "검색 데이터로 매달 개선 포인트 점검"],
    faq: [
      ["검색 결과를 사이트에 탑재한다는 게 무슨 뜻인가요?", "구글 서치콘솔·네이버 서치어드바이저 같은 검색엔진 자료를 홈페이지 관리 화면에서 바로 보이게 연결한다는 뜻입니다. 어떤 검색어로 노출·클릭되는지와 함께 고칠 점을 정리해 드립니다."],
      ["기존 ERP·회계 프로그램을 바꿔야 하나요?", "아닙니다. 지금 쓰는 프로그램은 그대로 두고 그룹웨어와 연결하는 방식입니다. 프로그램마다 연결 방법이 달라 상담 때 쓰고 계신 프로그램을 먼저 확인합니다."],
      ["시중 그룹웨어와 무엇이 다른가요?", "정해진 기능을 빌려 쓰는 대신, 회사 홈페이지에 붙박이로 우리 업무에 맞춰 개발합니다. 홈페이지와 그룹웨어, 기존 프로그램이 따로 놀지 않고 한 흐름으로 이어집니다. 애드블스가 제작을 지원한 재경로지스 홈페이지·그룹웨어가 이 방식입니다."],
      ["비용은 어떻게 내나요?", "웹사이트(기본형 월 19,000원, 프리미엄 월 49,000원)는 개발비 없이 1년치를 먼저 결제하고 제작을 시작합니다. 맞춤형 ERP·그룹웨어(초기 900,000원부터 + 월 50,000원)는 착수금 50%를 받고 시작합니다. 모두 부가세 별도이고, 자세한 요금표는 web.adbles.com 에서 볼 수 있습니다."],
    ],
  },
  {
    slug: "automation",
    mascot: { includes: "매일 손으로 반복하는 일부터 찾아요. 사람이 꼭 해야 하는 일만 남기고 나머지는 자동으로 돌아가게 바꿔요." },
    label: "자동화 컨설팅",
    title: "업무 자동화 컨설팅 — 은퇴 후 사업의 반복 업무를 사람 대신 돌아가게",
    summary: "소상공인과 은퇴 후 사업자를 위해 문의 접수·견적·예약·보고서처럼 매일 반복하는 업무를 찾아 자동화 프로그램과 AI 상담 챗봇으로 바꾸는 방법을 설계하고 구축합니다.",
    image: "/hero-images/hero3.jpg",
    imageAlt: "노트북으로 업무 자동화 흐름을 설명하는 컨설턴트와 사장님",
    ctaHref: "https://auto.adbles.com/",
    ctaLabel: "자동화 상담 알아보기",
    forWhom: [
      "디지털 도구가 낯설어 엑셀 정리·문자 발송·보고서 작성에 하루 몇 시간씩 쓰는 분",
      "밤에 들어오는 문의를 놓쳐 고객을 잃는 매장",
      "여러 프로그램에 같은 내용을 반복 입력하는 사무실",
    ],
    includes: [
      { title: "업무 진단", body: "하루 업무를 시간 단위로 나눠 자동화하면 효과가 큰 일과 사람이 꼭 해야 하는 일을 구분합니다." },
      { title: "자동화 프로그램 제작", body: "구글 시트·메일·문자·결제 등 이미 쓰는 도구를 연결해 반복 입력과 정리를 줄입니다." },
      { title: "24시간 AI 상담 챗봇", body: "자주 받는 질문과 예약·견적 문의를 챗봇이 먼저 응대하고, 필요한 건만 담당자에게 넘깁니다." },
      { title: "운영 교육", body: "직원이 직접 고치고 늘려 갈 수 있도록 사용법과 점검 방법을 함께 정리합니다." },
      { title: "진단 99,000원부터 시작", body: "1단계 업무 진단은 99,000원(본 구축 시 전액 차감), 2단계 시범(PoC)은 490,000원부터, 본 구축은 990,000원부터입니다. 시중 평균 대비 런칭 프로모션 할인가이며 부가세 별도, 외부 AI API 토큰·서버 실비는 따로 듭니다." },
    ],
    process: ["반복 업무 목록 만들기", "자동화 우선순위 정하기", "시범 자동화 1건 구축", "확대 적용", "운영 점검"],
    faq: [
      ["개발을 몰라도 되나요?", "괜찮습니다. 지금 쓰는 엑셀·구글 시트·메신저를 기준으로 설명하고 설계합니다."],
      ["작은 업무 하나만 맡겨도 되나요?", "네. 효과가 바로 보이는 업무 하나부터 시범으로 자동화한 뒤 넓혀 가는 방식을 권합니다."],
      ["비용은 얼마인가요?", "업무 진단 99,000원으로 시작하고, 본 구축으로 이어지면 진단비는 전액 빼 드립니다. 시범(PoC)은 490,000원부터, 본 구축은 990,000원부터이며 착수금 50%를 받고 진행합니다. 부가세 별도이고 외부 AI API 토큰·서버 비용은 실비로 따로 듭니다."],
    ],
  },
];

// 온라인·SNS광고대행은 서비스 목록·메뉴에서 제거했다(2026-12-18). 상세 주소는 유지한다.
export const solutions: Solution[] = allSolutions.filter((s) => s.slug !== "ads");

export function getSolution(slug: string) {
  return allSolutions.find((s) => s.slug === slug);
}

export const mainMenu = [
  { href: "/ai-build", label: "AI로 만들기" },
  { href: "/solutions", label: "포트폴리오" },
  { href: "/blog", label: "퇴직·창업 정보" },
] as const;

// 상단 메뉴: 재경 홈페이지처럼 상위 카테고리만 나란히 두고, 마우스를 올리면 하위 메뉴가 열린다.
// sub: true 인 항목은 바로 위 항목의 하위로 들여 써서 보인다. desc 는 모바일 메뉴의 한 줄 설명.
export type SiteMenuChild = { href: string; label: string; external?: boolean; sub?: boolean };
export type SiteMenuItem = { href: string; label: string; desc: string; external?: boolean; children?: SiteMenuChild[] };
export const siteMenu: SiteMenuItem[] = [
  // 고민 순서대로: 누구인지 → 직접 만드는 법 → 실제 사례 → 퇴직 정보 → 도구 → 질문·상담
  { href: "/about", label: "소개", desc: "어떤 고민을 어떻게 푸는지", children: [
    { href: "/about", label: "애드블스 소개" },
    { href: "/author", label: "운영자 및 편집실" },
    { href: "/editorial-policy", label: "콘텐츠 원칙" },
  ] },
  { href: "/ai-build", label: "AI로 만들기", desc: "따라만 하면 누구나 만드는 AI 웹사이트 제작법", children: [
    { href: "/ai-build", label: "따라 하기 전체 보기" },
    { href: "/ai-build/tools", label: "AI 툴 고르기" },
    { href: "/ai-build/aside-browser", label: "어사이드 브라우저 쓰기" },
    { href: "/ai-build/prompts", label: "프롬프트 주는 법" },
    { href: "/ai-build/deploy", label: "배포하고 공개하기" },
    { href: "/ai-build/pricing", label: "요금제 고르기" },
    { href: "/ai-build/help", label: "막힐 때 상담 요청" },
  ] },
  { href: "/solutions", label: "포트폴리오", desc: "직접 만들어 운영 중인 사이트와 제작 사례", children: [
    { href: "/solutions", label: "운영 중인 사이트 보기" },
    { href: "/solutions/homepage", label: "웹사이트 제작" },
    ...webServices.map((w) => ({ href: `/solutions/homepage/${w.slug}`, label: w.label, sub: true })),
    { href: "/solutions/automation", label: "업무 자동화 컨설팅" },
    { href: "/site", label: "사이트 모음 전체" },
    { href: "https://web.adbles.com/", label: "홈페이지 제작 신청 ↗", external: true },
  ] },
  { href: "/blog", label: "퇴직·창업 정보", desc: "퇴직 후 고민을 주제별로 정리한 글", children: [
    { href: "/blog", label: "정보 글 전체" },
    { href: "/blog/career", label: "재취업·5060 창업" },
    { href: "/blog/retirement-money", label: "퇴직금·노후 생활비" },
    { href: "/blog/unemployment", label: "실업급여" },
    { href: "/blog/pension", label: "국민연금·퇴직연금" },
    { href: "/blog/health-insurance", label: "건강보험료·건강검진" },
    { href: "/blog/support-tax", label: "정부지원금·세금" },
    { href: "/blog/ai", label: "AI 활용" },
    { href: "/blog/web-solution", label: "웹솔루션 인사이트" },
  ] },
  { href: "/tools", label: "계산기·도구", desc: "퇴직금·생활비 계산기와 공식 확인처", children: [
    { href: "/tools", label: "계산기·도구 전체" },
    { href: "/tools/severance-pay", label: "퇴직금 계산기" },
    { href: "/tools/retirement-runway", label: "퇴직생활비 계산기" },
    { href: "/official-info", label: "실업급여·국민연금 확인" },
    { href: "/challenge", label: "5060 창업 30일" },
    { href: "/health", label: "건강검진·질병예방" },
    { href: "/blog/free-tools", label: "무료 도구 활용법" },
  ] },
  { href: "/#faq", label: "FAQ", desc: "자주 묻는 질문, 막히면 상담 요청", children: [
    { href: "/#faq", label: "자주 묻는 질문" },
    { href: "/contact?service=consult", label: "무료 상담 요청" },
    { href: "/contact", label: "문의·오류 제보" },
    { href: "/search", label: "전체 글 검색" },
  ] },
];
export const GROUPWARE_URL = "https://gw.adbles.com/groupware/login";
export const WEBMAIL_URL = "https://mail.adbles.com/"; // 상단에서는 빼고(그룹웨어 안에 메일 있음) 상수만 남김
// 파트너 프로그램(가입·링크 발급·수익·출금). 그룹웨어 Worker(adbles-groupware)가 서비스한다.
export const PARTNER_URL = "https://partner.adbles.com/";
