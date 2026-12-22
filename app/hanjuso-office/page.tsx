import type { Metadata } from "next";

const pageUrl = "https://adbles.com/hanjuso-office";
const title = "한주소오피스 | 홈페이지·메일·영업관리를 한 주소에서";
const description =
  "한주소오피스는 홈페이지, 회사 메일, 영업관리를 하나의 주소에서 운영하도록 돕는 애드블스의 소개 서비스입니다. 영상과 카드형 안내로 핵심 기능, 적합한 사업자, 시작 방법과 자주 묻는 질문을 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["한주소오피스", "홈페이지 제작", "회사 메일", "영업관리", "소상공인 홈페이지", "1인 사업자 홈페이지", "SEO", "AEO", "GEO"],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "애드블스",
    locale: "ko_KR",
    type: "website",
    images: [{ url: "https://i.ytimg.com/vi/eTS7IhDkrcQ/hqdefault.jpg", width: 480, height: 360, alt: "한주소 오피스 소개 영상" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://i.ytimg.com/vi/eTS7IhDkrcQ/hqdefault.jpg"] },
  robots: { index: true, follow: true },
};

const features = [
  { icon: "🌐", title: "홈페이지", text: "고객이 검색하고 찾아오는 회사의 대표 주소입니다. 서비스와 강점을 한눈에 읽히는 카드형 구조로 정리합니다." },
  { icon: "✉️", title: "회사 메일", text: "개인 메일과 업무 메일을 구분해 고객 응대의 신뢰도를 높이고, 문의가 흩어지지 않게 관리합니다." },
  { icon: "🗂️", title: "영업관리", text: "문의와 고객 정보를 한 흐름으로 모아 누가, 언제, 무엇을 요청했는지 놓치지 않도록 돕습니다." },
  { icon: "🔎", title: "검색에 읽히는 구조", text: "제목, 메타 설명, 질문형 소제목과 FAQ를 갖춰 검색엔진과 AI 답변 서비스가 내용을 이해하기 쉽게 만듭니다." },
  { icon: "📱", title: "모바일 우선", text: "휴대폰에서도 가로 스크롤 없이 읽히도록 글자 크기, 여백, 영상 비율을 화면 너비에 맞춰 설계합니다." },
  { icon: "🧭", title: "한 주소로 안내", text: "명함, 문자, SNS, 검색 결과에서 같은 주소를 안내하면 고객이 회사를 기억하고 다시 찾기 쉽습니다." },
];

const audiences = [
  "홈페이지, 메일, 고객 관리가 서로 다른 곳에 흩어져 있는 1인 사업자",
  "퇴직 후 창업해 처음부터 신뢰감 있는 온라인 주소가 필요한 대표",
  "전화와 문자 문의는 많지만 고객 정보를 정리할 기준이 없는 소상공인",
  "검색과 AI 답변에서 회사가 정확히 소개되기를 원하는 작은 회사",
];

const steps = [
  { title: "현재 상태 상담", text: "지금 쓰는 홈페이지, 메일, 문의 방식을 먼저 확인합니다." },
  { title: "주소와 구성 결정", text: "대표 주소와 필요한 메뉴, 핵심 메시지를 정합니다." },
  { title: "페이지와 업무 연결", text: "홈페이지 문구, 메일, 영업관리 흐름을 한 주소 기준으로 연결합니다." },
  { title: "운영하며 개선", text: "문의 내용과 검색 반응을 보고 제목, FAQ, 안내 문구를 다듬습니다." },
];

const faqs = [
  { q: "한주소오피스란 무엇인가요?", a: "한주소오피스는 홈페이지, 회사 메일, 영업관리를 하나의 대표 주소에서 운영하도록 돕는 애드블스의 서비스 소개입니다. 고객에게는 기억하기 쉬운 주소를, 사업자에게는 흩어진 업무를 모으는 기준을 제공합니다." },
  { q: "홈페이지만 만들면 충분하지 않나요?", a: "홈페이지는 고객이 찾아오는 입구입니다. 그러나 문의 메일과 고객 정보가 따로 흩어지면 응대가 늦어질 수 있습니다. 한주소오피스는 입구와 내부 업무 흐름을 함께 정리하는 데 초점을 둡니다." },
  { q: "어떤 사업자에게 잘 맞나요?", a: "1인 사업자, 소상공인, 퇴직 후 창업자처럼 인원은 적지만 고객 응대와 신뢰가 중요한 사업자에게 잘 맞습니다. 규모보다 문의 흐름을 정리할 필요성이 더 중요한 기준입니다." },
  { q: "SEO, AEO, GEO는 왜 함께 준비하나요?", a: "SEO는 검색 노출, AEO는 질문에 대한 직접 답변, GEO는 생성형 AI가 출처를 이해하고 인용하기 쉬운 구조를 뜻합니다. 질문형 소제목, 짧은 핵심 답변, FAQ를 갖추면 세 가지 모두에 도움이 됩니다." },
  { q: "모바일에서도 영상과 글이 잘 보이나요?", a: "네. 이 페이지의 유튜브 영상은 16:9 비율을 유지하며 화면 너비에 맞춰 줄어들고, 본문 카드는 모바일에서 한 열로 쌓이도록 설계했습니다." },
  { q: "비용과 기간은 어떻게 정해지나요?", a: "필요한 페이지 수, 메일과 영업관리 구성, 기존 자료의 상태에 따라 달라집니다. 상담에서 현재 상태를 확인한 뒤 범위와 일정을 먼저 안내합니다." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": pageUrl + "#webpage", url: pageUrl, name: title, description, inLanguage: "ko-KR", isPartOf: { "@type": "WebSite", name: "애드블스", url: "https://adbles.com" } },
    { "@type": "VideoObject", name: "한주소 오피스 | 홈페이지 안의 회사", description: "한주소오피스를 소개하는 애드블스 유튜브 영상입니다.", thumbnailUrl: ["https://i.ytimg.com/vi/eTS7IhDkrcQ/hqdefault.jpg"], embedUrl: "https://www.youtube-nocookie.com/embed/eTS7IhDkrcQ", contentUrl: "https://youtu.be/eTS7IhDkrcQ" },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "홈", item: "https://adbles.com/" }, { "@type": "ListItem", position: 2, name: "한주소오피스", item: pageUrl }] },
  ],
};

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: string }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-sm font-bold tracking-wide text-blue-700">{eyebrow}</p>
      <h2 className="text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl">{children}</h2>
    </div>
  );
}

