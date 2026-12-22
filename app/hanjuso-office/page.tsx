import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "../components/SectionTitle";
import { company } from "../lib/site";

export const metadata: Metadata = {
  title: "한주소오피스 | 홈페이지·메일·영업관리를 한 주소에서",
  description: "홈페이지, 회사 메일, 영업관리, 인사, 커뮤니티, 회계·경리를 한 주소에서 운영하세요. 한주소오피스는 작은 회사가 반복 업무를 줄이고 고객 응대를 빠르게 하도록 돕습니다.",
};

const painPoints = [
  ["홈페이지와 메일이 따로", "고객이 남긴 문의가 어디로 들어오는지 헷갈립니다."],
  ["엑셀로만 관리하는 고객", "누가 언제 연락했는지, 다음 약속이 무엇인지 놓치기 쉽습니다."],
  ["직원마다 다른 기록", "담당자가 바뀌면 상담 이력과 파일 위치를 다시 찾아야 합니다."],
  ["흩어진 회사 업무", "인사, 공지, 경비와 매출 기록이 여러 곳에 나뉘어 확인이 늦어집니다."],
];

const products = [
  {
    icon: "🏠",
    title: "홈페이지",
    desc: "고객이 회사를 찾고 바로 문의할 수 있는 대표 주소입니다.",
    features: ["회사·상품 소개", "문의·예약 접수", "모바일 화면 최적화"],
  },
  {
    icon: "✉️",
    title: "회사 메일",
    desc: "회사 주소로 메일을 주고받아 신뢰감 있게 응대합니다.",
    features: ["직원별 메일 계정", "문의 메일 확인", "중요 메일 보관"],
  },
  {
    icon: "🤝",
    title: "영업·고객 관리",
    desc: "상담부터 계약까지 고객 이력을 한곳에서 이어 봅니다.",
    features: ["고객·상담 이력", "다음 연락 일정", "견적·계약 진행 상태"],
  },
  {
    icon: "🧑‍💼",
    title: "인사 시스템",
    desc: "직원 정보와 근태·휴가를 한곳에서 관리해 인사 업무를 줄입니다.",
    features: ["직원 명부와 조직도", "출퇴근·휴가 신청과 승인", "급여 자료와 인사 서류 관리"],
  },
  {
    icon: "💬",
    title: "커뮤니티",
    desc: "공지와 업무 공유를 한 공간에서 확인해 소통이 빨라집니다.",
    features: ["회사 공지와 게시판", "부서·프로젝트별 공유", "자료실과 댓글·알림"],
  },
  {
    icon: "🧾",
    title: "회계·경리 시스템",
    desc: "매출·지출과 증빙을 정리해 돈의 흐름을 놓치지 않습니다.",
    features: ["매출·매입과 입출금 관리", "경비·영수증 증빙 보관", "세금계산서와 월별 정산 확인"],
  },
];

const exampleReviews = [
  "문의가 들어오면 바로 확인할 수 있어 응대가 빨라지는 모습을 보여주는 예시입니다.",
  "고객 상담 이력을 한곳에서 이어 보는 사용 장면을 설명하는 예시입니다.",
  "직원 휴가 신청과 승인을 한곳에서 처리하는 장면을 보여주는 예시입니다.",
  "공지와 자료를 커뮤니티에서 공유하는 사용 장면을 설명하는 예시입니다.",
  "매출과 경비 증빙을 정리해 월말 확인이 쉬워지는 장면을 보여주는 예시입니다.",
];

const steps = [
  ["상담", "현재 쓰는 홈페이지, 메일, 고객관리 방식을 확인합니다."],
  ["구성 제안", "필요한 기능만 골라 초기 구성과 운영 방식을 제안합니다."],
  ["세팅", "도메인, 메일, 기본 화면과 관리자 계정을 준비합니다."],
  ["운영 시작", "직원 사용법을 안내하고 문의 응대 흐름을 점검합니다."],
];

const faqs = [
  ["기존 홈페이지가 있어도 가능한가요?", "가능합니다. 기존 주소와 메일 사용 현황을 확인한 뒤 이전 또는 연결 방식을 제안합니다."],
  ["직원이 적어도 필요한가요?", "직원 수가 적을수록 한 사람이 여러 일을 맡기 때문에 문의와 고객 이력을 한곳에 모으는 효과가 큽니다."],
  ["모바일에서도 볼 수 있나요?", "네. 고객 화면과 주요 관리자 화면은 모바일에서도 확인하기 쉽게 구성합니다."],
];

