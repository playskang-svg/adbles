import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "../lib/repository";
import { Brand, PortalNav, SiteFooter } from "./components/SiteChrome";
import { MobileMenu } from "./components/MobileMenu";
import { ArticleThumbnail } from "./components/ArticleMedia";
import { MAGAZINE_NAME, MAGAZINE_TAGLINE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";
import { solutions } from "../lib/solutions";
import { portalMenu } from "../lib/portal";
import { HeroVideo } from "./components/HeroVideo";

export const metadata: Metadata = {
  title: { absolute: "애드블스 | 온라인광고대행·검색형 홈페이지·자동화 컨설팅" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

const LATEST_COUNT = 5; // 1 hero + 4 side
const PER_CATEGORY = 4;

const categoryOrder = [
  "퇴직금·노후 생활비",
  "실업급여",
  "국민연금·퇴직연금",
  "건강보험료·건강검진",
  "정부지원금·세금",
  "퇴직 후 부업·N잡",
  "중장년 재취업·창업",
  "AI 활용·바이브코딩",
  "무료 도구 활용법",
];

function groupByCategory(posts: Awaited<ReturnType<typeof getPublishedPosts>>) {
  const groups = new Map<string, typeof posts>();
  for (const post of posts) {
    const bucket = groups.get(post.category);
    if (bucket) bucket.push(post);
    else groups.set(post.category, [post]);
  }
  return [...groups.entries()].sort((a, b) => {
    const orderA = categoryOrder.indexOf(a[0]);
    const orderB = categoryOrder.indexOf(b[0]);
    if (orderA !== -1 && orderB !== -1) return orderA - orderB;
    if (orderA !== -1) return -1;
    if (orderB !== -1) return 1;
    return b[1].length - a[1].length;
  });
}

const situationHubs = [
  { href: "/tools", label: "무료 계산", title: "퇴직금·퇴직생활비 계산하기", body: "예상 퇴직금과 보유 자금이 버틸 기간을 직접 계산해 다음 선택의 기준을 만듭니다." },
  { href: "/official-info", label: "놓친 혜택", title: "실업급여·국민연금 확인하기", body: "실업급여·연금·건강보험·지원금을 공식 창구에서 상황별로 찾아갈 수 있습니다." },
  { href: "/challenge", label: "새 수입", title: "퇴직 후 부업 시작하기", body: "막연한 부업 찾기를 멈추고, 하루 한 가지 행동으로 가능성을 시험합니다." },
  { href: "/health", label: "건강", title: "퇴직 후 건강검진 챙기기", body: "회사 검진이 끊긴 뒤 받아야 할 검사와 놓치기 쉬운 위험 신호를 확인합니다." },
];

export default async function Home() {
  const allPosts = await getPublishedPosts();
  const insightPosts = allPosts.filter((post) => post.category === "웹솔루션 인사이트");
  const posts = allPosts.filter((post) => post.category !== "웹솔루션 인사이트");
  
  // Hero and Top Stories
  const heroPost = posts[0];
  const topStories = posts.slice(1, LATEST_COUNT);
  
  const grouped = groupByCategory(posts);
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":`${SITE_URL}/#organization`,name:SITE_NAME,legalName:"애드블스",description:"온라인광고대행·검색형 홈페이지(맞춤형 그룹웨어)·업무 자동화 컨설팅",makesOffer:solutions.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.label,url:`${SITE_URL}/solutions/${s.slug}`}})),url:SITE_URL,logo:{"@type":"ImageObject",url:`${SITE_URL}/brand-mark-v2.png`},contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:"master@adbles.com",url:`${SITE_URL}/contact`,availableLanguage:"Korean"}},
    {"@type":"WebSite","@id":`${SITE_URL}/#website`,url:SITE_URL,name:SITE_NAME,description:SITE_DESCRIPTION,publisher:{"@id":`${SITE_URL}/#organization`},inLanguage:"ko-KR",potentialAction:{"@type":"SearchAction",target:{"@type":"EntryPoint",urlTemplate:`${SITE_URL}/search?q={search_term_string}`},"query-input":"required name=search_term_string"}},
    {"@type":"CollectionPage","@id":`${SITE_URL}/#webpage`,url:SITE_URL,name:SITE_NAME,description:SITE_DESCRIPTION,isPartOf:{"@id":`${SITE_URL}/#website`},about:["온라인광고대행","검색형 홈페이지","그룹웨어","업무 자동화","퇴직금","퇴직 후 생활비","실업급여","국민연금","중장년 재취업","퇴직 후 부업","건강검진"]}
  ]};

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>
      <header className="site-header">
        <Brand/>
        <PortalNav className="main-nav"/>
        <div className="header-tools"><a className="tool-link" href="/contact?service=consult">무료 상담</a><a className="search-link" href="/search" aria-label="글 검색">검색 <span>⌕</span></a><MobileMenu/></div>
      </header>

      <main id="main-content">
      <HeroVideo/>

      <section className="solution-section" aria-labelledby="solution-title">
        <div className="solution-head">
          <p className="eyebrow">WEB SOLUTIONS</p>
          <h2 id="solution-title">애드블스가 하는 일</h2>
          <p>광고로 찾아오게 하고, 홈페이지에서 문의하게 하고, 그 뒤의 반복 업무는 자동으로 돌아가게. 세 가지를 한 팀이 연결해 설계합니다.</p>
        </div>
        <div className="solution-grid">
          {solutions.map((s, i) => (
            <a className="solution-card" href={`/solutions/${s.slug}`} key={s.slug}>
              <figure><img src={s.image} alt={s.imageAlt} width="1600" height="840" loading={i === 0 ? "eager" : "lazy"} decoding="async"/></figure>
              <div>
                <span className="solution-index">0{i + 1}</span>
                <h3>{s.label}</h3>
                <p>{s.summary}</p>
                <strong>자세히 보기 <span aria-hidden="true">→</span></strong>
              </div>
            </a>
          ))}
        </div>
        <ol className="solution-flow" aria-label="애드블스 진행 순서">
          <li><b>진단</b><span>광고 계정·홈페이지·업무 흐름을 먼저 봅니다</span></li>
          <li><b>설계</b><span>검색어·채널·자동화 우선순위를 정합니다</span></li>
          <li><b>구축</b><span>광고 세팅, 사이트 제작, 자동화를 만듭니다</span></li>
          <li><b>측정</b><span>문의·전환을 추적하고 리포트로 공유합니다</span></li>
        </ol>
        {insightPosts.length > 0 && <div className="insight-block">
          <div className="newsroom-category-block-header"><h2>웹솔루션 인사이트</h2><a href={`/search?category=${encodeURIComponent("웹솔루션 인사이트")}`}>모두 보기 <span aria-hidden="true">→</span></a></div>
          <div className="newsroom-category-grid">
            {insightPosts.slice(0, 4).map((post) => (
              <article className="post-card" key={post.slug}>
                <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                  <ArticleThumbnail post={post} variant="search" />
                  <div className="post-body"><p className="post-meta">{post.category} · {post.readingMinutes}분</p><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                </Link>
              </article>
            ))}
          </div>
        </div>}
        <div className="solution-cta">
          <div><strong>어디서부터 손봐야 할지 모르겠다면</strong><p>지금 쓰는 광고·홈페이지·업무 방식을 알려 주시면 무엇부터 바꾸면 좋을지 정리해 드립니다.</p></div>
          <div className="solution-cta-actions"><a href="/contact?service=consult" className="btn-primary">무료 상담 요청</a><a href="https://web.adbles.com/" className="btn-ghost">홈페이지 요금 보기</a></div>
        </div>
      </section>

      <section id="magazine" className="magazine-intro" aria-labelledby="magazine-title">
        <p className="eyebrow">LIFE MAGAZINE</p>
        <h2 id="magazine-title">{MAGAZINE_NAME} <small>{MAGAZINE_TAGLINE}</small></h2>
        <nav className="magazine-nav" aria-label="생활정보 매거진 메뉴">{portalMenu.map(item=><a href={item.href} key={item.href}>{item.label}</a>)}<a href="/tools/retirement-runway">내 준비기간 계산</a><a href="/search">전체 글 검색</a></nav>
      </section>

      <div className="newsroom-layout">
        <div className="newsroom-main">
          
          {/* Hero Section */}
          <section className="newsroom-hero" aria-labelledby="hero-title">
            <h2 id="hero-title" className="sr-only">퇴직 후 생활비·지원제도·새 수입 가이드</h2>
            
            <div className="newsroom-hero-main">
              {heroPost && (
                <Link href={`/posts/${heroPost.slug}`} className="hero-link">
                  <ArticleThumbnail post={heroPost} variant="hero" />
                </Link>
              )}
            </div>
            
            <div className="newsroom-hero-side">
              {topStories.map((post) => (
                <article className="post-card" key={post.slug}>
                  <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                    <ArticleThumbnail post={post} variant="search" />
                    <div className="post-body">
                      <p className="post-meta">{post.category} · {post.readingMinutes}분</p>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* Categories Grid */}
          <section aria-labelledby="category-browse-title">
            <h2 id="category-browse-title" className="sr-only">주제별로 모아보기</h2>
            
            {grouped.map(([category, items]) => {
              if (items.length === 0) return null;
              return (
                <div className="newsroom-category-block" id={`cat-${encodeURIComponent(category)}`} key={category}>
                  <div className="newsroom-category-block-header">
                    <h2>{category}</h2>
                    {items.length > PER_CATEGORY && (
                      <a href={`/search?category=${encodeURIComponent(category)}`}>
                        모두 보기 <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                  <div className="newsroom-category-grid">
                    {items.slice(0, PER_CATEGORY).map((post) => (
                      <article className="post-card" key={post.slug}>
                        <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                          <ArticleThumbnail post={post} variant="search" />
                          <div className="post-body">
                            <p className="post-meta">{post.category} · {post.readingMinutes}분</p>
                            <h3>{post.title}</h3>
                            <p>{post.excerpt}</p>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>

        </div>

        {/* Sidebar */}
        <aside className="newsroom-sidebar" aria-label="사이드바">
          <div className="newsroom-sidebar-sticky">
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">상황별 솔루션</h3>
              <div>
                {situationHubs.map((hub) => (
                  <a href={hub.href} key={hub.href} className="sidebar-hub-item">
                    <span>{hub.label}</span>
                    <h4>{hub.title}</h4>
                    <p>{hub.body}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="sidebar-widget" style={{marginTop: '32px', backgroundColor: '#e67b32', color: '#fff', border: 'none'}}>
              <h3 className="sidebar-widget-title" style={{color: '#fff', borderColor: 'rgba(255,255,255,0.3)'}}>퇴직생활비 계산기</h3>
              <p style={{fontSize: '13px', lineHeight: '1.6', marginBottom: '16px'}}>지금 가진 돈으로 몇 개월을 버틸 수 있을까요? 준비기간을 미리 파악해보세요.</p>
              <a href="/tools/retirement-runway" style={{display: 'inline-block', backgroundColor: '#fff', color: '#e67b32', padding: '8px 16px', borderRadius: '4px', fontSize: '13px', fontWeight: '800'}}>바로 계산하기 →</a>
            </div>
          </div>
        </aside>
      </div>
      </main>

      <SiteFooter/>
    </>
  );
}
