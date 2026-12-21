import { COMPANY_NAME, COMPANY_URL, SITE_NAME, SITE_TAGLINE, SITE_URL } from "../../lib/site";
import { GROUPWARE_URL, PARTNER_URL, siteMenu } from "../../lib/solutions";
import { MobileMenu } from "./MobileMenu";

export function Brand({ variant = "default" }:{ variant?: "default" | "header" } = {}) {
  // 헤더 전용: 파트너 헤더처럼 어두운 네이비 배경에 흰색 AD 모노그램 + ADBLES + 슬로건. 푸터 등 기본 브랜드는 그대로 둔다.
  if (variant === "header") {
    return <a className="brand brand-text brand-header" href="/" aria-label={`${SITE_NAME} 홈`}><img className="brand-logo" src="/ad-monogram-white.svg" alt="" width={742} height={567}/><span className="brand-copy"><strong className="brand-word">ADBLES</strong><small>퇴직이 기회가 된다</small></span></a>;
  }
  // 2026-12-18 명함 AD 모노그램(네이비, 밝은 배경용) + 기존 '애드블스' 글자 워드마크 조합. 푸터 공통.
  return <a className="brand brand-text" href="/" aria-label={`${SITE_NAME} 홈`}><img className="brand-logo" src="/ad-monogram.svg" alt="" width={742} height={567}/><span className="brand-copy"><strong className="brand-word">ADBLES</strong><small>퇴직이 기회가 된다</small></span></a>;
}

export function PortalNav({ className="portal-nav" }:{className?:string}){
  return <nav className={`${className} mega-nav`} aria-label="주요 메뉴">
    {siteMenu.map(item=><div className="mega-item" key={item.href}>
      <a className="mega-top" href={item.href}>{item.label}</a>
      {item.children&&<div className="mega-panel"><ul>{item.children.map(sub=><li key={sub.href+sub.label} className={sub.sub?"mega-sub":undefined}><a href={sub.href} {...(sub.external?{target:"_blank",rel:"noopener"}:{})}>{sub.label}</a></li>)}</ul></div>}
    </div>)}
    <span className="gw-links"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg><a href={GROUPWARE_URL} target="_blank" rel="noopener">그룹웨어</a><i aria-hidden="true">|</i><a href={PARTNER_URL} target="_blank" rel="noopener">파트너</a></span>
  </nav>;
}

