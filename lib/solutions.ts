import { webServices, type SubService } from "./web-services";

// 애드블스 웹솔루션 3종. 홈·솔루션 페이지·상단 메뉴가 같은 데이터를 쓴다.
// 성과 수치(전환율·매출 증가 등)는 확인된 사례가 생기기 전까지 쓰지 않는다.

export type Solution = {
  slug: "ads" | "homepage" | "automation" | "notion-erp";
  label: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
  // 확정 가격 안내 (2026-12-21, 부가세 별도, 연간 결제 15% 할인)
  price: string[];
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
    label: "광고 운영 안내",
    title: "광고 운영 안내 — 광고비가 문의로 바뀌는지 보이게",
    summary: "퇴직 후 창업을 준비하는 분이 첫 고객을 만날 수 있도록, 네이버·구글 검색광고, 인스타그램·페이스북 SNS광고, 당근 광고를 업종과 예산에 맞게 세팅하고, 클릭이 아니라 문의·구매로 이어지는지까지 추적해 운영합니다.",
    image: "/hero-images/hero1.jpg",
    imageAlt: "광고 성과 대시보드를 함께 보며 회의하는 모습",
    ctaHref: "https://web.adbles.com/#contact",
    ctaLabel: "광고 진단 요청하기",
    price: ["광고 운영 월 300,000원부터 (광고비 별도, 연간 결제 시 연 3,060,000원부터)", "SNS 운영 월 490,000원부터 (연간 결제 시 연 4,998,000원부터)"],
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
    mascot: { includes: "핵심은 두 가지예요. 검색 성과를 홈페이지에 띄워 고칠 곳을 짚어 드리고, 그룹웨어는 홈페이지 안에 맞춤으로 만들어 쓰시던 ERP·회계 프로그램과 이어요." },
    label: "웹사이트 제작",
    title: "웹사이트 제작 — 은퇴 후 사업 홈페이지부터 랜딩·상세페이지, 맞춤형 그룹웨어까지",
    summary: "퇴직 후 창업을 준비하는 분이 검색으로 첫 고객을 만날 수 있도록, 검색으로 고객이 찾아오는 홈페이지를 중심으로 랜딩페이지·상세페이지, 회사에 맞춘 ERP·그룹웨어, 리뉴얼과 검색등록까지 한 팀이 맡습니다. 만드는 방법은 레시피로 공개하고, 실제 사례는 포트폴리오에서 보실 수 있습니다.",
    subs: webServices,
    image: "/hero-images/hero2.jpg",
    imageAlt: "듀얼 모니터로 반응형 홈페이지와 그룹웨어 화면을 작업하는 웹디자이너",
    ctaHref: "https://web.adbles.com/#contact",
    ctaLabel: "무료 상담 요청하기",
    price: ["웹사이트 기본형 월 29,900원 (연간 결제 시 연 304,980원, 15% 할인), 개발비 0원", "웹사이트 프리미엄 월 79,000원 (연간 결제 시 연 805,800원, 15% 할인)", "맞춤형 ERP·그룹웨어 초기 2,900,000원부터, 유지보수 월 100,000원 (연간 결제 시 연 1,020,000원)"],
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
      { title: "홈페이지 안에 맞춤으로 만드는 그룹웨어", body: "기성품을 빌려 쓰는 방식이 아니라 우리 회사 홈페이지 안에 그룹웨어를 맞춤 개발합니다. 홈페이지 공지·자료가 그룹웨어 게시판과 이어지고, 메일·사내레터·결재·자료실을 우리 업무 순서대로 구성해 운영을 최적화합니다." },
      { title: "ERP·기간계·회계 프로그램 연동", body: "이미 쓰고 있는 ERP, 주문·재고·배차 같은 기간계 프로그램, 회계 프로그램과 데이터를 주고받게 연결해 같은 내용을 여러 번 입력하는 일을 줄입니다. 연동 범위는 쓰고 계신 프로그램을 확인한 뒤 정합니다." },
      { title: "셀프 제작 레시피 공개", body: "웹사이트·랜딩페이지·상세페이지·그룹웨어를 직접 만드는 툴과 대략적인 방법을 레시피 모음으로 공개합니다. 따라 하다가 막히면 상담을 요청하세요." },
    ],
    process: ["업종·검색어와 현재 업무 흐름 분석", "홈페이지 구조·그룹웨어 기능 범위 확정", "제작과 기존 프로그램 연동", "검색엔진 등록·검색 성과 화면 연결", "검색 데이터로 매달 개선 포인트 점검"],
    faq: [
      ["검색 결과를 사이트에 탑재한다는 게 무슨 뜻인가요?", "구글 서치콘솔·네이버 서치어드바이저 같은 검색엔진 자료를 홈페이지 관리 화면에서 바로 보이게 연결한다는 뜻입니다. 어떤 검색어로 노출·클릭되는지와 함께 고칠 점을 정리해 드립니다."],
      ["기존 ERP·회계 프로그램을 바꿔야 하나요?", "아닙니다. 지금 쓰는 프로그램은 그대로 두고 그룹웨어와 연결하는 방식입니다. 프로그램마다 연결 방법이 달라 상담 때 쓰고 계신 프로그램을 먼저 확인합니다."],
      ["시중 그룹웨어와 무엇이 다른가요?", "정해진 기능을 빌려 쓰는 대신, 회사 홈페이지 안에 우리 업무에 맞춰 개발합니다. 홈페이지와 그룹웨어, 기존 프로그램이 따로 놀지 않고 한 흐름으로 이어집니다. 애드블스가 제작을 지원한 재경로지스 홈페이지·그룹웨어가 이 방식입니다."],
      ["랜딩페이지나 상세페이지 한 장만 만들어도 되나요?", "네. 랜딩페이지·상세페이지 레시피를 따로 두었습니다. 상담 신청이나 상품 판매처럼 한 가지 행동으로 모으는 페이지 한 장부터 시작하셔도 됩니다."],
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
    price: ["AI 업무자동화 진단 199,000원 (본 구축 시 차감)", "AI 시범 490,000원부터, AI 본 구축 2,900,000원부터"],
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
    ],
    process: ["반복 업무 목록 만들기", "자동화 우선순위 정하기", "시범 자동화 1건 구축", "확대 적용", "운영 점검"],
    faq: [
      ["어떤 일을 자동화할 수 있나요?", "문의 접수·견적·예약·보고서처럼 매일 같은 순서로 반복하는 일이 잘 맞습니다. 밤에 들어오는 문의는 AI 상담 챗봇이 먼저 응대하게 할 수 있고, 개발을 몰라도 지금 쓰는 엑셀·구글 시트·메신저를 기준으로 설명해 드립니다."],
      ["작은 업무 하나만 맡겨도 되나요?", "네. 효과가 바로 보이는 업무 하나부터 시범으로 자동화한 뒤 넓혀 가는 방식을 권합니다."],
      ["어디서부터 시작하나요?", "반복 업무 하나를 골라 레시피대로 작게 만들어 보는 것부터 시작하세요. 막히면 상담을 요청하시면 됩니다."],
    ],
  },
  {
    slug: "notion-erp",
    mascot: { includes: "노션은 창고, 그룹웨어는 안내 데스크예요. 직원들은 안내 데스크에서 자기 일만 보고, 창고 열쇠는 대표님만 가지면 됩니다." },
    label: "노션 템플릿 ERP 연동",
    title: "노션으로 시작해 ERP까지, 직원 추가 로그인 없이",
    summary: "노션 템플릿으로 가볍게 시작해 그룹웨어·ERP 화면으로 연동 구현합니다. 직원들은 노션 계정을 따로 만들지 않고 그룹웨어 아이디로만 로그인해, 자기 담당과 권한만큼만 보고 고칩니다. 첫 상품은 전화·카톡 문의가 머릿속에만 있는 사장님을 위한 '문의 놓치지 않는 영업관리'입니다.",
    image: "/hero-images/hero1.jpg",
    imageAlt: "업무 대시보드를 함께 보며 회의하는 모습",
    ctaHref: "https://web.adbles.com/#contact",
    ctaLabel: "노션 ERP 연동 상담하기",
    price: ["맞춤형 ERP·그룹웨어 초기 2,900,000원부터", "유지보수 월 100,000원 (연간 결제 시 연 1,020,000원, 15% 할인)"],
    forWhom: [
      "전화·카톡 문의가 담당자 머릿속과 개인 메신저에만 있어 놓치는 일이 생기는 사장님",
      "노션은 써 보고 싶은데 직원마다 계정을 만들고 권한을 나눌 일이 걱정인 회사",
      "엑셀로 업체·견적·계약을 관리하다가 누가 최신본인지 헷갈리는 사무실",
      "처음부터 큰 ERP를 들이기보다 작은 템플릿으로 시작해 필요할 때 넓히고 싶은 분",
    ],
    includes: [
      { title: "첫 상품, 문의 놓치지 않는 영업관리", body: "업체, 담당자, 진행 단계, 다음 연락 날짜, 예상 금액을 한곳에 모읍니다. 오늘 연락할 곳과 늦어진 곳이 먼저 보여 문의가 조용히 사라지지 않게 합니다." },
      { title: "노션 템플릿으로 시작", body: "업무에 맞는 노션 데이터베이스 템플릿을 먼저 만들어 실제 자료로 써 보면서 항목과 순서를 다듬습니다. 처음부터 크게 만들지 않습니다." },
      { title: "그룹웨어·ERP 화면으로 연동 구현", body: "노션에 쌓인 자료를 그룹웨어 화면에서 카드와 상세 페이지로 보고 고치게 연결합니다. 그룹웨어에서 고치면 노션에 반영되고, 노션에서 고치면 새로고침 후 그룹웨어에 보입니다." },
      { title: "추가 로그인 없이, 권한은 아이디별로", body: "직원들은 노션 계정 없이 그룹웨어 아이디로만 로그인합니다. 누가 로그인했는지에 따라 맡긴 업체만 보이거나 전체가 보이게 나누고, 조회만 되는 사람과 고칠 수 있는 사람도 구분합니다." },
      { title: "필요할 때 넓히는 구조", body: "영업관리에서 시작해 계약·정산, 업무·프로젝트, 콘텐츠 발행 일정처럼 필요한 템플릿을 하나씩 붙여 검증하고 넓힙니다." },
    ],
    process: ["지금 문의·업체 관리 방식 확인", "노션 템플릿 항목 설계", "실제 자료로 시범 운영", "그룹웨어 화면 연동과 아이디별 권한 설정", "직원 사용법 정리와 운영 점검"],
    faq: [
      ["직원마다 노션 계정을 만들어야 하나요?", "아닙니다. 노션 계정은 대표님이 관리하고, 직원들은 그룹웨어 아이디로만 로그인합니다. 그룹웨어가 노션 자료를 읽고 써 주기 때문에 직원 화면에는 자기 담당과 권한만큼만 보입니다."],
      ["노션에서 직접 보면 다 보이지 않나요?", "노션 계정으로 직접 들어가면 전체가 보입니다. 그래서 노션 계정은 대표님만 가지고, 직원들은 그룹웨어로만 들어오게 운영해야 권한이 지켜집니다."],
      ["처음부터 ERP 전체를 만들어야 하나요?", "아닙니다. 문의 놓치지 않는 영업관리처럼 돈이 새는 곳 하나부터 템플릿으로 시작하고, 써 보면서 계약·정산 같은 다음 템플릿을 붙이는 방식을 권합니다."],
      ["기존 엑셀 자료를 옮길 수 있나요?", "업체명·연락처처럼 정리된 표는 업로드 양식으로 옮길 수 있습니다. 자료 상태에 따라 정리 범위를 상담 때 먼저 확인합니다."],
    ],
  },
];