export default function HanjusoOfficePage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f4f7fc] text-slate-900" style={{ wordBreak: "keep-all", overflowWrap: "anywhere" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-slate-200 bg-white/90">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a href="/" className="shrink-0 text-lg font-extrabold text-slate-950">애드블스</a>
          <nav aria-label="주요 메뉴" className="flex min-w-0 flex-wrap justify-end gap-x-4 gap-y-1 text-sm font-semibold text-slate-700">
            <a className="hover:text-blue-700" href="/solutions">포트폴리오</a>
            <a className="hover:text-blue-700" href="/blog">블로그</a>
            <a className="text-blue-700 hover:text-blue-900" href="/contact">상담하기</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
        <p className="mb-4 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-800">한주소오피스 소개</p>
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-slate-950 sm:text-5xl">
          홈페이지, 메일, 영업관리를
          <span className="block text-blue-700">한 주소에서 운영하세요</span>
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
          고객은 하나의 주소로 회사를 찾고, 사업자는 그 주소 뒤에서 문의와 고객 정보를 정리합니다. 먼저 영상으로 큰 그림을 확인해 보세요.
        </p>
        <figure className="mt-7 overflow-hidden rounded-3xl bg-white p-2 shadow-xl ring-1 ring-slate-200 sm:p-3">
          <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: "16 / 9" }}>
            <iframe className="absolute inset-0 h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/eTS7IhDkrcQ?rel=0" title="한주소 오피스 | 홈페이지 안의 회사" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm text-slate-600">
            <span>한주소 오피스 소개 영상</span>
            <a className="font-bold text-blue-700 underline-offset-4 hover:underline" href="https://youtu.be/eTS7IhDkrcQ" target="_blank" rel="noreferrer">유튜브에서 보기</a>
          </figcaption>
        </figure>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="/contact" className="rounded-2xl bg-blue-700 px-6 py-4 text-center font-extrabold text-white shadow-lg shadow-blue-700/20 hover:bg-blue-800">내 사업에 맞는지 상담하기</a>
          <a href="#faq" className="rounded-2xl bg-white px-6 py-4 text-center font-extrabold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50">자주 묻는 질문 보기</a>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <article className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8">
          <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">한주소오피스란 무엇인가요?</h2>
          <p className="mt-4 max-w-4xl text-base leading-8 text-slate-200 sm:text-lg">한주소오피스는 홈페이지, 회사 메일, 영업관리를 하나의 대표 주소에서 운영하도록 돕는 서비스입니다. 고객에게는 기억하기 쉬운 입구를 만들고, 사업자에게는 문의가 들어온 뒤의 응대와 기록까지 이어지는 흐름을 제공합니다.</p>
          <ul className="mt-6 grid gap-3 text-sm font-bold sm:grid-cols-3 sm:text-base">
            <li className="rounded-2xl bg-white/10 p-4">고객 접점: 홈페이지</li>
            <li className="rounded-2xl bg-white/10 p-4">공식 응대: 회사 메일</li>
            <li className="rounded-2xl bg-white/10 p-4">후속 관리: 영업관리</li>
          </ul>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <SectionTitle eyebrow="핵심 구성">한 주소 안에 무엇이 들어가나요?</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div aria-hidden="true" className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">{feature.icon}</div>
              <h3 className="text-lg font-extrabold text-slate-950">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-700">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6">
          <SectionTitle eyebrow="한눈에 보기">흩어진 도구가 하나의 주소로 모이면 어떻게 달라지나요?</SectionTitle>
          <svg viewBox="0 0 800 340" role="img" aria-label="홈페이지, 회사 메일, 영업관리가 하나의 대표 주소로 연결되는 그림" className="block h-auto w-full max-w-full">
            <rect x="8" y="8" width="784" height="324" rx="28" fill="#eff6ff" />
            <path d="M170 92 L360 150" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
            <path d="M630 92 L440 150" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
            <path d="M400 286 L400 222" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
            <g fontFamily="sans-serif" textAnchor="middle">
              <rect x="55" y="48" width="230" height="88" rx="22" fill="#ffffff" />
              <text x="170" y="86" fontSize="28" fontWeight="800" fill="#0f172a">홈페이지</text>
              <text x="170" y="116" fontSize="19" fill="#475569">고객이 찾아오는 입구</text>
              <rect x="515" y="48" width="230" height="88" rx="22" fill="#ffffff" />
              <text x="630" y="86" fontSize="28" fontWeight="800" fill="#0f172a">회사 메일</text>
              <text x="630" y="116" fontSize="19" fill="#475569">신뢰감 있는 공식 응대</text>
              <rect x="285" y="238" width="230" height="72" rx="22" fill="#ffffff" />
              <text x="400" y="270" fontSize="27" fontWeight="800" fill="#0f172a">영업관리</text>
              <text x="400" y="297" fontSize="18" fill="#475569">문의와 고객 정보 정리</text>
              <rect x="285" y="132" width="230" height="90" rx="26" fill="#1d4ed8" />
              <text x="400" y="169" fontSize="25" fontWeight="800" fill="#ffffff">대표 주소 하나</text>
              <text x="400" y="199" fontSize="19" fill="#dbeafe">기억하고 안내하기 쉽게</text>
            </g>
          </svg>
          <p className="mt-4 leading-7 text-slate-700">주소가 하나이면 고객 안내가 단순해지고, 사업자는 문의가 어디에서 들어왔는지 같은 기준으로 확인할 수 있습니다.</p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <SectionTitle eyebrow="적합한 대상">누구에게 한주소오피스가 필요한가요?</SectionTitle>
          <ul className="space-y-3">
            {audiences.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-4 leading-7 text-slate-700">
                <span aria-hidden="true" className="font-extrabold text-blue-700">✓</span><span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl bg-blue-700 p-6 text-white shadow-sm sm:p-8">
          <p className="mb-2 text-sm font-bold tracking-wide text-blue-100">시작 방법</p>
          <h2 className="mb-6 text-2xl font-extrabold leading-snug sm:text-3xl">어떻게 시작하면 되나요?</h2>
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-2xl bg-white/10 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-extrabold text-blue-800">{index + 1}</span>
                <span><strong className="block text-lg">{step.title}</strong><span className="mt-1 block leading-7 text-blue-50">{step.text}</span></span>
              </li>
            ))}
          </ol>
        </article>
      </section>

      <section id="faq" className="mx-auto w-full max-w-6xl scroll-mt-6 px-4 py-8 sm:px-6">
        <SectionTitle eyebrow="FAQ">한주소오피스에 대해 자주 묻는 질문</SectionTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          {faqs.map((faq) => (
            <details key={faq.q} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <summary className="cursor-pointer list-none text-lg font-extrabold leading-7 text-slate-950">{faq.q}</summary>
              <p className="mt-4 leading-8 text-slate-700">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6">
        <div className="rounded-3xl bg-white p-6 text-center shadow-xl ring-1 ring-slate-200 sm:p-10">
          <h2 className="text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl">지금 쓰는 주소와 업무 흐름부터 점검해 볼까요?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-700">홈페이지가 없어도, 이미 있어도 괜찮습니다. 현재 상태를 확인한 뒤 필요한 구성만 골라 한 주소로 정리하는 방법을 안내합니다.</p>
          <a href="/contact" className="mt-7 inline-block w-full rounded-2xl bg-blue-700 px-8 py-4 font-extrabold text-white hover:bg-blue-800 sm:w-auto">상담 신청하기</a>
          <p className="mt-5 text-sm text-slate-500">관련 글은 <a className="font-bold text-blue-700 underline-offset-4 hover:underline" href="/blog">애드블스 블로그</a>에서도 확인할 수 있습니다.</p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-bold text-slate-800">애드블스 · 한주소오피스</span>
          <span>홈페이지 · 메일 · 영업관리를 한 주소에서</span>
        </div>
      </footer>
    </main>
  );
}