// crumbs: 홈과 현재 페이지 사이의 상위 단계 (예: 웹사이트 제작 › 랜딩페이지). crumbLabel: 이동 경로에 쓸 짧은 이름.
export function InnerHeader({ eyebrow, title, description, path, crumbs=[], crumbLabel }:{ eyebrow:string; title:string; description?:string; path?:string; crumbs?:{name:string;href:string}[]; crumbLabel?:string }) {
  const url=path?`${SITE_URL}${path}`:undefined;
  const current=crumbLabel??title;
  const jsonLd=url?{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":`${url}#webpage`,url,name:title,description,inLanguage:"ko-KR",isPartOf:{"@id":`${SITE_URL}/#website`}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"홈",item:SITE_URL},...crumbs.map((c,i)=>({"@type":"ListItem",position:i+2,name:c.name,item:`${SITE_URL}${c.href}`})),{"@type":"ListItem",position:crumbs.length+2,name:current,item:url}]}]}:null;
  return <>{jsonLd&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>}<div className="inner-brand-row sticky-bar"><Brand variant="header"/><PortalNav className="inner-portal-nav"/><MobileMenu/></div><header className="inner-header">{path&&<nav className="breadcrumb inner-breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span>›</span>{crumbs.map(c=><span key={c.href} className="crumb-mid"><a href={c.href}>{c.name}</a><span>›</span></span>)}<span aria-current="page">{current}</span></nav>}<p className="eyebrow inner-eyebrow">{eyebrow}</p><h1>{title}</h1>{description&&<p className="inner-description">{description}</p>}</header></>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-grid">
      <section className="footer-intro" aria-labelledby="footer-site-name">
        <Brand/>
        <h2 id="footer-site-name">검색에 걸리는 홈페이지,<br/>문의가 들어오는 상담, 일이 줄어드는 자동화</h2>
        <p>애드블스는 웹사이트 제작(검색형 홈페이지·랜딩·상세페이지·맞춤형 그룹웨어)과 업무 자동화 컨설팅을 제공하는 웹솔루션 회사입니다. 블로그에서는 퇴직 후 생활비·지원제도·새 수입 정보를 공식 자료로 정리합니다.</p>
        <div className="footer-contact" aria-label="사이트 운영 및 문의 정보">
          <p><span>관리자</span><strong>어썸라이프</strong></p>
          <p><span>이메일 문의</span><a href="mailto:contact@adbles.com">contact@adbles.com</a></p>
          <p><span>운영사</span><strong>{COMPANY_NAME}</strong><a href={COMPANY_URL} target="_blank" rel="noreferrer">Adbles.com <span aria-hidden="true">↗</span></a></p>
        </div>
        <div style={{marginTop:30}}>
          <p style={{margin:0,color:"var(--navy)",fontSize:20,fontWeight:800,lineHeight:1.6,letterSpacing:"-.03em",wordBreak:"keep-all"}}>평생 할 일을 여기서 찾기는 어렵지만,<br/>내 사업을 알리고 수익으로 이어지게 만드는 곳입니다.</p>
          <a href="https://web.adbles.com/#contact" className="btn-primary" style={{marginTop:18}}>상담 신청하기</a>
          <nav aria-label="서비스 바로가기" style={{marginTop:34,maxWidth:540}}>
            <strong style={{display:"block",marginBottom:10,color:"var(--navy)",fontSize:13,letterSpacing:".08em"}}>서비스 바로가기</strong>
            <ul style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"0 28px",margin:0,padding:0,listStyle:"none"}}>
              <li style={{borderTop:"1px solid rgba(20,40,70,.14)"}}><a href="/solutions/homepage" style={{display:"flex",justifyContent:"space-between",gap:12,padding:"11px 0",color:"var(--navy)",fontSize:14,fontWeight:700}}>웹사이트 제작<span aria-hidden="true">↗</span></a></li>
              <li style={{borderTop:"1px solid rgba(20,40,70,.14)"}}><a href="/solutions/homepage/groupware" style={{display:"flex",justifyContent:"space-between",gap:12,padding:"11px 0",color:"var(--navy)",fontSize:14,fontWeight:700}}>그룹웨어·ERP<span aria-hidden="true">↗</span></a></li>
              <li style={{borderTop:"1px solid rgba(20,40,70,.14)"}}><a href="/solutions/automation" style={{display:"flex",justifyContent:"space-between",gap:12,padding:"11px 0",color:"var(--navy)",fontSize:14,fontWeight:700}}>AI 업무자동화<span aria-hidden="true">↗</span></a></li>
              <li style={{borderTop:"1px solid rgba(20,40,70,.14)"}}><a href="/solutions/notion-erp" style={{display:"flex",justifyContent:"space-between",gap:12,padding:"11px 0",color:"var(--navy)",fontSize:14,fontWeight:700}}>노션 템플릿 ERP 연동<span aria-hidden="true">↗</span></a></li>
              <li style={{borderTop:"1px solid rgba(20,40,70,.14)"}}><a href="/solutions/ads" style={{display:"flex",justifyContent:"space-between",gap:12,padding:"11px 0",color:"var(--navy)",fontSize:14,fontWeight:700}}>온라인·SNS 광고대행<span aria-hidden="true">↗</span></a></li>
            </ul>
          </nav>
        </div>
      </section>
      <div className="footer-links">
        <nav aria-label="웹솔루션">
          <strong>포트폴리오</strong>
          <a href="/solutions">운영 중인 사이트 보기</a>
          <a href="/solutions/homepage">웹사이트 제작</a>
          <a href="/solutions/homepage/landing-page">랜딩페이지</a>
          <a href="/solutions/homepage/detail-page">상세페이지</a>
          <a href="/solutions/homepage/groupware">맞춤형 그룹웨어</a>
          <a href="/solutions/automation">업무 자동화 컨설팅</a>
          <a href="/solutions/notion-erp">노션 템플릿 ERP 연동</a>
          <a href="https://web.adbles.com/" target="_blank" rel="noopener">홈페이지 제작 신청</a>
          <a href="https://auto.adbles.com/" target="_blank" rel="noopener">자동화·AI 챗봇 상담</a>
        </nav>
        <nav aria-label="블로그">
          <strong>퇴직·창업 정보</strong>
          <a href="/blog">정보 글 전체</a>
          <a href="/tools">퇴직금 계산기</a>
          <a href="/official-info">실업급여·국민연금</a>
          <a href="/challenge">퇴직 후 창업</a>
          <a href="/health">건강검진·질병예방</a><a href="/site">사이트 모음</a>
        </nav>
        <figure className="footer-info-video" style={{margin:0,minWidth:0}}>
          <img style={{width:"100%",height:"auto",display:"block",borderRadius:14}} src="/hero-images/hero3.jpg" alt="노트북으로 업무 흐름을 설명하는 모습" loading="lazy" />
          <figcaption><strong>AI로 만드는 방법</strong><span>검색·홈페이지·상담이 이어지는 흐름을 레시피로 정리했습니다.</span><a href="/ai-build">AI로 만드는 방법 보기 →</a></figcaption>
        </figure>
        <nav aria-label="사이트 신뢰 정보">
          <strong>사이트 정보</strong>
          <a href="/about">소개</a>
          <a href="/author">운영자 및 편집실</a>
          <a href="/editorial-policy">콘텐츠 원칙</a>
          <a href="/privacy">개인정보처리방침</a>
          <a href="/disclosure">제휴·이용 안내</a>
          <a href="/terms">이용약관</a>
          <a href="/contact">문의·오류 제보</a>
        </nav>
      </div>
    </div>
    <div className="footer-bottom">
      <small>© 2026 {COMPANY_NAME}. All rights reserved. 애드블스 블로그의 정보성 글은 공식 자료를 기준으로 작성합니다.</small>
      <p>콘텐츠는 일반적인 정보 제공을 목적으로 하며 개인별 투자·세무·노무·법률·의료 자문을 대신하지 않습니다. 중요한 결정 전에는 글의 기준일과 공식 기관의 최신 원문을 확인하세요.</p>
    </div>
  </footer>;
}