// 광고 운영 안내는 서비스 목록·메뉴에서 제거했다(2026-12-18). 상세 주소는 유지한다.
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
  { href: "/ai-build", label: "AI로 만들기", desc: "셀프 제작 레시피 모음, 따라만 하세요", children: [
    { href: "/ai-build", label: "따라 하기 전체 보기" },
    { href: "/ai-build/recipe-website", label: "웹사이트 레시피" },
    { href: "/ai-build/recipe-landing", label: "랜딩페이지 레시피" },
    { href: "/ai-build/recipe-detail", label: "상세페이지 레시피" },
    { href: "/ai-build/recipe-groupware", label: "그룹웨어 레시피" },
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
    { href: "/solutions/notion-erp", label: "노션 템플릿 ERP 연동" },
    { href: "/site", label: "사이트 모음 전체" },
    { href: "https://web.adbles.com/", label: "홈페이지 제작 신청 ↗", external: true },
  ] },
  { href: "/blog", label: "퇴직·창업 정보", desc: "퇴직 후 고민을 주제별로 정리한 글", children: [
    { href: "/blog", label: "정보 글 전체" },
    { href: "/blog/career", label: "재취업·퇴직 후 창업" },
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
    { href: "/challenge", label: "퇴직 후 창업 30일" },
    { href: "/health", label: "건강검진·질병예방" },
    { href: "/blog/free-tools", label: "무료 도구 활용법" },
  ] },
  { href: "/#faq", label: "FAQ", desc: "자주 묻는 질문, 막히면 상담 요청", children: [
    { href: "/#faq", label: "자주 묻는 질문" },
    { href: "https://web.adbles.com/#contact", label: "무료 상담 요청" },
    { href: "/contact", label: "문의·오류 제보" },
    { href: "/search", label: "전체 글 검색" },
  ] },
];
export const GROUPWARE_URL = "https://gw.adbles.com/groupware/login";
export const WEBMAIL_URL = "https://mail.adbles.com/"; // 상단에서는 빼고(그룹웨어 안에 메일 있음) 상수만 남김
// 파트너 프로그램(가입·링크 발급·수익·출금). 그룹웨어 Worker(adbles-groupware)가 서비스한다.
export const PARTNER_URL = "https://partner.adbles.com/";
