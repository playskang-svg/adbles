import type { Metadata } from "next";
import { Brand, PortalNav, SiteFooter } from "../components/SiteChrome";
import { MobileMenu } from "../components/MobileMenu";

export const metadata: Metadata = {
  title: "한주소오피스 | 손님이 들어오는 문과 회사가 일하는 방, 같은 주소에",
  description:
    "홈페이지 따로, 메일 따로, 영업 따로 하지 마세요. 손님이 남긴 문의가 상담·계약까지 이어지도록 홈페이지 안에 회사를 엽니다. 웹사이트 기본형 월 29,900원부터, 개발비 0원.",
  alternates: { canonical: "/hanjuso-office" },
  openGraph: {
    title: "한주소오피스 | 손님이 들어오는 문과 회사가 일하는 방, 같은 주소에",
    description:
      "홈페이지 따로, 메일 따로, 영업 따로 하지 마세요. 손님이 남긴 문의가 상담·계약까지 이어지도록 홈페이지 안에 회사를 엽니다.",
    url: "/hanjuso-office",
    type: "website",
    images: [
      {
        url: "/hanjuso-office/og.jpg?v=20261223-real",
        width: 1200,
        height: 630,
        alt: "한주소오피스 — 손님이 들어오는 문과 회사가 일하는 방, 같은 주소에",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "한주소오피스 | 손님이 들어오는 문과 회사가 일하는 방, 같은 주소에",
    description:
      "흩어진 메일·엑셀·메신저를 한 주소로. 일이 느린 게 아니라, 같은 일을 두 번 하고 있습니다.",
    images: ["/hanjuso-office/og.jpg?v=20261223-real"],
  },
};

const features = [
  {
    icon: "🏠",
    title: "회사 홈페이지",
    desc: "회사 소개, 상품·서비스, 문의 폼을 갖춘 공식 웹사이트를 만듭니다.",
    points: ["모바일 최적화", "문의·예약 접수", "검색 노출 기본 설정"],
    example: ["새 문의 3건이 접수됐습니다", "견적 문의 — 담당자 배정 완료", "예약 문의 — 내일 오전 회신 예정"],
  },
  {
    icon: "✉️",
    title: "회사 메일",
    desc: "회사 도메인으로 메일을 주고받아 신뢰감 있는 응대를 합니다.",
    points: ["직원별 계정", "스팸 필터", "모바일 메일 연동"],
    example: ["대표@회사주소 — 받은편지함", "영업팀 공용 메일함 공유", "휴대폰에서도 같은 메일 확인"],
  },
  {
    icon: "🤝",
    title: "영업·고객 관리",
    desc: "문의 고객, 상담 이력, 견적과 계약 진행을 한곳에서 봅니다.",
    points: ["고객 상담 이력", "다음 연락 일정", "담당자 배정"],
    example: ["김○○ 고객 — 견적 발송, 회신 대기", "다음 연락: 금요일 오전", "담당자가 바뀌어도 상담 기록 유지"],
  },
  {
    icon: "🧑‍💼",
    title: "인사 시스템",
    desc: "직원 정보와 근태·휴가를 한곳에서 관리해 인사 업무를 줄입니다.",
    points: ["직원 명부와 조직도", "출퇴근·휴가 신청과 승인", "급여 자료와 인사 서류 관리"],
    example: ["연차 신청 1건 — 승인 대기", "오늘 출근 현황 한눈에 확인", "직원 서류는 사람별로 보관"],
  },
  {
    icon: "💬",
    title: "커뮤니티",
    desc: "공지와 업무 공유를 한 공간에서 확인해 소통이 빨라집니다.",
    points: ["회사 공지와 게시판", "부서·프로젝트별 공유", "자료실과 댓글·알림"],
    example: ["공지: 이번 주 일정 안내", "자료실에 양식 파일 공유", "댓글로 바로 확인·답변"],
  },
  {
    icon: "🧾",
    title: "회계·경리 시스템",
    desc: "매출·지출과 증빙을 정리해 돈의 흐름을 놓치지 않습니다.",
    points: ["매출·매입과 입출금 관리", "경비·영수증 증빙 보관", "세금계산서와 월별 정산 확인"],
    example: ["이번 달 매출·지출 합계 확인", "영수증 사진 첨부해 보관", "월말 정산 자료 한 번에 정리"],
  },
];

const usageScenes = [
  { title: "문의가 왔는데, 아무도 모릅니다", flow: "묻힌 문의 → 바로 닿는 문의", desc: "홈페이지 문의가 개인 메일함에 묻히면 답장은 늦어지고 기회는 조용히 사라집니다. 한주소에서는 문의가 들어오는 순간 담당자에게 닿고, 답장까지 같은 자리에 남습니다." },
  { title: "담당자가 바뀌면, 고객이 처음부터 다시 설명합니다", flow: "기억에 맡긴 상담 → 이어받는 상담", desc: "어제 무슨 약속을 했는지 한 사람의 기억에만 있으면 회사는 매번 처음부터 시작합니다. 상담을 고객의 자리에 남기면 다음 담당자도 끊긴 곳 없이 이어받습니다." },
  { title: "휴가는 신청했는데, 팀 일정은 따로 놉니다", flow: "말로 오간 휴가 → 한눈에 보이는 일정", desc: "신청은 메신저로, 승인은 말로, 일정은 각자 적으면 겹치는 휴가는 당일에야 드러납니다. 신청과 승인을 한 주소에 남기면 팀의 빈자리까지 미리 보입니다." },
  { title: "공지는 했는데, 찾으려면 단톡방을 뒤집니다", flow: "흘러간 공지 → 남는 공지", desc: "중요한 자료가 대화 속에 묻히면 공지는 했어도 일은 멈춥니다. 공지와 자료를 회사의 주소에 남기면 필요한 사람이 묻지 않고 바로 찾아 씁니다." },
  { title: "월말만 되면 영수증 찾느라 하루가 갑니다", flow: "흩어진 증빙 → 모이는 정산", desc: "매출은 여기, 경비는 저기, 증빙은 서랍 속에 있으면 정산은 늘 뒤늦은 추적이 됩니다. 한 달의 흐름을 같은 주소에 모아 두면 월말은 찾는 일이 아니라 확인하는 일이 됩니다." },
];

const prices = [
  {
    name: "웹사이트 기본형",
    price: "월 29,900원",
    sub: "연간 결제 시 연 304,980원 (15% 할인)",
    points: ["회사 홈페이지 제작·운영", "개발비 0원", "문의 접수와 기본 관리 포함"],
  },
  {
    name: "웹사이트 프리미엄",
    price: "월 79,000원",
    sub: "연간 결제 시 연 805,800원 (15% 할인)",
    points: ["기본형 기능에 확장 구성", "개발비 0원", "회사 규모와 기능에 맞춰 상담 후 제안"],
  },
  {
    name: "AI 업무자동화 진단",
    price: "199,000원",
    sub: "본 구축 진행 시 진단비 차감",
    points: ["반복 업무 자동화 가능 범위 진단", "어디부터 줄일지 우선순위 정리", "구축 여부는 진단 후 결정"],
  },
];

const steps = [
  { title: "상담", desc: "현재 쓰는 홈페이지, 메일, 고객관리 방식을 확인합니다." },
  { title: "구성 제안", desc: "필요한 기능만 골라 초기 구성과 운영 방식을 제안합니다." },
  { title: "세팅", desc: "도메인, 메일, 기본 화면과 관리자 계정을 준비합니다." },
  { title: "운영 시작", desc: "직원 사용법을 안내하고 문의 응대 흐름을 점검합니다." },
];

const faqs = [
  {
    q: "도입 비용과 기간은 어떻게 되나요?",
    a: "웹사이트 기본형은 월 29,900원(연 304,980원), 프리미엄은 월 79,000원(연 805,800원)이며 개발비는 0원입니다. AI 업무자동화 진단은 199,000원이고 본 구축을 진행하면 진단비를 차감합니다. 도입 기간은 고르는 기능과 준비된 자료에 따라 달라지므로, 상담에서 현재 상황을 확인한 뒤 구성과 함께 안내드립니다.",
  },
  {
    q: "기존 엑셀·고객 데이터를 옮길 수 있나요?",
    a: "기존에 쓰던 엑셀 고객 명단이나 상담 기록은 상담 때 파일 형태와 항목을 확인한 뒤 이전 가능 범위와 방법을 안내드립니다. 항목이 제각각인 자료는 정리 과정이 필요할 수 있어, 무조건 전부 옮긴다고 약속하지 않고 확인 후 가능한 범위를 먼저 알려드립니다.",
  },
  {
    q: "기존 홈페이지가 있어도 가능한가요?",
    a: "가능합니다. 기존 주소와 메일 사용 현황을 확인한 뒤 이전 또는 연결 방식을 제안합니다.",
  },
  {
    q: "직원이 적어도 필요한가요?",
    a: "직원 수가 적을수록 한 사람이 여러 일을 맡기 때문에 문의와 고객 이력을 한곳에 모으는 효과가 큽니다.",
  },
  {
    q: "모바일에서도 볼 수 있나요?",
    a: "네. 고객 화면과 주요 관리자 화면은 모바일에서도 확인하기 쉽게 구성합니다.",
  },
];

export default function HanjusoOfficePage() {
  return (
    <>
      <div className="inner-brand-row sticky-bar">
        <Brand variant="header" />
        <PortalNav className="inner-portal-nav" />
        <MobileMenu />
      </div>
      <main style={{ fontFamily: "system-ui, -apple-system, 'Malgun Gothic', sans-serif", color: "#0f172a", background: "#ffffff" }}>
        <style>{`
          .hj-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:center;max-width:1080px;margin:0 auto}
          .hj-video{position:relative;aspect-ratio:16/9;margin:0;width:100%;border-radius:16px;overflow:hidden;background:#0f172a}
          .hj-video img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
          .hj-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
          .hj-scenes{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:28px}
          .hj-card details{margin-top:16px;border-top:1px solid #f1f5f9;padding-top:14px}
          .hj-card summary{cursor:pointer;font-weight:800;color:#1d4ed8;list-style:none}
          .hj-card summary::-webkit-details-marker{display:none}
          .hj-card summary::after{content:" ▾"}
          .hj-card details[open] summary::after{content:" ▴"}
          .hj-mock{margin-top:12px;border:1px solid #e2e8f0;border-radius:14px;background:#f8fafc;padding:14px}
          .hj-mock-bar{display:flex;gap:6px;margin-bottom:12px}
          .hj-mock-bar span{width:10px;height:10px;border-radius:50%;background:#cbd5e1}
          .hj-mock-row{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-top:8px;font-size:14px;font-weight:600;color:#334155}
          @media (max-width:860px){.hj-hero{grid-template-columns:1fr}}
        `}</style>

        <section style={{ background: "#f8fafc", padding: "56px 20px 64px" }}>
          <div className="hj-hero">
            <div>
              <p style={{ color: "#2563eb", fontWeight: 700, marginBottom: 12 }}>한주소오피스 · 홈페이지 안의 회사</p>
              <h1 style={{ fontSize: 42, lineHeight: 1.2, margin: "0 0 16px" }}>
                손님이 들어오는 문과 회사가 일하는 방, 같은 주소에 엽니다
              </h1>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: "#334155" }}>
                홈페이지는 간판으로 끝나면 안 됩니다. 손님이 남긴 문의가 개인 메일함에 묻히지 않고 담당자에게 바로 닿고, 상담과 계약까지 같은 자리에 남아야 매출로 이어집니다. 한주소오피스는 홈페이지 안에 메일·영업관리·인사·회계를 붙여, 대표가 없어도 누가 맡았는지 보이는 회사를 만듭니다.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#1e3a8a", fontWeight: 700 }}>
                웹사이트 기본형 월 29,900원부터 · 개발비 0원
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <a href="/hanjuso-office/apply" style={{ background: "#1d4ed8", color: "#ffffff", padding: "13px 24px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>
                  우리 회사, 어디서 새는지 점검받기
                </a>
                <a href="#pricing" style={{ background: "#ffffff", color: "#1e3a8a", border: "1px solid #bfdbfe", padding: "13px 24px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>
                  가격 기준 보기
                </a>
              </div>
            </div>
            <figure className="hj-video">
              <img src="https://i.ytimg.com/vi/eTS7IhDkrcQ/hqdefault.jpg" alt="한주소오피스 소개 영상 썸네일" loading="eager" />
              <iframe
                src="https://www.youtube-nocookie.com/embed/eTS7IhDkrcQ?autoplay=1&mute=1&playsinline=1&rel=0"
                title="한주소오피스 소개 영상"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </figure>
          </div>
        </section>


        <section style={{ padding: "64px 20px 8px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p style={{ color: "#2563eb", fontWeight: 800 }}>왜 따로 만들면 새는가</p>
            <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>고객이 사는 건 홈페이지가 아니라, 끊기지 않는 길입니다</h2>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              간판은 만들었는데 문의 받을 그릇이 없으면 첫 손님부터 놓칩니다. 상담이 담당자 머릿속에만 있으면 사람이 바뀔 때 고객이 처음부터 다시 설명합니다. 공지와 정산이 단톡방과 엑셀에 흩어져 있으면 대표가 없을 때 일이 멈춥니다. 다른 방식은 손님 보는 홈페이지와 직원 쓰는 도구가 별도 주소로 갈라지지만, 한주소는 홈페이지 안에 회사를 붙입니다. 쓰던 노션 템플릿의 일하는 방식도 상담에서 범위를 확인한 뒤 ERP로 옮겨 구현할 수 있습니다.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginTop: 28 }}>
              {[
                { t: "1. 문 여는 패키지", d: "홈페이지 + 회사 메일 + 문의 접수. 손님이 들어오고, 문의가 담당자에게 바로 닿는 상태까지 엽니다." },
                { t: "2. 영업 패키지", d: "고객·상담·견적·계약 기록을 붙입니다. 문의가 사라지지 않고 매출로 이어지는 길을 만듭니다." },
                { t: "3. 운영 패키지", d: "인사·공지·회계·경리까지 붙입니다. 대표가 자리를 비워도 누가 맡았는지 보이는 회사로 굴러갑니다." },
              ].map((x) => (
                <article key={x.t} style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 24, background: "#ffffff" }}>
                  <h3 style={{ fontSize: 20, margin: "0 0 8px" }}>{x.t}</h3>
                  <p style={{ color: "#475569", lineHeight: 1.7, margin: 0 }}>{x.d}</p>
                </article>
              ))}
            </div>
            <p style={{ color: "#64748b", lineHeight: 1.7, marginTop: 20 }}>
              어디서 새는지 모르겠다면 AI 업무자동화 진단 199,000원부터 시작하세요. 본 구축을 진행하면 진단비는 차감됩니다. 매출을 보장한다고 말하지 않습니다. 대신 문의가 사라지지 않고, 상담이 끊기지 않는 구조를 만듭니다.
            </p>
          </div>
        </section>

        <section id="efficiency" style={{ padding: "64px 20px 8px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p style={{ color: "#2563eb", fontWeight: 800 }}>업무 효율</p>
            <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>일이 느린 게 아니라, 같은 일을 두 번 하고 있습니다</h2>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              문의 내용을 메일에서 엑셀로 다시 옮기고, 공지를 찾으려 단톡방을 뒤지고, 담당자가 누구인지 전화로 확인합니다. 한주소는 흩어진 일을 한 주소에 모아, 다시 입력하고 다시 묻는 시간을 줄입니다.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 28 }}>
              {[
                { t: "다시 입력하지 않습니다", d: "문의가 들어오면 고객 정보가 그대로 상담 기록으로 이어집니다. 메일에서 엑셀로, 엑셀에서 메신저로 같은 내용을 옮겨 적지 않습니다." },
                { t: "찾는 시간이 줄어듭니다", d: "메일·공지·업무가 한 주소에 있으니 필요한 자료를 묻지 않고 바로 찾습니다. 전달이 누락됐는지도 같은 자리에서 확인합니다." },
                { t: "확인 전화가 줄어듭니다", d: "대표가 자리를 비워도 누가 맡았는지, 어디까지 됐는지 보입니다. 진행 상황을 묻는 전화와 답장을 기다리는 시간이 줄어듭니다." },
                { t: "인수인계가 쉬워집니다", d: "엑셀·메신저·메일로 흩어진 일을 한곳에서 봅니다. 담당자가 바뀌어도 기록이 회사에 남아 처음부터 다시 설명하지 않습니다." },
              ].map((x) => (
                <article key={x.t} style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 24, background: "#f8fafc" }}>
                  <h3 style={{ fontSize: 19, margin: "0 0 8px" }}>{x.t}</h3>
                  <p style={{ color: "#475569", lineHeight: 1.7, margin: 0 }}>{x.d}</p>
                </article>
              ))}
            </div>
            <p style={{ color: "#64748b", lineHeight: 1.7, marginTop: 20 }}>
              어디서 시간이 새는지부터 보고 싶다면 AI 업무자동화 진단 199,000원으로 점검하세요. 반복 입력과 확인이 많은 곳부터 우선순위를 정해 드립니다. 본 구축을 진행하면 진단비는 차감됩니다.
            </p>
          </div>
        </section>

        <section id="products" style={{ padding: "64px 20px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p style={{ color: "#2563eb", fontWeight: 700 }}>상품 구성</p>
            <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>회사에서 많이 쓰는 중요한 기능부터 골랐습니다</h2>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              어려운 영어 이름 대신, 매일 쓰는 업무 이름으로 정리했습니다. 필요한 기능만 골라 시작할 수 있습니다. 카드를 눌러 사용 예시를 확인해 보세요.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginTop: 28 }}>
              {features.map((feature) => (
                <article key={feature.title} className="hj-card" style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 24, background: "#ffffff", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)" }}>
                  <div aria-hidden="true" style={{ fontSize: 30 }}>{feature.icon}</div>
                  <h3 style={{ fontSize: 21, margin: "14px 0 8px" }}>{feature.title}</h3>
                  <p style={{ color: "#475569", lineHeight: 1.7, margin: 0 }}>{feature.desc}</p>
                  <ul style={{ margin: "16px 0 0", padding: "16px 0 0 18px", borderTop: "1px solid #f1f5f9", color: "#1e293b", fontWeight: 600, lineHeight: 1.9 }}>
                    {feature.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <details>
                    <summary>{feature.title} 사용 예시 보기</summary>
                    <div className="hj-mock" aria-label={`${feature.title} 화면 예시`}>
                      <div className="hj-mock-bar" aria-hidden="true"><span /><span /><span /></div>
                      {feature.example.map((row) => (
                        <div key={row} className="hj-mock-row">{row}</div>
                      ))}
                      <p style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, margin: "10px 0 0" }}>이해하기 쉽게 만든 화면 예시입니다. 실제 구성은 상담 후 회사에 맞게 정합니다.</p>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" style={{ background: "#f8fafc", padding: "64px 20px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p style={{ color: "#2563eb", fontWeight: 800 }}>가격 기준</p>
            <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>비용 기준부터 분명하게 알려드립니다</h2>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              개발비는 0원입니다. 필요한 기능만 골라 시작하고, 최종 구성은 상담에서 현재 상황을 확인한 뒤 제안합니다.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginTop: 28 }}>
              {prices.map((price) => (
                <article key={price.name} style={{ border: "1px solid #e2e8f0", borderRadius: 20, padding: 24, background: "#ffffff" }}>
                  <h3 style={{ fontSize: 19, margin: "0 0 8px" }}>{price.name}</h3>
                  <p style={{ fontSize: 28, fontWeight: 800, color: "#1d4ed8", margin: "0 0 6px" }}>{price.price}</p>
                  <p style={{ color: "#64748b", fontWeight: 600, margin: "0 0 14px" }}>{price.sub}</p>
                  <ul style={{ margin: 0, paddingLeft: 18, color: "#334155", fontWeight: 600, lineHeight: 1.9 }}>
                    {price.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              <a href="/hanjuso-office/apply" style={{ display: "inline-block", background: "#1d4ed8", color: "#ffffff", padding: "13px 24px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>
                우리 회사 구성 상담하기
              </a>
            </p>
          </div>
        </section>

        <section style={{ background: "#eff6ff", padding: "64px 20px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p style={{ color: "#2563eb", fontWeight: 800 }}>사용 장면</p>
            <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>일은 흩어져 있는데, 회사는 왜 한곳에 모이지 않을까요?</h2>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              홈페이지는 따로, 문의는 개인 메일함에, 상담은 누군가의 기억에, 공지는 단톡방에, 정산은 엑셀에 있습니다. 문제는 사람이 아니라, 회사의 일이 서로 다른 주소에 살고 있다는 것입니다. 한주소오피스는 흩어진 일을 한 주소로 불러 모아 누가 맡아도 같은 흐름으로 이어지게 합니다.
            </p>
            <div className="hj-scenes" aria-label="사용 장면 카드 목록">
              {usageScenes.map((scene, index) => (
                <article key={scene.title} style={{ border: "1px solid #bfdbfe", borderRadius: 20, padding: 24, background: "#ffffff" }}>
                  <p style={{ display: "inline-block", background: "#dbeafe", color: "#1d4ed8", borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 800, margin: 0 }}>
                    장면 {index + 1}
                  </p>
                  <p style={{ fontSize: 20, fontWeight: 800, margin: "14px 0 8px" }}>{scene.title}</p>
                  <p style={{ color: "#334155", lineHeight: 1.7 }}>{scene.desc}</p>
                  <p style={{ color: "#64748b", fontSize: 14, fontWeight: 600 }}>{scene.flow}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section style={{ background: "#f8fafc", padding: "64px 20px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <h2 style={{ fontSize: 32, marginTop: 0 }}>시작 방법</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {steps.map((step, index) => (
                <article key={step.title} style={{ background: "#fff", borderRadius: 16, padding: 22 }}>
                  <strong style={{ color: "#2563eb" }}>{index + 1}단계</strong>
                  <h3>{step.title}</h3>
                  <p style={{ color: "#475569", lineHeight: 1.7 }}>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "64px 20px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <h2 style={{ fontSize: 32, marginTop: 0 }}>자주 묻는 질문</h2>
            {faqs.map((faq) => (
              <article key={faq.q} style={{ borderBottom: "1px solid #e2e8f0", padding: "18px 0" }}>
                <h3 style={{ margin: "0 0 8px" }}>{faq.q}</h3>
                <p style={{ color: "#475569", lineHeight: 1.7, margin: 0 }}>{faq.a}</p>
              </article>
            ))}
            <div style={{ background: "#1d4ed8", borderRadius: 24, padding: 32, marginTop: 36, textAlign: "center" }}>
              <h2 style={{ color: "#ffffff", marginTop: 0 }}>우리 회사에 맞는 구성인지 상담해 보세요</h2>
              <p style={{ color: "#dbeafe", lineHeight: 1.7 }}>
                현재 홈페이지와 메일, 고객관리 방식을 알려주시면 필요한 기능만 골라 제안합니다. 웹사이트 기본형 월 29,900원부터, 개발비 0원입니다.
              </p>
              <a href="/hanjuso-office/apply" style={{ display: "inline-block", background: "#ffffff", color: "#1e3a8a", padding: "13px 24px", borderRadius: 999, fontWeight: 800, textDecoration: "none", marginTop: 8 }}>
                상담 신청하기
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
