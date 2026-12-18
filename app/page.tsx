import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "../lib/repository";
import { Brand, PortalNav, SiteFooter } from "./components/SiteChrome";
import { MobileMenu } from "./components/MobileMenu";
import { MascotTip } from "./components/Mascot";
import { SitePopup, type PopupDoc } from "./components/SitePopup";
import { Reveal } from "./components/Reveal";
import { ArticleThumbnail } from "./components/ArticleMedia";
import { HeroVideo } from "./components/HeroVideo";
import { HxStats } from "./components/HxStats";
import { HxSteps } from "./components/HxSteps";
import { siteNodes } from "../lib/site-map";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";
import { solutions } from "../lib/solutions";
import { blogTopics, SOLUTION_CATEGORY, topicHref } from "../lib/blog";

// 메인 구조는 회사 홈페이지 흐름(개요 → 가치 → 서비스 → 고객 → 이용 안내 → 소식 → FAQ → 문의)을 따르고,
// 디자인은 웹솔루션 회사답게 어두운 남색 + 청록 포인트 + 코드/대시보드 느낌으로 맞춘다.
// 연혁·파트너·대표 인사말·오시는 길은 확인된 자료가 생기면 넣는다(지어서 쓰지 않는다).

export const metadata: Metadata = {
  title: { absolute: "애드블스 | 5060 창업, 퇴직 후 창업 준비를 돕습니다" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

const values = [
  { code: "SEARCH", title: "검색을 먼저 설계합니다", body: "어떤 검색어로 고객이 찾아오는지부터 정하고, 홈페이지와 글을 그 검색어에 맞춰 만듭니다." },
  { code: "TRACK", title: "문의까지 추적합니다", body: "클릭 수가 아니라 전화·문의·구매가 어디서 왔는지 측정해 예산과 화면을 고칩니다." },
  { code: "AUTOMATE", title: "만든 뒤 일이 줄어듭니다", body: "접수·견적·예약처럼 반복되는 일은 자동화와 AI 챗봇으로 넘겨 사람은 상담에 집중합니다." },
];

const audiences = [
  { tag: "5060 START", title: "어디서 시작할지 막막할 때", pain: "경험은 충분한데 온라인과 홈페이지는 처음이라 첫 단추가 안 끼워질 때", fit: ["homepage"] },
  { tag: "CLINIC · ACADEMY", title: "병원·학원·전문직", pain: "상담 문의가 전화·카톡·폼으로 흩어져 놓치는 고객이 생길 때", fit: ["homepage", "automation"] },
  { tag: "SMALL BUSINESS", title: "소상공인·중소기업", pain: "회사 소개 사이트가 검색에 안 나오고, 사내 업무는 메신저와 엑셀로 돌아갈 때", fit: ["homepage", "automation"] },
  { tag: "BRAND", title: "온라인 판매·브랜드", pain: "광고비는 늘어나는데 어떤 채널이 매출을 만드는지 모를 때", fit: ["automation"] },
] as const;

// 핵심 가치 아래 흐르는 템플릿 띠: web.adbles.com 업종별 템플릿 84종 중 24개(첫 화면 캡처, public/template-strip).
const TEMPLATE_TOTAL = 84;
const templateStrip: [slug: string, name: string, kind: string][] = [
  ["clinic-landing", "맑은숲연합의원", "병원"], ["p-dining", "결 GYEOL", "레스토랑"], ["edu-academy", "한수학 학원", "학원"], ["p-poolvilla", "해담 풀빌라", "숙박"],
  ["corp-tech", "넥스트웨이브", "기업"], ["beauty-salon", "헤어 아뜰리에 결", "미용실"], ["p-corp-tax", "세움 세무회계", "세무"], ["food-cafe", "모퉁이 베이커리", "카페"],
  ["p-vet", "꼬리별 동물병원", "동물병원"], ["store-multi", "한결 인테리어", "인테리어"], ["p-nail", "누니 네일앤래쉬", "네일"], ["clinic-oriental", "본디한의원", "한의원"],
  ["p-fashion", "MAISON ODE", "패션"], ["staff-agency", "든든인력개발", "인력"], ["p-spa", "숨 스파 & 에스테틱", "스파"], ["shop-farm", "들녘상회", "쇼핑몰"],
  ["biz-quote-landing", "한결비즈파트너스", "견적 랜딩"], ["p-interior", "결 스튜디오", "스튜디오"], ["store-phone", "바로폰", "휴대폰 매장"], ["p-hair", "살롱 드 결", "헤어"],
  ["pro-multi", "바른길 세무", "전문직"], ["p-academy", "다온 수학", "교육"], ["p-bar", "밤의 서재", "바"], ["shop-beauty", "클리어랩", "뷰티몰"],
];

// 명함 주문 띠배너: web.adbles.com/print(명함 자동주문, 별도 지시서)가 열리면 true 로 바꾼다. 그 전에는 404로 보내지 않도록 꺼 둔다.
const PRINT_BANNER_ON = false;
const PRINT_URL = "https://web.adbles.com/print";

// 셀프 제작 레시피 3종. 가격은 표시하지 않고 만드는 툴과 방법, 포트폴리오로 잇는다.
const coreServices = [
  {
    no: "01", eyebrow: "셀프 레시피", tint: "#eaf1fb", title: "웹사이트 레시피", href: "/ai-build/recipe-website", external: false,
    image: "/hero-images/hero2.jpg", imageAlt: "듀얼 모니터로 반응형 홈페이지 화면을 작업하는 웹디자이너", pos: "62% 50%",
    price: "AI 코딩 도구 + Cloudflare", priceNote: "정하기 → 만들기 → 검수 → 배포",
    body: "고객이 찾는 말부터 정하고 AI 코딩 도구로 화면을 만든 뒤, 어사이드 브라우저로 검수해 Cloudflare로 공개하는 방법입니다.",
    tags: ["검색형 홈페이지", "포트폴리오 시안 84종", "SEO·맞춤 도메인"],
    cta: "레시피 보고 따라 하기",
  },
  {
    no: "02", eyebrow: "셀프 레시피", tint: "#efebf9", title: "그룹웨어 레시피", href: "/ai-build/recipe-groupware", external: false,
    image: "/hero-images/hero1.jpg", imageAlt: "회의실 화면에 띄운 업무 대시보드를 보며 이야기하는 직원들", pos: "50% 40%",
    price: "AI 코딩 도구 + D1 데이터베이스", priceNote: "업무 순서부터 적고 작게 시작",
    body: "전자결재·게시판·사내레터·회사 이메일을 우리 회사 일하는 순서대로 묶고, 쓰던 ERP·회계 프로그램과 이어 드립니다.",
    tags: ["전자결재", "사내레터·게시판", "회사 이메일 연동"],
    cta: "레시피 보고 따라 하기",
  },
  {
    no: "03", eyebrow: "셀프 레시피", tint: "#fcefe3", title: "랜딩·상세페이지 레시피", href: "/ai-build/recipe-landing", external: false,
    image: "/hero-images/hero3.jpg", imageAlt: "노트북으로 업무 자동화 흐름을 설명하는 컨설턴트와 사장님", pos: "50% 50%",
    price: "미리캔버스 + AI 코딩 도구", priceNote: "한 가지 행동으로 모으는 구성",
    body: "광고나 검색으로 들어온 사람이 상담·구매 한 가지 행동으로 이어지게, 제목·근거·문의 버튼 순서로 만드는 방법입니다.",
    tags: ["랜딩페이지", "상세페이지", "상담 연결"],
    cta: "레시피 보고 따라 하기",
  },
];

// 두 번째 섹션 맨 앞: 실제로 쓰는 깃허브 공개 소스(2026-12-18 저장소 주소 확인). 설명은 과장 없이 하는 일만.
const githubSources = [
  { step: "만들기 · AI 코딩 도구", name: "Claude Code", repo: "anthropics/claude-code", desc: "하고 싶은 말을 적으면 화면과 기능 코드를 짜 주는 AI 코딩 도구입니다." },
  { step: "만들기 · AI 코딩 도구", name: "Codex CLI", repo: "openai/codex", desc: "OpenAI가 공개한 코딩 도구입니다. 같은 일을 다른 AI로 해 볼 때 씁니다." },
  { step: "만들기 · AI 코딩 도구", name: "Gemini CLI", repo: "google-gemini/gemini-cli", desc: "구글 제미나이로 코드를 만드는 공개 도구입니다. 구글 계정으로 시작합니다." },
  { step: "뼈대 · 사이트 틀", name: "vinext", repo: "cloudflare/vinext", desc: "이 사이트가 쓰는 틀입니다. Next.js 방식 그대로 Cloudflare에 올릴 수 있습니다." },
  { step: "올리기 · 배포", name: "Cloudflare 템플릿", repo: "cloudflare/templates", desc: "바로 띄울 수 있는 사이트·기능 예제 모음입니다. 빈 화면에서 시작하지 않아도 됩니다." },
  { step: "올리기 · 배포", name: "Wrangler", repo: "cloudflare/workers-sdk", desc: "만든 사이트를 명령 한 줄로 인터넷에 올리는 Cloudflare 도구입니다." },
];

const steps = [
  { title: "무료 진단", body: "지금 쓰는 홈페이지와 업무 흐름을 먼저 봅니다." },
  { title: "설계 제안", body: "검색어·채널·자동화 우선순위와 범위, 일정을 정리해 드립니다." },
  { title: "구축·세팅", body: "홈페이지·그룹웨어 제작과 자동화를 만듭니다." },
  { title: "측정·개선", body: "문의·전환을 추적하고 정기 리포트로 공유하며 고쳐 나갑니다." },
];

// 홈 FAQ: 아래 공통 질문 + 솔루션별 질문(lib/solutions.ts 의 faq)을 차례로 보여 주고, 같은 내용이 FAQ 구조화 데이터로도 나간다.
// 가격은 사이트에 표시하지 않는다(2026-12-18). 챗봇 안내(lib/chatbot-knowledge.ts)와 내용을 맞춘다.
const generalFaq: [string, string][] = [
  ["애드블스는 어떤 곳인가요?", "퇴직을 앞두고 5060 창업을 고민하는 분이 온라인에서 첫 고객을 만나도록 돕는 곳입니다. 창업 준비 정보부터 검색형 홈페이지·그룹웨어, 업무 자동화까지 한 팀이 같이 봅니다."],
  ["컴퓨터를 잘 몰라도 시작할 수 있나요?", "네. 'AI로 만들기' 레시피는 처음 하는 분 기준으로 쓰는 툴과 순서를 적어 두었습니다. 따라 하다 막히면 그 화면을 그대로 남겨 상담을 요청해 주세요."],
  ["직접 만들어야 하나요, 맡길 수도 있나요?", "둘 다 됩니다. 레시피로 직접 만들어 보셔도 되고, 시간이 없거나 막히는 부분만 맡기셔도 됩니다. 홈페이지만, 자동화만 따로 맡기셔도 됩니다."],
  ["비용은 얼마인가요?", "사이트에 가격을 따로 표시하지 않습니다. 직접 만드실 때 드는 툴 요금 기준은 'AI로 만들기'의 요금제 고르기 글에 정리했고, 맡기실 때는 필요한 범위를 확인한 뒤 상담에서 안내해 드립니다."],
  ["실제로 만든 사례를 볼 수 있나요?", "네. 포트폴리오 메뉴에서 애드블스가 직접 만들어 운영 중인 사이트와 병원·학원·매장 등 업종별 시안 84종을 보실 수 있습니다."],
  ["상담은 어떻게 신청하나요?", "무료 상담 요청 페이지에 지금 상황을 남기시거나 오른쪽 아래 Ai애디에서 '담당자와 직접 상담'을 눌러 연락처를 남겨 주세요. 첫 진단은 무료입니다."],
];

// 메인 팝업: 솔루션 데이터(lib/solutions.ts)에서 그대로 가져온다. 새 안내를 띄우려면 id 를 바꿔 넣는다.
const POPUP_ON = false;
const homepageSolution = solutions.find(s => s.slug === "homepage");
const popupDocs: PopupDoc[] = homepageSolution ? [{
  id: "homepage-groupware-2026-12b",
  emoji: "🖥️",
  title: "검색형 홈페이지·붙박이형 그룹웨어, 애드블스가 만듭니다",
  image: "/article-thumbnails/solution-homepage.webp?v=20261217",
  imageAlt: homepageSolution.imageAlt,
  heading: "검색 데이터로 고객을 늘리고, 회사 시스템과 하나로 돌아가는 사이트",
  lead: homepageSolution.summary,
  points: [0, 1, 3, 4, 5].map(n => homepageSolution.includes[n]).filter(Boolean).map(i => `${i.title}: ${i.body.split(". ")[0].replace(/\.$/, "")}.`),
  more: { href: "/solutions/homepage", label: "「웹사이트 제작」 솔루션 페이지" },
  cta: { href: "/contact?service=consult", label: "무료 상담 요청하기" },
}] : [];

export default async function Home() {
  const allPosts = await getPublishedPosts();
  const insightPosts = allPosts.filter((p) => p.category === SOLUTION_CATEGORY);
  const infoPosts = allPosts.filter((p) => p.category !== SOLUTION_CATEGORY);
  const faq: [string, string][] = [...generalFaq, ...solutions.flatMap((s) => s.faq)];
  const ownSiteCount = siteNodes.filter((s) => s.ownership === "자사 운영").length;
  const solutionBySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
  const stats = [
    { value: TEMPLATE_TOTAL, suffix: "종", label: "업종별 홈페이지 포트폴리오", note: "병원·학원·매장·기업 등 업종별 시안" },
    { value: siteNodes.filter((s) => s.ownership === "자사 운영").length, suffix: "곳", label: "직접 만들고 운영하는 사이트", note: "개발 포트폴리오, 지금도 운영 중" },
    { value: allPosts.length, suffix: "편", label: "검색용으로 쓴 공개 글", note: "이 사이트에 발행된 글 기준" },
    { value: coreServices.length, suffix: "가지", label: "한 팀이 맡는 핵심 솔루션", note: "웹사이트 · ERP·그룹웨어 · AI 자동화" },
  ];

  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":`${SITE_URL}/#organization`,name:SITE_NAME,legalName:"애드블스",description:"웹사이트 제작(검색형 홈페이지·랜딩페이지·상세페이지·붙박이형 그룹웨어)·업무 자동화 컨설팅",url:SITE_URL,logo:{"@type":"ImageObject",url:`${SITE_URL}/ad-monogram.svg`},makesOffer:solutions.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.label,url:`${SITE_URL}/solutions/${s.slug}`}})),contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:"contact@adbles.com",url:`${SITE_URL}/contact`,availableLanguage:"Korean"}},
    {"@type":"WebSite","@id":`${SITE_URL}/#website`,url:SITE_URL,name:SITE_NAME,description:SITE_DESCRIPTION,publisher:{"@id":`${SITE_URL}/#organization`},inLanguage:"ko-KR",potentialAction:{"@type":"SearchAction",target:{"@type":"EntryPoint",urlTemplate:`${SITE_URL}/search?q={search_term_string}`},"query-input":"required name=search_term_string"}},
    {"@type":"WebPage","@id":`${SITE_URL}/#webpage`,url:SITE_URL,name:`${SITE_NAME} — 웹솔루션`,description:SITE_DESCRIPTION,isPartOf:{"@id":`${SITE_URL}/#website`},about:["은퇴 후 사업","퇴직 후 창업","5060 창업","웹사이트 제작","검색형 홈페이지","소상공인 홈페이지","랜딩페이지","상세페이지","그룹웨어","업무 자동화","AI 챗봇"]},
    {"@type":"FAQPage","@id":`${SITE_URL}/#faq`,mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
  ]};

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>
      <header className="site-header">
        <Brand variant="header"/>
        <PortalNav className="main-nav"/>
        <div className="header-tools"><a className="search-link" href="/search" aria-label="글 검색">검색 <span>⌕</span></a><MobileMenu/></div>
      </header>

      <main id="main-content" className="hx">
        {/* 첫 화면: 큰 질문 하나 + 누구에게/무엇을/왜 애드블스 세 줄 */}
        <HeroVideo siteCount={ownSiteCount}/>
        {/* AI 웹사이트 제작 도구와 방법 */}
        <section className="hx-values" id="ai-build" aria-labelledby="ai-build-title">
          <div className="hx-wrap">
            <p className="hx-eyebrow light">// 만드는 방법 · GITHUB 소스</p>
            <h2 id="ai-build-title">직접 알리고 싶다면, 만드는 법부터 드립니다</h2>
            <p style={{color:"rgba(255,255,255,.82)",maxWidth:760,lineHeight:1.8,wordBreak:"keep-all"}}>애드블스가 쓰는 깃허브 공개 소스입니다. 모두 무료로 받을 수 있고, 이 사이트도 이 도구들로 만들었습니다.</p>
            <div className="gh-grid">
              {githubSources.map((g) => (
                <a className="gh-card" key={g.repo} href={`https://github.com/${g.repo}`} target="_blank" rel="noopener">
                  <span className="gh-step">{g.step}</span>
                  <b>{g.name}</b>
                  <code>github.com/{g.repo}</code>
                  <span className="gh-desc">{g.desc}</span>
                  <span className="gh-go">깃허브에서 보기 ↗</span>
                </a>
              ))}
            </div>
            <h3 style={{color:"#fff",fontSize:"clamp(22px,3vw,30px)",margin:"48px 0 0",wordBreak:"keep-all"}}>이 소스로 만드는 순서</h3>
            <div className="hx-values-grid">
              <div className="hx-value"><code>STEP 01 · 정하기</code><h3>고객이 찾는 말부터 정합니다</h3><p>업종, 지역, 고객이 검색하는 말을 먼저 정리합니다. AI에게 맡기기 전에, 누구를 위한 사이트인지와 문의 방법이 분명해야 합니다.</p></div>
              <div className="hx-value"><code>STEP 02 · 만들기</code><h3>AI 코딩 도구로 화면과 기능을 만듭니다</h3><p>AI 코딩 도구로 페이지 구조, 문구 초안, 문의·상담 기능을 빠르게 만듭니다. 이미지는 미리캔버스와 Google Flow·ImageFX를 필요할 때 씁니다.</p></div>
              <div className="hx-value"><code>STEP 03 · 검수하기</code><h3>사람이 보고 고칩니다</h3><p>AI가 만든 문구와 화면을 그대로 올리지 않습니다. 사실 확인, 모바일 화면, 줄바꿈과 넘침, 문의가 실제로 오는지를 사람이 검수합니다.</p></div>
              <div className="hx-value"><code>STEP 04 · 올리기</code><h3>Cloudflare로 배포하고 측정합니다</h3><p>완성한 사이트는 Cloudflare Workers로 배포합니다. 검색 등록과 문의 측정을 붙여, 어떤 검색어로 고객이 오는지 확인하며 고쳐 나갑니다.</p></div>
            </div>
            <p style={{color:"rgba(255,255,255,.82)",lineHeight:1.9,wordBreak:"keep-all",marginTop:28}}>웹솔루션 인사이트를 보고 따라만 하시면 누구나 만들 수 있습니다. 궁금한 주제부터 보세요. <a href="/ai-build/tools" style={{color:"var(--hx-cyan)",fontWeight:800}}>AI 툴 고르기</a> · <a href="/ai-build/aside-browser" style={{color:"var(--hx-cyan)",fontWeight:800}}>어사이드 브라우저</a> · <a href="/ai-build/prompts" style={{color:"var(--hx-cyan)",fontWeight:800}}>프롬프트 주는 법</a> · <a href="/ai-build/deploy" style={{color:"var(--hx-cyan)",fontWeight:800}}>배포하고 공개하기</a> · <a href="/ai-build/pricing" style={{color:"var(--hx-cyan)",fontWeight:800}}>요금제 고르기</a> · <a href="/ai-build/help" style={{color:"var(--hx-cyan)",fontWeight:800}}>막힐 때 상담</a></p>
            <p style={{color:"rgba(255,255,255,.72)",lineHeight:1.8,wordBreak:"keep-all",marginTop:28}}>쓰는 툴은 AI 코딩 도구, 미리캔버스, Google Flow·ImageFX, Cloudflare Workers입니다. 툴보다 중요한 것은 순서입니다. 정하고, 만들고, 검수하고, 측정하는 흐름이 있어야 창업 후에도 고객 문의로 이어집니다.</p>
            <div style={{position:"relative",marginTop:28,borderRadius:20,overflow:"hidden",border:"1px solid rgba(63,208,201,.28)",backgroundImage:"linear-gradient(100deg,rgba(8,22,38,.94) 0%,rgba(8,22,38,.86) 55%,rgba(8,22,38,.45) 100%),url(/hero-images/hero3.jpg)",backgroundSize:"cover",backgroundPosition:"72% 50%",padding:"34px 30px",boxShadow:"0 24px 48px rgba(0,0,0,.35)"}}><p style={{color:"rgba(255,255,255,.92)",lineHeight:1.85,wordBreak:"keep-all",margin:0,maxWidth:680}}>만드는 방법은 열어 두었습니다. 웹사이트도, 상세페이지도, 랜딩페이지도 누구나 만들 수 있습니다. 다만 창업 단계에서 가장 소중한 것은 시간입니다. 그 시간을 내 핵심역량으로 고객을 만나고 수익을 만드는 데 쓰면 레버리지가 훨씬 커집니다. 웹사이트·상세페이지·랜딩페이지는 맡기고 본업에 집중하고 싶으시다면 상담을 남겨 주세요. <a href="/contact" style={{color:"var(--hx-cyan)",fontWeight:800}}>상담 남기기 →</a></p></div>
            <h3 style={{color:"#fff",fontSize:"clamp(24px,3.4vw,34px)",margin:"44px 0 8px",wordBreak:"keep-all"}}>이런 고민, AI로 이렇게 풉니다</h3>
            <p style={{color:"rgba(255,255,255,.82)",lineHeight:1.8,wordBreak:"keep-all"}}>카드를 눌러 넘기면 AI로 해결하는 방법이 보입니다.</p>
            <style>{`/* 사례 카드 넘김: 앞면 문제, 뒷면 AI 해결법 */
.case-flip-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:28px}
.case-flip{perspective:1200px;min-width:0}
.case-flip summary{display:block;list-style:none;cursor:pointer}
.case-flip summary::-webkit-details-marker{display:none}
.case-flip-inner{display:block;position:relative;width:100%;height:280px;transform-style:preserve-3d;transition:transform .6s ease}
@media(max-width:760px){.case-flip-grid{grid-template-columns:1fr}.case-flip-inner{height:300px}}
.case-flip[open] .case-flip-inner{transform:rotateY(180deg)}
.case-face{display:block;position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:20px;padding:26px;box-sizing:border-box;word-break:keep-all;line-height:1.75}
.case-front{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);color:#fff}
.case-back{background:#0e2a3f;border:1px solid rgba(63,208,201,.45);color:rgba(255,255,255,.92);transform:rotateY(180deg)}
.case-face b{display:block;font-size:20px;margin:10px 0;color:#fff}
.case-face .case-tag{color:var(--hx-cyan);font-size:13px;font-weight:800}
.case-face .case-hint{color:var(--hx-cyan);font-weight:800}
.case-back a{color:var(--hx-cyan);font-weight:800}
@media (prefers-reduced-motion:reduce){.case-flip-inner{transition:none}}
.hx-values-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:1000px){.hx-values-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.hx-values-grid{grid-template-columns:1fr}}
`}</style>
            <div className="case-flip-grid">
              <details className="case-flip"><summary><span className="case-flip-inner"><span className="case-face case-front"><span className="case-tag">사례 01 · 문제</span><b>검색하면 경쟁사만 나옵니다</b>홈페이지는 만들었는데, 고객이 검색하는 말로 우리 가게가 안 보입니다. 광고를 끊으면 문의도 끊깁니다.<br/><span className="case-hint">눌러서 해결법 보기 →</span></span><span className="case-face case-back"><span className="case-tag">AI 해결법</span><b>검색하면 경쟁사만 나옵니다</b>고객이 찾는 말을 먼저 적고, 그 말마다 페이지를 나눠 AI 코딩 도구로 만듭니다. 검색 등록과 문의 측정을 붙이면 어떤 말에서 문의가 오는지 보입니다.<br/><a href="/ai-build/recipe-website">웹사이트 레시피 보기 →</a></span></span></summary></details>
              <details className="case-flip"><summary><span className="case-flip-inner"><span className="case-face case-front"><span className="case-tag">사례 02 · 문제</span><b>밤에 온 문의를 놓칩니다</b>영업이 끝나면 전화도, 카톡도 답이 늦어집니다. 아침에 보면 이미 다른 곳으로 갔습니다.<br/><span className="case-hint">눌러서 해결법 보기 →</span></span><span className="case-face case-back"><span className="case-tag">AI 해결법</span><b>밤에 온 문의를 놓칩니다</b>자주 묻는 질문과 상담 신청을 랜딩페이지 한 곳으로 모으고, AI 상담이 먼저 응대하게 합니다. 필요한 건만 담당자에게 넘어옵니다.<br/><a href="/ai-build/recipe-landing">랜딩페이지 레시피 보기 →</a></span></span></summary></details>
              <details className="case-flip"><summary><span className="case-flip-inner"><span className="case-face case-front"><span className="case-tag">사례 03 · 문제</span><b>상품 사진만 있고 안 팔립니다</b>상세페이지에 사진과 스펙만 있습니다. 고객은 왜 사야 하는지, 자기 고민이 풀리는지 알 수 없습니다.<br/><span className="case-hint">눌러서 해결법 보기 →</span></span><span className="case-face case-back"><span className="case-tag">AI 해결법</span><b>상품 사진만 있고 안 팔립니다</b>고민·해법·사용법·자주 묻는 질문 순서로 다시 짭니다. 미리캔버스와 AI 이미지로 부족한 장면을 채우고, 확인 안 된 후기는 넣지 않습니다.<br/><a href="/ai-build/recipe-detail">상세페이지 레시피 보기 →</a></span></span></summary></details>
              <details className="case-flip"><summary><span className="case-flip-inner"><span className="case-face case-front"><span className="case-tag">사례 04 · 문제</span><b>같은 내용을 세 번 입력합니다</b>메일 보고, 엑셀 정리, 메신저 공유까지 같은 내용을 반복합니다. 직원이 늘어도 일이 안 줄어듭니다.<br/><span className="case-hint">눌러서 해결법 보기 →</span></span><span className="case-face case-back"><span className="case-tag">AI 해결법</span><b>같은 내용을 세 번 입력합니다</b>매일 쓰는 업무 순서부터 적고, 게시판·사내레터처럼 작은 기능부터 그룹웨어로 만듭니다. 데이터는 한곳에 모아 두 번 입력하지 않게 합니다.<br/><a href="/ai-build/recipe-groupware">그룹웨어 레시피 보기 →</a></span></span></summary></details>
            </div>
          </div>
        </section>




        {/* 1. 회사 개요 */}
        <section className="hx-overview" aria-labelledby="ov-title">
          <div className="hx-wrap hx-overview-grid">
            <div>
              <p className="hx-eyebrow">// ABOUT ADBLES</p>
              <h2 id="ov-title">경험은 충분한데, 고객은 어디서 만나죠?<br/>검색·홈페이지·상담을 <em>하나의 흐름</em>으로</h2>
            </div>
            {/* 편지지에 손글씨로 쓴 소개 + 형광펜. 서비스·문의·바로가기는 아래 서비스/문의 섹션에 있어 뺐다.
                손글씨 글꼴은 이 글에 쓰인 글자만 담은 파일(public/fonts/nanum-pen-letter.woff2)이라, 문구를 바꾸면 글꼴 파일도 다시 만든다. */}
            <div className="hx-overview-copy">
              <article className="hx-letter hx-reveal" aria-label="애드블스 소개">
                <p>고객이 검색해서 찾고, 홈페이지에서 문의하고, 그 문의에 답하고 기록이 남기까지.</p>
                <p>애드블스는 이 과정을 <mark className="hx-hl" style={{ ["--hl-d" as string]: "0.35s" }}>끊기지 않게 잇는 일</mark>을 합니다.</p>
                <p className="hx-letter-gap">홈페이지·상담·사내 업무가 따로 놀면 <mark className="hx-hl" style={{ ["--hl-d" as string]: "1.05s" }}>어디서 고객이 새는지</mark> 보이지 않습니다.</p>
                <p>그래서 <mark className="hx-hl" style={{ ["--hl-d" as string]: "1.75s" }}>한 팀이 처음부터 끝까지</mark> 보고 설계합니다.</p>
                <p className="hx-letter-sign">— 애드블스 드림</p>
              </article>
            </div>
            {/* 넓은 화면: 제목 아래 빈 곳, 좁은 화면: 내용 맨 아래 */}
            <MascotTip pose="wave" title="안녕하세요, 애디예요!" className="hx-overview-mascot">
              검색해서 들어온 고객이 문의까지 오는 길, 어디서 끊기는지 같이 찾아 드릴게요. 궁금한 건 오른쪽 아래 <b>Ai애디</b>에게 물어보세요.
            </MascotTip>
          </div>
        </section>

        {/* 2. 핵심 가치 */}
        <section className="hx-values" aria-labelledby="values-title">
          <div className="hx-wrap">
            <p className="hx-eyebrow light">// CORE VALUES</p>
            <h2 id="values-title">보이는 것보다, 문의로 이어지는 구조</h2>
            <div className="hx-values-grid">
              {values.map((v, i) => (
                <div className="hx-value" key={v.code} style={{ ["--hx-d" as string]: `${-i * 1.6}s` }}>
                  <code>0{i + 1} · {v.code}</code>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              ))}
            </div>
            <HxStats stats={stats}/>
          </div>
          <div className="hx-wrap" style={{marginTop:64}} aria-labelledby="portfolio-title">
            <p className="hx-eyebrow light">// PORTFOLIO</p>
            <h3 id="portfolio-title" style={{color:"#fff",fontSize:"clamp(28px,4vw,40px)",margin:"10px 0 12px",wordBreak:"keep-all"}}>포트폴리오</h3>
            <p style={{color:"rgba(255,255,255,.82)",maxWidth:720,lineHeight:1.7,wordBreak:"keep-all"}}>위 방법으로 만든 포트폴리오입니다. 실제로 운영 중인 대표 사이트 두 곳을 먼저 보여 드립니다. 고객이 찾고 문의하는 구조가 어떻게 생겼는지, 직접 눌러 보며 확인해 보세요.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:20,marginTop:28}}>
              <a style={{display:"block",background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.16)",borderRadius:20,padding:28,color:"#fff",textDecoration:"none"}} href="https://jeakyung.com" target="_blank" rel="noopener">
                <span style={{display:"inline-block",color:"var(--hx-cyan)",fontSize:13,fontWeight:800,marginBottom:12}}>대표 포트폴리오 · 운영 중</span>
                <b style={{display:"block",fontSize:24,marginBottom:12,wordBreak:"keep-all"}}>재경로지스 jeakyung.com</b>
                <p style={{color:"rgba(255,255,255,.82)",lineHeight:1.7,wordBreak:"keep-all"}}>물류 회사의 홈페이지와 그룹웨어 제작을 지원한 사례입니다. 회사 소개와 서비스 안내로 고객이 찾게 하고, 사내 업무는 그룹웨어로 이어지게 했습니다. 홈페이지와 업무 시스템이 따로 놀지 않는 구조입니다.</p>
                <span style={{display:"inline-block",marginTop:18,color:"var(--hx-cyan)",fontWeight:800}}>jeakyung.com 보기 →</span>
              </a>
              <a style={{display:"block",background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.16)",borderRadius:20,padding:28,color:"#fff",textDecoration:"none"}} href="https://bluehelp.kr" target="_blank" rel="noopener">
                <span style={{display:"inline-block",color:"var(--hx-cyan)",fontSize:13,fontWeight:800,marginBottom:12}}>대표 포트폴리오 · 운영 중</span>
                <b style={{display:"block",fontSize:24,marginBottom:12,wordBreak:"keep-all"}}>블루헬프 bluehelp.kr</b>
                <p style={{color:"rgba(255,255,255,.82)",lineHeight:1.7,wordBreak:"keep-all"}}>대구·경북 건물·시설 수리 업체의 사이트입니다. 작업 이름과 지역으로 검색해 들어온 고객이 사진과 증상을 보내 상담을 시작할 수 있게, 작업 안내와 시공 기록, 문의 방법을 한 흐름으로 정리했습니다.</p>
                <span style={{display:"inline-block",marginTop:18,color:"var(--hx-cyan)",fontWeight:800}}>bluehelp.kr 보기 →</span>
              </a>
            </div>
            <p style={{marginTop:28,color:"rgba(255,255,255,.72)",lineHeight:1.7,wordBreak:"keep-all"}}>아래는 업종별 포트폴리오 시안 {TEMPLATE_TOTAL}종입니다. 실제 운영 사례가 아니라, 내 업종에 맞는 방향을 고르기 위한 시안입니다.</p>
          </div>
          <div className="hx-marquee" aria-label={`업종별 포트폴리오 시안 ${TEMPLATE_TOTAL}종 미리보기`}>
            <div className="hx-marquee-track">
              {[0, 1].map((copy) => templateStrip.map(([slug, name, kind]) => (
                <a key={`${copy}-${slug}`} className="hx-tpl" href={`https://web.adbles.com/templates/${slug}/`} target="_blank" rel="noopener" aria-hidden={copy === 1 || undefined} tabIndex={copy === 1 ? -1 : undefined}>
                  <img src={`/template-strip/${slug}.webp`} alt={copy === 0 ? `${kind} 포트폴리오 시안: ${name}` : ""} width="320" height="200" loading="lazy" decoding="async"/>
                  <span><em>{kind}</em>{name}</span>
                </a>
              )))}
            </div>
          </div>
          <div className="hx-wrap hx-marquee-cta"><a href="https://web.adbles.com/#templates" target="_blank" rel="noopener">포트폴리오 {TEMPLATE_TOTAL}종 전체 보기 →</a></div>
        </section>

        {/* 3. 서비스 */}
        <section className="hx-services" aria-labelledby="solution-title">
          <div className="hx-wrap">
            {PRINT_BANNER_ON && (
              <a className="hx-print-strip" href={PRINT_URL} target="_blank" rel="noopener">
                <b>명함 100매 · 3일 제작</b>
                <span>지금 주문하기 <span aria-hidden="true">→</span></span>
              </a>
            )}
            {/* 2026-12-17: 애플 스토어식 카드(두 색 제목 · 글자 위 · 사진 아래 · 둥근 큰 카드 · 모바일 가로 넘기기) */}
            <div className="hx-shelf-head">
              <p className="hx-eyebrow">// SERVICES</p>
              <h2 id="solution-title"><b>고민을 푸는 세 가지 방법.</b> <span>고객은 웹사이트로, 회사 일은 ERP·그룹웨어로, 반복 업무는 AI로.</span></h2>
            </div>
            <div className="hx-service-grid">
              {coreServices.map((s, i) => (
                <a className="hx-service" href={s.href} key={s.no} style={{ ["--tint" as string]: s.tint }} {...(s.external ? { target: "_blank", rel: "noopener" } : {})}>
                  <div className="hx-service-body">
                    <p className="hx-service-eyebrow">{s.no} · {s.eyebrow}</p>
                    <h3>{s.title}</h3>
                    <p className="hx-service-price"><b>{s.price}</b><small>{s.priceNote}</small></p>
                    <p className="hx-service-desc">{s.body}</p>
                    <p className="hx-service-tags">{s.tags.join(" · ")}</p>
                  </div>
                  <figure><img src={s.image} alt={s.imageAlt} width="1600" height="840" loading={i === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: s.pos }}/></figure>
                  <span className="hx-service-go" aria-hidden="true"><svg viewBox="0 0 36 36" width="36" height="36"><path d="M15.5 11.5 22 18l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                  <span className="sr-only">{s.cta}</span>
                </a>
              ))}
            </div>
            <p className="hx-service-legal">레시피를 보고 직접 만드셔도 됩니다. 방향을 고르기 어렵다면 <a href="/solutions">포트폴리오·시안</a>부터 보세요. 하다 막히면 상담을 요청하세요.</p>
          </div>
        </section>

        {/* 4. 고객 유형 */}
        <section className="hx-audience" aria-labelledby="aud-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow">// WHO WE HELP</p>
                <h2 id="aud-title">퇴직 후 창업, 이런 고민이라면 맞습니다</h2>
              </div>
            </div>
            <div className="hx-audience-grid">
              {audiences.map((a) => (
                <div className="hx-aud" key={a.title}>
                  <code>{a.tag}</code>
                  <h3>{a.title}</h3>
                  <p>{a.pain}</p>
                  <div className="hx-aud-fit">{a.fit.map((slug) => <a key={slug} href={`/solutions/${slug}`}>{solutionBySlug[slug]?.label}</a>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 이용 안내 */}
        <section className="hx-process" aria-labelledby="process-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow light">// HOW IT WORKS</p>
                <h2 id="process-title">진행 순서</h2>
              </div>
              <p>첫 진단은 무료입니다. 지금 상태를 보고, 무엇부터 바꾸면 좋을지 먼저 말씀드립니다.</p>
            </div>
            <HxSteps steps={steps} />
            <MascotTip pose="explain" side="right" className="mascot-on-dark">첫 진단은 무료예요. 어디서 막혔는지만 알려 주셔도 무엇부터 바꾸면 좋을지 같이 정리해 드려요.</MascotTip>
          </div>
        </section>

        {/* 6. 인사이트(소식) */}
        {insightPosts.length > 0 && <section className="hx-insight" aria-labelledby="insight-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow">// INSIGHTS</p>
                <h2 id="insight-title">웹솔루션 인사이트</h2>
              </div>
              <a className="hx-more" href={topicHref(SOLUTION_CATEGORY)}>모두 보기 →</a>
            </div>
            <div className="newsroom-category-grid hx-post-grid is-3">
              {insightPosts.slice(0, 6).map((post) => (
                <article className="post-card" key={post.slug}>
                  <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                    <ArticleThumbnail post={post} variant="search" />
                    <div className="post-body"><p className="post-meta">{post.category} · {post.readingMinutes}분</p><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>}

        {/* 7. FAQ */}
        <section className="hx-faq" id="faq" aria-labelledby="faq-title">
          <div className="hx-wrap hx-faq-grid">
            <div className="hx-faq-intro">
              <p className="hx-eyebrow">// FAQ</p>
              <h2 id="faq-title">자주 묻는 질문</h2>
              <p>더 궁금한 점은 <a href="/contact?service=consult">상담 요청</a>으로 남겨 주세요.</p>
              <MascotTip pose="explain">
                찾는 답이 없으면 지금 상황을 그대로 남겨 주세요. 첫 진단은 무료예요.
              </MascotTip>
              <div className="hx-faq-cta">
                <strong>답을 못 찾으셨나요?</strong>
                <p>창업 준비·홈페이지·자동화 중 어디서 막혔는지만 알려 주셔도, 무엇부터 하면 좋을지 같이 정리해 드려요.</p>
                <a className="btn-primary" href="/contact?service=consult">상담 요청하기</a>
              </div>
            </div>
            <div className="hx-faq-list">
              {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>

        {/* 8. 블로그 */}
        <section className="hx-blog" aria-labelledby="home-blog-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow">// BLOG</p>
                <h2 id="home-blog-title">애드블스 블로그</h2>
              </div>
              <a className="hx-more" href="/blog">블로그 전체 보기 →</a>
            </div>
            {/* 첫 화면은 웹솔루션 인사이트(위 6번) 위주로 두고, 생활·제도 정보 글은 블로그 메뉴에서 보게 한다(글은 그대로). */}
            <p className="hx-blog-lead">퇴직금·실업급여·건강보험료 같은 생활·제도 정보 글 {infoPosts.length.toLocaleString("ko-KR")}편은 블로그에서 주제별로 보실 수 있습니다.</p>
            <nav className="blog-topic-chips" aria-label="블로그 주제">
              {blogTopics.filter(t => !t.hidden && t.category !== SOLUTION_CATEGORY).map(t => <a key={t.slug} href={`/blog/${t.slug}`}>{t.label}</a>)}
            </nav>
          </div>
        </section>

        {/* 9. 문의 */}
        <section className="hx-contact" aria-labelledby="contact-title">
          <div className="hx-wrap hx-contact-inner">
            <div>
              <p className="hx-eyebrow light">// CONTACT</p>
              <h2 id="contact-title">어디서부터 손봐야 할지<br/>모르겠다면, 먼저 물어보세요</h2>
              <p>무엇부터 해야 할지 막막하시다면, 고민부터 함께 정리해 드립니다.</p>
            </div>
            <div className="hx-contact-card">
              <a href="/contact?service=consult" className="btn-primary">창업 고민 상담</a>
              <a href="mailto:contact@adbles.com" className="hx-contact-mail">contact@adbles.com</a>
              <div className="hx-contact-links"><a href="https://web.adbles.com/">홈페이지 요금 보기 →</a><a href="https://auto.adbles.com/">자동화 사례 보기 →</a></div>
            </div>
          </div>
        </section>
      </main>
      {/* 2026-12-18 사용자 지시: 첫 화면 질문을 가리지 않게 메인 팝업은 끈다. 다시 켜려면 POPUP_ON 을 true 로. */}
      {POPUP_ON && <SitePopup docs={popupDocs} />}
      <Reveal />

      <SiteFooter/>
    </>
  );
}