export default function HanjusoOfficePage() {
  return (
    <main>
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
          <div>
            <p className="mb-3 text-sm font-bold tracking-wide text-blue-700">한주소오피스</p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl">홈페이지, 메일, 영업관리를 한 주소에서</h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">고객이 찾는 주소와 직원이 일하는 공간을 연결합니다. 문의 접수부터 상담 이력, 인사와 회계·경리까지 회사에서 자주 쓰는 중요한 기능을 한곳에서 정리하세요.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" style={{ color: "#ffffff" }} className="rounded-full bg-blue-700 px-6 py-3 font-bold shadow-sm hover:bg-blue-800">무료 상담 신청</Link>
              <a href="#products" style={{ color: "#1e3a8a" }} className="rounded-full border border-blue-200 bg-white px-6 py-3 font-bold hover:bg-blue-50">상품 카드 보기</a>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-blue-700">한눈에 보기</p>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>✓ 고객 문의가 들어오는 대표 홈페이지</li>
              <li>✓ 회사 주소로 쓰는 업무 메일</li>
              <li>✓ 상담 이력과 다음 약속을 남기는 영업관리</li>
              <li>✓ 인사·커뮤니티·회계·경리까지 이어지는 회사 업무</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="왜 필요한가요" title="작은 회사일수록 흩어진 업무가 시간을 잡아먹습니다" description="홈페이지, 메일, 고객 기록, 인사와 경리 자료가 나뉘어 있으면 확인하는 데만 시간이 듭니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {painPoints.map(([title, desc]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-950">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <SectionTitle eyebrow="상품 구성" title="회사에서 많이 쓰는 중요한 기능부터 골랐습니다" description="어려운 영어 이름 대신, 매일 쓰는 업무 이름으로 정리했습니다. 필요한 기능만 골라 시작할 수 있습니다." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.title} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div aria-hidden="true" className="text-3xl">{product.icon}</div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-950">{product.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{product.desc}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                  {product.features.map((feature) => <li key={feature}>✓ {feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="예시 후기" title="사용 장면을 예시로 보여드립니다" description="아래 카드는 실제 사용 후기가 아닌 예시 후기입니다. 별점도 예시로 표시했습니다." />
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" aria-label="예시 후기 카드 목록">
          {exampleReviews.map((review, index) => (
            <article key={review} className="w-72 shrink-0 snap-start rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm sm:w-80">
              <p className="inline-block rounded-full bg-white px-3 py-1 text-xs font-extrabold text-amber-800">예시 후기 {index + 1}</p>
              <p className="mt-4 text-lg tracking-wide text-amber-500" aria-label="별점 예시 5점 만점에 5점">★★★★★ <span className="text-sm font-bold text-amber-800">별점 예시</span></p>
              <p className="mt-3 leading-7 text-slate-700">{review}</p>
              <p className="mt-4 text-sm font-semibold text-slate-500">실제 고객 후기가 아닌 예시 문구입니다.</p>
            </article>
          ))}
        </div>
        <p className="text-sm font-semibold text-slate-500">카드를 옆으로 밀어 예시 후기 5개를 확인할 수 있습니다.</p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <SectionTitle eyebrow="시작 방법" title="상담부터 운영 시작까지" description="지금 쓰는 방식에서 크게 벗어나지 않게, 필요한 순서대로 준비합니다." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, desc], index) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-extrabold text-blue-700">{index + 1}단계</p>
                <h3 className="mt-2 font-bold text-slate-950">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="자주 묻는 질문" title="궁금한 점을 먼저 확인하세요" />
        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <article key={question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-950">{question}</h3>
              <p className="mt-2 leading-7 text-slate-600">{answer}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-blue-700 p-8 text-center shadow-sm">
          <h2 className="text-2xl font-extrabold" style={{ color: "#ffffff" }}>우리 회사에 맞는 구성인지 상담해 보세요</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7" style={{ color: "#dbeafe" }}>현재 홈페이지와 메일, 고객관리 방식을 알려주시면 필요한 기능만 골라 제안합니다.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/contact" style={{ color: "#1e3a8a" }} className="rounded-full bg-white px-6 py-3 font-bold hover:bg-blue-50">상담 신청하기</Link>
            <a href={`tel:${company.phone}`} style={{ color: "#ffffff" }} className="rounded-full border border-white px-6 py-3 font-bold hover:bg-blue-800">{company.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
