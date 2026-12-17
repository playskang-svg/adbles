import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "../lib/repository";
import { Brand, PortalNav, SiteFooter } from "./components/SiteChrome";
import { MobileMenu } from "./components/MobileMenu";
import { ArticleThumbnail } from "./components/ArticleMedia";
import { HeroVideo } from "./components/HeroVideo";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";
import { solutions } from "../lib/solutions";
import { blogTopics, SOLUTION_CATEGORY, topicHref } from "../lib/blog";

// 메인 구조는 회사 홈페이지 흐름(개요 → 가치 → 서비스 → 고객 → 이용 안내 → 소식 → FAQ → 문의)을 따르고,
// 디자인은 웹솔루션 회사답게 어두운 남색 + 청록 포인트 + 코드/대시보드 느낌으로 맞춘다.
// 연혁·파트너·대표 인사말·오시는 길은 확인된 자료가 생기면 넣는다(지어서 쓰지 않는다).

export const metadata: Metadata = {
  title: { absolute: "애드블스 | 온라인광고대행·검색형 홈페이지·자동화 컨설팅" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

const values = [
  { code: "SEARCH", title: "검색을 먼저 설계합니다", body: "어떤 검색어로 고객이 찾아오는지부터 정하고, 광고·홈페이지·글을 그 검색어에 맞춰 만듭니다." },
  { code: "TRACK", title: "문의까지 추적합니다", body: "클릭 수가 아니라 전화·문의·구매가 어디서 왔는지 측정해 예산과 화면을 고칩니다." },
  { code: "AUTOMATE", title: "만든 뒤 일이 줄어듭니다", body: "접수·견적·예약처럼 반복되는 일은 자동화와 AI 챗봇으로 넘겨 사람은 상담에 집중합니다." },
];

const audiences = [
  { tag: "LOCAL", title: "지역 매장·소상공인", pain: "플레이스·당근에 보이긴 하는데 예약·문의로 이어지지 않을 때", fit: ["ads", "homepage"] },
  { tag: "CLINIC · ACADEMY", title: "병원·학원·전문직", pain: "상담 문의가 전화·카톡·폼으로 흩어져 놓치는 고객이 생길 때", fit: ["homepage", "automation"] },
  { tag: "SMB · B2B", title: "중소기업·B2B", pain: "회사 소개 사이트가 검색에 안 나오고, 사내 업무는 메신저와 엑셀로 돌아갈 때", fit: ["homepage", "automation"] },
  { tag: "BRAND", title: "온라인 판매·브랜드", pain: "광고비는 늘어나는데 어떤 채널이 매출을 만드는지 모를 때", fit: ["ads", "automation"] },
] as const;

const steps = [
  { title: "무료 진단", body: "지금 쓰는 광고 계정·홈페이지·업무 흐름을 먼저 봅니다." },
  { title: "설계 제안", body: "검색어·채널·자동화 우선순위와 범위, 일정을 정리해 드립니다." },
  { title: "구축·세팅", body: "광고 세팅, 홈페이지·그룹웨어 제작, 자동화를 만듭니다." },
  { title: "측정·개선", body: "문의·전환을 추적하고 정기 리포트로 공유하며 고쳐 나갑니다." },
];

const generalFaq: [string, string][] = [
  ["세 가지 서비스를 따로 맡겨도 되나요?", "네. 광고만, 홈페이지만, 자동화만 맡기셔도 됩니다. 필요한 경우에만 서로 연결해 설계합니다."],
  ["상담은 어떻게 신청하나요?", "무료 상담 요청 페이지에 지금 상황을 남기시거나 master@adbles.com 으로 메일을 보내 주세요."],
];

export default async function Home() {
  const allPosts = await getPublishedPosts();
  const insightPosts = allPosts.filter((p) => p.category === SOLUTION_CATEGORY);
  const infoPosts = allPosts.filter((p) => p.category !== SOLUTION_CATEGORY);
  const faq: [string, string][] = [...generalFaq, ...solutions.flatMap((s) => s.faq)];
  const solutionBySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));

  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":`${SITE_URL}/#organization`,name:SITE_NAME,legalName:"애드블스",description:"온라인광고대행·검색형 홈페이지(맞춤형 그룹웨어)·업무 자동화 컨설팅",url:SITE_URL,logo:{"@type":"ImageObject",url:`${SITE_URL}/brand-mark-v2.png`},makesOffer:solutions.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.label,url:`${SITE_URL}/solutions/${s.slug}`}})),contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:"master@adbles.com",url:`${SITE_URL}/contact`,availableLanguage:"Korean"}},
    {"@type":"WebSite","@id":`${SITE_URL}/#website`,url:SITE_URL,name:SITE_NAME,description:SITE_DESCRIPTION,publisher:{"@id":`${SITE_URL}/#organization`},inLanguage:"ko-KR",potentialAction:{"@type":"SearchAction",target:{"@type":"EntryPoint",urlTemplate:`${SITE_URL}/search?q={search_term_string}`},"query-input":"required name=search_term_string"}},
    {"@type":"WebPage","@id":`${SITE_URL}/#webpage`,url:SITE_URL,name:`${SITE_NAME} — 웹솔루션`,description:SITE_DESCRIPTION,isPartOf:{"@id":`${SITE_URL}/#website`},about:["온라인광고대행","검색형 홈페이지","그룹웨어","업무 자동화","AI 챗봇"]},
    {"@type":"FAQPage","@id":`${SITE_URL}/#faq`,mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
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

      <main id="main-content" className="hx">
        <HeroVideo/>

        {/* 1. 회사 개요 */}
        <section className="hx-overview" aria-labelledby="ov-title">
          <div className="hx-wrap hx-overview-grid">
            <div>
              <p className="hx-eyebrow">// ABOUT ADBLES</p>
              <h2 id="ov-title">광고, 홈페이지, 업무 자동화를<br/><em>하나의 흐름</em>으로 설계하는 웹솔루션 회사</h2>
            </div>
            <div className="hx-overview-copy">
              <p>고객이 검색하고, 광고를 보고, 홈페이지에 들어와 문의하고, 그 문의가 처리되기까지. 애드블스는 이 과정을 끊기지 않게 잇는 일을 합니다.</p>
              <p>광고 따로, 홈페이지 따로, 사내 업무 따로 맡기다 보면 어디서 고객이 새는지 보이지 않습니다. 한 팀이 처음부터 끝까지 보고 설계합니다.</p>
              <dl className="hx-overview-facts">
                <div><dt>서비스</dt><dd>온라인광고대행 · 검색형 홈페이지·그룹웨어 · 자동화 컨설팅</dd></div>
                <div><dt>문의</dt><dd><a href="mailto:master@adbles.com">master@adbles.com</a></dd></div>
                <div><dt>바로가기</dt><dd><a href="https://web.adbles.com/">홈페이지 제작 web.adbles.com</a> · <a href="https://auto.adbles.com/">자동화 auto.adbles.com</a></dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* 2. 핵심 가치 */}
        <section className="hx-values" aria-labelledby="values-title">
          <div className="hx-wrap">
            <p className="hx-eyebrow light">// CORE VALUES</p>
            <h2 id="values-title">보이는 것보다, 문의로 이어지는 구조</h2>
            <div className="hx-values-grid">
              {values.map((v, i) => (
                <div className="hx-value" key={v.code}>
                  <code>0{i + 1} · {v.code}</code>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. 서비스 */}
        <section className="hx-services" aria-labelledby="solution-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow">// SERVICES</p>
                <h2 id="solution-title">애드블스 웹솔루션</h2>
              </div>
              <p>찾아오게 하고(광고), 문의하게 하고(홈페이지), 그 뒤의 일은 자동으로(자동화). 필요한 것만 골라 맡기실 수 있습니다.</p>
            </div>
            <div className="hx-service-grid">
              {solutions.map((s, i) => (
                <a className="hx-service" href={`/solutions/${s.slug}`} key={s.slug}>
                  <figure><img src={s.image} alt={s.imageAlt} width="1600" height="840" loading={i === 0 ? "eager" : "lazy"} decoding="async"/><span>0{i + 1}</span></figure>
                  <div className="hx-service-body">
                    <h3>{s.label}</h3>
                    <p>{s.summary}</p>
                    <ul>{s.includes.slice(0, 3).map((it) => <li key={it.title}>{it.title}</li>)}</ul>
                    <strong>자세히 보기 <span aria-hidden="true">→</span></strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 고객 유형 */}
        <section className="hx-audience" aria-labelledby="aud-title">
          <div className="hx-wrap">
            <div className="hx-head">
              <div>
                <p className="hx-eyebrow">// WHO WE HELP</p>
                <h2 id="aud-title">이런 고민이라면 맞습니다</h2>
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
            <ol className="hx-steps">
              {steps.map((s, i) => <li key={s.title}><span>STEP {String(i + 1).padStart(2, "0")}</span><b>{s.title}</b><p>{s.body}</p></li>)}
            </ol>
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
            <div className="newsroom-category-grid hx-post-grid">
              {insightPosts.slice(0, 4).map((post) => (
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
        <section className="hx-faq" aria-labelledby="faq-title">
          <div className="hx-wrap hx-faq-grid">
            <div>
              <p className="hx-eyebrow">// FAQ</p>
              <h2 id="faq-title">자주 묻는 질문</h2>
              <p>더 궁금한 점은 <a href="/contact?service=consult">상담 요청</a>으로 남겨 주세요.</p>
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
            <p className="hx-blog-lead">생활·제도 정보를 공식 자료로 확인해 주제별로 정리한 정보성 글입니다.</p>
            <nav className="blog-topic-chips" aria-label="블로그 주제">
              {blogTopics.filter(t => t.category !== SOLUTION_CATEGORY).map(t => <a key={t.slug} href={`/blog/${t.slug}`}>{t.label}</a>)}
            </nav>
            <div className="newsroom-category-grid hx-post-grid">
              {infoPosts.slice(0, 8).map((post) => (
                <article className="post-card" key={post.slug}>
                  <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                    <ArticleThumbnail post={post} variant="search" />
                    <div className="post-body"><p className="post-meta">{post.category} · {post.readingMinutes}분</p><h3>{post.title}</h3></div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. 문의 */}
        <section className="hx-contact" aria-labelledby="contact-title">
          <div className="hx-wrap hx-contact-inner">
            <div>
              <p className="hx-eyebrow light">// CONTACT</p>
              <h2 id="contact-title">어디서부터 손봐야 할지<br/>모르겠다면, 먼저 물어보세요</h2>
              <p>지금 쓰는 광고·홈페이지·업무 방식을 알려 주시면 무엇부터 바꾸면 좋을지 정리해 드립니다.</p>
            </div>
            <div className="hx-contact-card">
              <a href="/contact?service=consult" className="btn-primary">무료 상담 요청</a>
              <a href="mailto:master@adbles.com" className="hx-contact-mail">master@adbles.com</a>
              <div className="hx-contact-links"><a href="https://web.adbles.com/">홈페이지 요금 보기 →</a><a href="https://auto.adbles.com/">자동화 사례 보기 →</a></div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter/>
    </>
  );
}
