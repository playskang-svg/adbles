import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한주소오피스 | 홈페이지·메일·영업관리를 한 주소에서 | 애드블스",
  description:
    "홈페이지, 회사 메일, 영업관리, 인사 시스템, 커뮤니티, 회계·경리 시스템을 한 주소에서 운영하세요. 한주소오피스는 작은 회사가 반복 업무를 줄이고 고객 응대를 빠르게 하도록 돕습니다.",
};

const features = [
  {
    icon: "🏠",
    title: "회사 홈페이지",
    desc: "회사 소개, 상품·서비스, 문의 폼을 갖춘 공식 웹사이트를 만듭니다.",
    points: ["모바일 최적화", "문의·예약 접수", "검색 노출 기본 설정"],
  },
  {
    icon: "✉️",
    title: "회사 메일",
    desc: "회사 도메인으로 메일을 주고받아 신뢰감 있는 응대를 합니다.",
    points: ["직원별 계정", "스팸 필터", "모바일 메일 연동"],
  },
  {
    icon: "🤝",
    title: "영업·고객 관리",
    desc: "문의 고객, 상담 이력, 견적과 계약 진행을 한곳에서 봅니다.",
    points: ["고객 상담 이력", "다음 연락 일정", "담당자 배정"],
  },
  {
    icon: "🧑‍💼",
    title: "인사 시스템",
    desc: "직원 정보와 근태·휴가를 한곳에서 관리해 인사 업무를 줄입니다.",
    points: ["직원 명부와 조직도", "출퇴근·휴가 신청과 승인", "급여 자료와 인사 서류 관리"],
  },
  {
    icon: "💬",
    title: "커뮤니티",
    desc: "공지와 업무 공유를 한 공간에서 확인해 소통이 빨라집니다.",
    points: ["회사 공지와 게시판", "부서·프로젝트별 공유", "자료실과 댓글·알림"],
  },
  {
    icon: "🧾",
    title: "회계·경리 시스템",
    desc: "매출·지출과 증빙을 정리해 돈의 흐름을 놓치지 않습니다.",
    points: ["매출·매입과 입출금 관리", "경비·영수증 증빙 보관", "세금계산서와 월별 정산 확인"],
  },
];

const usageScenes = [
  { title: "문의가 왔는데, 아무도 모릅니다", flow: "묻힌 문의 → 바로 닿는 문의", desc: "홈페이지 문의가 개인 메일함에 묻히면 답장은 늦어지고 기회는 조용히 사라집니다. 한주소에서는 문의가 들어오는 순간 담당자에게 닿고, 답장까지 같은 자리에 남습니다." },
  { title: "담당자가 바뀌면, 고객이 처음부터 다시 설명합니다", flow: "기억에 맡긴 상담 → 이어받는 상담", desc: "어제 무슨 약속을 했는지 한 사람의 기억에만 있으면 회사는 매번 처음부터 시작합니다. 상담을 고객의 자리에 남기면 다음 담당자도 끊긴 곳 없이 이어받습니다." },
  { title: "휴가는 신청했는데, 팀 일정은 따로 놉니다", flow: "말로 오간 휴가 → 한눈에 보이는 일정", desc: "신청은 메신저로, 승인은 말로, 일정은 각자 적으면 겹치는 휴가는 당일에야 드러납니다. 신청과 승인을 한 주소에 남기면 팀의 빈자리까지 미리 보입니다." },
  { title: "공지는 했는데, 찾으려면 단톡방을 뒤집니다", flow: "흘러간 공지 → 남는 공지", desc: "중요한 자료가 대화 속에 묻히면 공지는 했어도 일은 멈춥니다. 공지와 자료를 회사의 주소에 남기면 필요한 사람이 묻지 않고 바로 찾아 씁니다." },
  { title: "월말만 되면 영수증 찾느라 하루가 갑니다", flow: "흩어진 증빙 → 모이는 정산", desc: "매출은 여기, 경비는 저기, 증빙은 서랍 속에 있으면 정산은 늘 뒤늦은 추적이 됩니다. 한 달의 흐름을 같은 주소에 모아 두면 월말은 찾는 일이 아니라 확인하는 일이 됩니다." },
];

const steps = [
  { title: "상담", desc: "현재 쓰는 홈페이지, 메일, 고객관리 방식을 확인합니다." },
  { title: "구성 제안", desc: "필요한 기능만 골라 초기 구성과 운영 방식을 제안합니다." },
  { title: "세팅", desc: "도메인, 메일, 기본 화면과 관리자 계정을 준비합니다." },
  { title: "운영 시작", desc: "직원 사용법을 안내하고 문의 응대 흐름을 점검합니다." },
];

