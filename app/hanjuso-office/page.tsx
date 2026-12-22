import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "../../components/site-shell";
import { site } from "../../data/site";

export const metadata: Metadata = {
  title: "한주소오피스 | 홈페이지·메일·영업관리를 한 주소에서",
  description: "홈페이지, 회사 메일, 영업관리, 인사 시스템, 커뮤니티, 회계·경리 시스템을 한 주소에서 운영하세요.",
};

const features = [
  { title: "회사 홈페이지", desc: "회사 소개, 상품·서비스, 문의 폼을 갖춘 공식 웹사이트를 만듭니다.", points: ["모바일 최적화", "문의·예약 접수", "검색 노출 기본 설정"] },
  { title: "회사 메일", desc: "회사 도메인으로 메일을 주고받아 신뢰감 있는 응대를 합니다.", points: ["직원별 계정", "스팸 필터", "모바일 메일 연동"] },
  { title: "영업관리", desc: "문의 고객, 상담 이력, 견적과 계약 진행을 한곳에서 봅니다.", points: ["고객 이력", "다음 연락 일정", "담당자 배정"] },
  { title: "인사 시스템", desc: "직원 정보와 근태·휴가를 한곳에서 관리해 인사 업무를 줄입니다.", points: ["직원 명부와 조직도", "출퇴근·휴가 신청과 승인", "급여 자료와 인사 서류 관리"] },
  { title: "커뮤니티", desc: "공지와 업무 공유를 한 공간에서 확인해 소통이 빨라집니다.", points: ["회사 공지와 게시판", "부서·프로젝트별 공유", "자료실과 댓글·알림"] },
  { title: "회계·경리 시스템", desc: "매출·지출과 증빙을 정리해 돈의 흐름을 놓치지 않습니다.", points: ["매출·매입과 입출금 관리", "경비·영수증 증빙 보관", "세금계산서와 월별 정산 확인"] },
];

const exampleReviews = [
  "문의가 들어오면 바로 확인할 수 있어 응대가 빨라지는 모습을 보여주는 예시입니다.",
  "고객 상담 이력을 한곳에서 이어 보는 사용 장면을 설명하는 예시입니다.",
  "직원 휴가 신청과 승인을 한곳에서 처리하는 장면을 보여주는 예시입니다.",
  "공지와 자료를 커뮤니티에서 공유하는 사용 장면을 설명하는 예시입니다.",
  "매출과 경비 증빙을 정리해 월말 확인이 쉬워지는 장면을 보여주는 예시입니다.",
];

const flow = [
  ["01", "고객이 홈페이지에서 문의", "상품을 보고 남긴 문의가 바로 접수됩니다."],
  ["02", "회사 메일로 답변", "담당자가 회사 주소로 빠르고 정확하게 응대합니다."],
  ["03", "영업관리에 이력 저장", "상담 내용과 다음 연락 일정을 놓치지 않습니다."],
  ["04", "회사 업무까지 연결", "인사·공지·경리 자료를 같은 주소에서 확인합니다."],
];

const faqs = [
  ["기존 홈페이지가 있어도 가능한가요?", "가능합니다. 기존 주소와 메일 사용 현황을 확인한 뒤 이전 또는 연결 방식을 제안합니다."],
  ["직원이 적어도 필요한가요?", "직원 수가 적을수록 한 사람이 여러 일을 맡기 때문에 문의와 고객 이력을 한곳에 모으는 효과가 큽니다."],
  ["모바일에서도 볼 수 있나요?", "네. 고객 화면과 주요 관리자 화면은 모바일에서도 확인하기 쉽게 구성합니다."],
];

export default function HanjusoOfficePage() {
  return (
    <>
      <PageHero
        eyebrow="한주소오피스"
        title="홈페이지·메일·영업관리를 한 주소에서"
        description="고객이 찾는 주소와 직원이 일하는 공간을 연결합니다. 문의 접수부터 상담 이력, 인사와 회계·경리까지 회사에서 자주 쓰는 중요한 기능을 한곳에서 정리하세요."
      >
        <div className="hero-actions">
          <Link className="btn btn-primary" style={{ color: "#ffffff" }} href="/contact">무료 상담 신청</Link>
          <a className="btn btn-secondary" style={{ color: "#123a7a" }} href="#products">상품 카드 보기</a>
        </div>
      </PageHero>

      <section className="section" id="products">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">상품 구성</p>
            <h2>회사에서 많이 쓰는 중요한 기능부터 골랐습니다</h2>
            <p>어려운 영어 이름 대신, 매일 쓰는 업무 이름으로 정리했습니다. 필요한 기능만 골라 시작할 수 있습니다.</p>
          </div>
          <div className="card-grid">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <ul>
                  {feature.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">예시 후기</p>
            <h2>사용 장면을 예시로 보여드립니다</h2>
            <p>아래 카드는 실제 사용 후기가 아닌 예시 후기입니다. 별점도 예시로 표시했습니다.</p>
          </div>
          <div aria-label="예시 후기 카드 목록" style={{ display: "flex", gap: "16px", overflowX: "auto", paddingBottom: "16px", scrollSnapType: "x mandatory" }}>
            {exampleReviews.map((review, index) => (
              <article className="card" key={review} style={{ flex: "0 0 min(80vw, 320px)", scrollSnapAlign: "start" }}>
                <p className="eyebrow">예시 후기 {index + 1}</p>
                <p aria-label="별점 예시 5점 만점에 5점" style={{ color: "#b45309", fontWeight: 800 }}>★★★★★ 별점 예시</p>
                <p>{review}</p>
                <p>실제 고객 후기가 아닌 예시 문구입니다.</p>
              </article>
            ))}
          </div>
          <p>카드를 옆으로 밀어 예시 후기 5개를 확인할 수 있습니다.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">업무 흐름</p>
            <h2>문의가 들어온 뒤의 일이 끊기지 않습니다</h2>
          </div>
          <div className="flow-grid">
            {flow.map(([num, title, desc]) => (
              <article className="flow-card" key={num}>
                <span>{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container narrow">
          <div className="section-head">
            <p className="eyebrow">자주 묻는 질문</p>
            <h2>궁금한 점을 먼저 확인하세요</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p className="contact-note">상담 전화: <a href={`tel:${site.phone}`}>{site.phone}</a></p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