const faqs = [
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
    <main style={{ fontFamily: "system-ui, -apple-system, 'Malgun Gothic', sans-serif", color: "#0f172a", background: "#ffffff" }}>       <style>{` #products article,main>section:nth-of-type(3) article,main>section:nth-of-type(4) article{position:relative;overflow:hidden;background-size:cover!important;background-position:center!important;box-shadow:0 14px 30px rgba(15,23,42,.12),inset 0 1px 0 rgba(255,255,255,.9)!important;transform-style:preserve-3d;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s ease,border-color .35s ease;will-change:transform} #products article::before,main>section:nth-of-type(3) article::before,main>section:nth-of-type(4) article::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,rgba(255,255,255,.6),rgba(255,255,255,0) 45%);pointer-events:none} #products article::after,main>section:nth-of-type(3) article::after,main>section:nth-of-type(4) article::after{content:"";position:absolute;top:0;left:-85%;width:55%;height:100%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);transition:left .6s ease;pointer-events:none} #products article:hover,main>section:nth-of-type(3) article:hover,main>section:nth-of-type(4) article:hover{transform:perspective(900px) translateY(-10px) rotateX(3deg) rotateY(-3deg) scale(1.02);box-shadow:0 28px 50px rgba(15,23,42,.22),0 10px 18px rgba(37,99,235,.18)!important;border-color:#93c5fd!important} #products article:hover::after,main>section:nth-of-type(3) article:hover::after,main>section:nth-of-type(4) article:hover::after{left:130%} #products article>div:first-child{transition:transform .35s ease;filter:drop-shadow(0 8px 10px rgba(15,23,42,.25))} #products article:hover>div:first-child{transform:translateZ(30px) scale(1.18) rotate(-4deg)} #products article:nth-child(1){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article:nth-child(2){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article:nth-child(3){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article:nth-child(4){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article:nth-child(5){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article:nth-child(6){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} main>section:nth-of-type(3) article:nth-child(1){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(254,243,199,.80)) !important} main>section:nth-of-type(3) article:nth-child(2){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(254,243,199,.80)) !important} main>section:nth-of-type(3) article:nth-child(3){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(254,243,199,.80)) !important} main>section:nth-of-type(3) article:nth-child(4){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(254,243,199,.80)) !important} main>section:nth-of-type(3) article:nth-child(5){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(254,243,199,.80)) !important} main>section:nth-of-type(4) article:nth-child(1){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} main>section:nth-of-type(4) article:nth-child(2){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} main>section:nth-of-type(4) article:nth-child(3){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} main>section:nth-of-type(4) article:nth-child(4){background-image:linear-gradient(160deg,rgba(255,255,255,.91),rgba(219,234,254,.78)) !important} #products article,main>section:nth-of-type(3) article,main>section:nth-of-type(4) article{color:#0f172a!important;text-shadow:0 1px 0 rgba(255,255,255,.95),0 0 14px rgba(255,255,255,.85)}#products article h3,main>section:nth-of-type(3) article h3,main>section:nth-of-type(4) article h3{color:#020617!important;font-weight:800!important;letter-spacing:-.02em}#products article p,#products article li,main>section:nth-of-type(3) article p,main>section:nth-of-type(4) article p{color:#1e293b!important;font-weight:600!important;line-height:1.75!important}#products article li::marker{color:#1d4ed8}main>section:nth-of-type(4) article strong{color:#1d4ed8!important;font-weight:800!important}@media (prefers-reduced-motion:reduce){#products article,main>section:nth-of-type(3) article,main>section:nth-of-type(4) article{transition:none}#products article:hover,main>section:nth-of-type(3) article:hover,main>section:nth-of-type(4) article:hover{transform:none}}       `}</style>
      <section style={{ background: "#f8fafc", padding: "72px 20px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto",background:"#ffffff" }}>
          <p style={{ color: "#2563eb", fontWeight: 700, marginBottom: 12 }}>한주소오피스</p>
          <h1 style={{ fontSize: 42, lineHeight: 1.2, margin: "0 0 16px" }}>
            홈페이지, 메일, 영업관리를 한 주소에서
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "#334155", maxWidth: 760 }}>
            고객이 찾는 주소와 직원이 일하는 공간을 연결합니다. 문의 접수부터 상담 이력, 인사와 회계·경리까지 회사에서 자주 쓰는 중요한 기능을 한곳에서 정리하세요.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <a
              href="/contact"
              style={{
                background: "#1d4ed8",
                color: "#ffffff",
                padding: "13px 24px",
                borderRadius: 999,
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              무료 상담 신청
            </a>
            <a
              href="#products"
              style={{
                background: "#ffffff",
                color: "#1e3a8a",
                border: "1px solid #bfdbfe",
                padding: "13px 24px",
                borderRadius: 999,
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              상품 카드 보기
            </a>
          </div>
        </div>
      </section>

      <section id="products" style={{ padding: "64px 20px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <figure style={{ aspectRatio: "16 / 9", margin: "0 0 32px", width: "100%" }}><iframe src="https://www.youtube-nocookie.com/embed/eTS7IhDkrcQ?autoplay=1&mute=1&playsinline=1&rel=0" title="한주소오피스 소개 영상" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{ width: "100%", height: "100%", border: 0, display: "block", borderRadius: 16 }} /></figure><p style={{ color: "#2563eb", fontWeight: 700 }}>상품 구성</p>
          <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>회사에서 많이 쓰는 중요한 기능부터 골랐습니다</h2>
          <p style={{ color: "#475569", lineHeight: 1.7 }}>
            어려운 영어 이름 대신, 매일 쓰는 업무 이름으로 정리했습니다. 필요한 기능만 골라 시작할 수 있습니다.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
              marginTop: 28,
            }}
          >
            {features.map((feature) => (
              <article
                key={feature.title}
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: 20,
                  padding: 24,
                  background: "#ffffff",
                  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
                }}
              >
                <div aria-hidden="true" style={{ fontSize: 30 }}>{feature.icon}</div>
                <h3 style={{ fontSize: 21, margin: "14px 0 8px" }}>{feature.title}</h3>
                <p style={{ color: "#475569", lineHeight: 1.7, margin: 0 }}>{feature.desc}</p>
                <ul style={{ margin: "16px 0 0", padding: "16px 0 0 18px", borderTop: "1px solid #f1f5f9", color: "#1e293b", fontWeight: 600, lineHeight: 1.9 }}>
                  {feature.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#eff6ff", padding: "64px 20px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <p style={{ color: "#2563eb", fontWeight: 800 }}>사용 장면</p>
          <h2 style={{ fontSize: 32, margin: "8px 0 12px" }}>일은 흩어져 있는데, 회사는 왜 한곳에 모이지 않을까요?</h2>
          <p style={{ color: "#475569", lineHeight: 1.7 }}>
            홈페이지는 따로, 문의는 개인 메일함에, 상담은 누군가의 기억에, 공지는 단톡방에, 정산은 엑셀에 있습니다. 문제는 사람이 아니라, 회사의 일이 서로 다른 주소에 살고 있다는 것입니다. 한주소오피스는 흩어진 일을 한 주소로 불러 모아 누가 맡아도 같은 흐름으로 이어지게 합니다.
          </p>
          <div
            aria-label="사용 장면 카드 목록"
            style={{
              display: "flex",
              gap: 16,
              overflowX: "auto",
              padding: "8px 2px 18px",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {usageScenes.map((scene, index) => (
              <article
                key={scene.title}
                style={{
                  flex: "0 0 min(82vw, 320px)",
                  scrollSnapAlign: "start",
                  border: "1px solid #bfdbfe",
                  borderRadius: 20,
                  padding: 24,
                  background: "#ffffff",
                }}
              >
                <p style={{ display: "inline-block", background: "#dbeafe", color: "#1d4ed8", borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 800, margin: 0 }}>
                  장면 {index + 1}
                </p>
                <p style={{ fontSize: 20, fontWeight: 800, margin: "14px 0 8px" }}>
                  {scene.title}
                </p>
                <p style={{ color: "#334155", lineHeight: 1.7 }}>{scene.desc}</p>
                <p style={{ color: "#64748b", fontSize: 14, fontWeight: 600 }}>{scene.flow}</p>
              </article>
            ))}
          </div>
          <p style={{ color: "#64748b", fontSize: 14, fontWeight: 600 }}>카드를 옆으로 밀어 사용 장면 카드 5개를 확인할 수 있습니다.</p>
        </div>
      </section>

      <section style={{ background: "#f8fafc", padding: "64px 20px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <h2 style={{ fontSize: 32, marginTop: 0 }}>시작 방법</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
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
              현재 홈페이지와 메일, 고객관리 방식을 알려주시면 필요한 기능만 골라 제안합니다.
            </p>
            <a
              href="/contact"
              style={{
                display: "inline-block",
                background: "#ffffff",
                color: "#1e3a8a",
                padding: "13px 24px",
                borderRadius: 999,
                fontWeight: 800,
                textDecoration: "none",
                marginTop: 8,
              }}
            >
              상담 신청하기
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
