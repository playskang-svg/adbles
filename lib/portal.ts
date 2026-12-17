// 메뉴 라벨은 사이트를 대표하는 중형 검색어로 둔다. "도구모음"처럼 검색되지 않는
// 일반명사를 쓰면 상단 내비게이션이 만드는 앵커텍스트가 아무 주제도 가리키지 못한다.
// 괄호 안은 네이버 검색광고 키워드도구 기준 월간 검색수(PC+모바일, 2026-09 조회).
// 라벨을 바꿀 때는 MobileMenu와 푸터 '살펴보기'도 같은 문구로 맞춘다 — 같은 페이지를
// 세 가지 이름으로 부르면 앵커텍스트가 흩어진다.
export const portalMenu = [
  { href: "/tools", label: "퇴직금 계산기" },        // 퇴직금계산기 283,400
  { href: "/official-info", label: "실업급여·국민연금" }, // 실업급여 128,800 · 국민연금 255,700
  { href: "/challenge", label: "퇴직 후 부업" },      // 부업 18,820
  { href: "/health", label: "건강검진·질병예방" },     // 건강검진 70,400
];

// 워크북 칸 제목에 구체적인 수입 금액을 쓰지 않는다. 애드센스 정책이 금지하는
// "'단기 고수익' 비법" 주장으로 읽힌다. 금액은 독자가 자기 상황에 맞춰 채우는
// 값이지, 사이트가 제시하는 목표가 아니다.
export const workbookDays = [
  ["현재 수입·지출 한 장 정리", "최근 3개월 통장과 카드 내역에서 월 최소생활비를 적습니다."],
  ["내 수입 목표를 주 단위로 쪼개기", "스스로 정한 목표를 주별·하루별로 나누고 낼 수 있는 작업 시간을 적습니다."],
  ["내가 팔 수 있는 경험 20개", "다른 사람이 자주 부탁했던 일과 결과물을 적습니다."],
  ["고객 한 사람 정하기", "누구의 어떤 불편을 해결할지 한 문장으로 씁니다."],
  ["후보 수입원 3개 점수 매기기", "첫 수익 속도·비용·경험 적합도·반복성을 5점 척도로 봅니다."],
  ["첫 실험 하나 선택", "2주 안에 판매 행동까지 할 수 있는 후보 하나를 고릅니다."],
  ["1주차 회고", "완료한 일, 막힌 이유, 다음 주에 버릴 일을 기록합니다."],
  ["고객 질문 10개 수집", "검색어·커뮤니티·주변 대화에서 실제 질문만 모읍니다."],
  ["무료 샘플 만들기", "체크리스트·진단표·전후 비교 중 하나를 만듭니다."],
  ["가격의 기준 정하기", "투입 시간과 고객이 얻는 결과를 기준으로 테스트 가격을 씁니다."],
  ["소개 문장 3개 작성", "누구에게 무엇을 어떤 결과로 제공하는지 세 버전으로 만듭니다."],
  ["판매 페이지 초안", "문제·해결·결과물·가격·신청 방법만 한 화면에 적습니다."],
  ["실제 5명에게 보여주기", "좋아요가 아니라 질문·거절 이유·결제 의향을 기록합니다."],
  ["2주차 회고", "반응을 계속·수정·중단 세 칸으로 분류합니다."],
  ["첫 콘텐츠 주제 정하기", "고객 질문 중 가장 구체적인 하나를 글이나 영상 주제로 고릅니다."],
  ["공식 자료 3개 찾기", "정부·공공기관·원문 자료를 저장하고 기준일을 적습니다."],
  ["검색 의도에 맞춘 목차", "대상·방법·비용·주의사항·다음 행동 순서로 구성합니다."],
  ["나만의 경험 추가", "직접 계산·실패·비교표 중 하나를 넣습니다."],
  ["발행 전 검토", "숫자·날짜·조건·출처 링크를 다시 확인합니다."],
  ["첫 콘텐츠 공개", "완벽함보다 독자가 바로 실행할 한 가지 행동을 남깁니다."],
  ["두 번째 제안 만들기", "첫 반응을 바탕으로 제목·구성·가격 중 하나만 수정합니다."],
  ["3주차 회고", "조회보다 문의·저장·신청 같은 행동 지표를 확인합니다."],
  ["반복 작업 찾기", "매번 하는 일을 템플릿·문구·체크리스트로 분리합니다."],
  ["자동화 후보 1개", "자료 정리·초안·예약 중 사람 판단이 덜 필요한 단계를 고릅니다."],
  ["수입·비용 장부 만들기", "입금일·지급처·총수입·원천징수·비용을 한 줄로 기록합니다."],
  ["시간당 수익 계산", "준비·이동·수정까지 포함한 총시간으로 나눕니다."],
  ["다음 30일 목표", "유지할 채널 하나와 중단할 채널 하나를 정합니다."],
  ["리스크 점검", "지원금 신고·세금·저작권·개인정보 확인 항목을 체크합니다."],
  ["수입원 조합표", "빠른 현금형과 축적형 수입원을 무리 없는 비율로 조합합니다."],
  ["30일 최종 회고", "매출·문의·콘텐츠·작업시간을 기록하고 다음 실험을 결정합니다."],
] as const;

export const officialSections = [
  { title:"지원금·일자리", description:"실업급여, 국민취업지원제도, 직업훈련과 지역 일자리를 확인합니다.", links:[
    ["고용24", "https://www.work24.go.kr/"], ["정부24 보조금24", "https://www.gov.kr/portal/rcvfvrSvc/main/nonLogin"], ["복지로", "https://www.bokjiro.go.kr/"]
  ]},
  { title:"세무·신고", description:"N잡·콘텐츠 수입과 종합소득세는 국세청 원문을 우선 확인합니다.", links:[
    ["국세청", "https://www.nts.go.kr/"], ["국세법령정보시스템", "https://taxlaw.nts.go.kr/"], ["홈택스", "https://www.hometax.go.kr/"]
  ]},
  { title:"연금·퇴직", description:"국민연금, 퇴직급여와 노후 준비 기준을 확인합니다.", links:[
    ["국민연금공단", "https://www.nps.or.kr/"], ["고용노동부", "https://www.moel.go.kr/"], ["중앙노후준비지원센터", "https://csa.nps.or.kr/"]
  ]},
  { title:"건강·보험", description:"건강검진, 보험료, 질병 통계와 예방정보를 공공기관 자료로 확인합니다.", links:[
    ["국가건강정보포털", "https://health.kdca.go.kr/"], ["국민건강보험", "https://www.nhis.or.kr/"], ["건강보험심사평가원", "https://www.hira.or.kr/"]
  ]},
] as const;

export const toolCatalog = [
  { href:"/tools/retirement-runway", title:"퇴직생활비 계산기", description:"보유자금과 월 지출·고정수입으로 버틸 수 있는 기간을 계산합니다.", status:"사용 가능" },
  { href:"/tools/severance-pay", title:"퇴직금 간편 계산기", description:"평균임금과 재직일수를 이용해 예상 퇴직금을 계산합니다.", status:"사용 가능" },
  { href:"/tools/image-converter", title:"이미지 변환기", description:"사진을 WebP·JPG·PNG로 바꾸고 용량을 줄이는 도구입니다.", status:"준비 중" },
  { href:"https://myreceipt.adbles.com/", title:"영수증 정리도우미", description:"영수증 사진을 여러 장 올리면 금액을 합산하고 A4 크기의 정리 PDF로 저장합니다.", status:"사용 가능", selfOperated:true },
  { href:"https://proshot.adbles.com/", title:"ProShot AI 사진 스튜디오", description:"휴대폰 셀카 한 장으로 깔끔한 증명사진·비즈니스 헤드샷·스튜디오 프로필을 무료로 만듭니다.", status:"사용 가능", selfOperated:true },
  { href:"https://vpn.adbles.com/", title:"VPN 비교", description:"공용 와이파이에서 쓸 VPN을 노로그 정책·서버 위치·요금 기준으로 견주어 봅니다.", status:"사용 가능", selfOperated:true },
  { href:"/tools/thumbnail-maker", title:"블로그 썸네일 만들기", description:"제목과 색상을 선택해 검색용 썸네일을 만듭니다.", status:"준비 중" },
] as const;

export const healthTopics = [
  ["고혈압", "초기에는 뚜렷한 증상이 없을 수 있어 측정과 꾸준한 관리가 중요합니다.", "https://health.kdca.go.kr/"],
  ["당뇨병", "갈증·잦은 소변·체중 변화뿐 아니라 검진 수치로 확인해야 합니다.", "https://health.kdca.go.kr/"],
  ["대상포진", "통증 뒤 띠 모양 발진이 생길 수 있으며 조기 진료가 중요합니다.", "https://www.hira.or.kr/ra/stcIlnsInfm/stcIlnsInfmView.do?pgmid=HIRAA030502000000&sortSno=196"],
  ["심뇌혈관질환", "갑작스러운 마비·언어장애·흉통은 즉시 119에 연락해야 하는 위험 신호입니다.", "https://health.kdca.go.kr/"],
  ["근골격계 통증", "통증 위치와 지속기간, 마비·근력저하 동반 여부를 기록합니다.", "https://health.kdca.go.kr/"],
  ["마음건강", "우울감이 지속되거나 일상 기능이 떨어지면 전문기관의 도움을 받습니다.", "https://www.mentalhealth.go.kr/"],
] as const;



// 유용한 도구 카드 목록(/tools). 핀다·팁스피디아 등 우리 사이트의 계산기·조회 안내 페이지까지 연결한다.
// 이미지는 각 페이지 첫 화면 미리보기(public/tool-previews, public/site-previews). 2026-12-17 전부 200 확인.
export const usefulToolGroups = [
 {
  "title": "퇴직·노후 계산",
  "items": [
   {
    "href": "/tools/severance-pay",
    "title": "퇴직금 간편 계산기",
    "description": "평균임금과 재직일수로 예상 퇴직금을 바로 계산합니다.",
    "image": "/tool-previews/severance-pay.webp",
    "tag": "계산기"
   },
   {
    "href": "/tools/retirement-runway",
    "title": "퇴직생활비 계산기",
    "description": "보유 자금과 월 지출·고정수입으로 몇 달을 버틸 수 있는지 계산합니다.",
    "image": "/tool-previews/retirement-runway.webp",
    "tag": "계산기"
   },
   {
    "href": "/official-info",
    "title": "실업급여·국민연금 확인",
    "description": "실업급여와 국민연금 수령액을 확인하는 공식 조회처를 모았습니다.",
    "image": "/tool-previews/official-info.webp",
    "tag": "공식 확인처"
   }
  ]
 },
 {
  "title": "급여·노무 계산",
  "items": [
   {
    "href": "https://form.pinda.kr/f/weekly-holiday-pay-calculator/",
    "title": "주휴수당 계산기",
    "description": "시급과 1주 근무시간으로 주휴수당 대상 여부와 1주·한 달 주휴수당을 계산합니다.",
    "image": "/tool-previews/form-weekly.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/annual-leave-calculator/",
    "title": "연차 계산기",
    "description": "입사일과 기준일로 근속 기간과 연차 발생 일수를 계산합니다.",
    "image": "/tool-previews/form-annual.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/hourly-monthly-wage-calculator/",
    "title": "시급·월급 환산 계산기",
    "description": "주휴시간을 포함한 월 유급 근로시간과 월급·연봉 환산액을 계산합니다.",
    "image": "/tool-previews/form-wage.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/overtime-pay-calculator/",
    "title": "연장·야간·휴일 수당 계산기",
    "description": "통상시급과 근로 시간으로 가산수당을 구분별로 계산합니다.",
    "image": "/tool-previews/form-overtime.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/social-insurance-calculator/",
    "title": "4대보험 근로자 부담금 계산기",
    "description": "월 보수로 국민연금·건강보험·장기요양·고용보험 부담금과 합계를 계산합니다.",
    "image": "/tool-previews/form-insurance.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/severance-calculator/",
    "title": "퇴직금 계산표 (엑셀)",
    "description": "입사일·퇴사일·최근 3개월 임금으로 퇴직금 예상액을 계산하는 엑셀 서식입니다.",
    "image": "/tool-previews/form-severance.webp",
    "tag": "엑셀 계산기"
   }
  ]
 },
 {
  "title": "돈·금융 계산",
  "items": [
   {
    "href": "https://form.pinda.kr/f/loan-repayment-calculator/",
    "title": "대출 이자 계산기",
    "description": "원금·연 이자율·기간으로 매달 상환액과 원리금균등 상환표를 만듭니다.",
    "image": "/tool-previews/form-loan.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/savings-interest-calculator/",
    "title": "예금·적금 이자 계산기",
    "description": "예금 단리·월복리, 적금 단리 이자를 세전·세후로 계산합니다.",
    "image": "/tool-previews/form-savings.webp",
    "tag": "엑셀 계산기"
   },
   {
    "href": "https://form.pinda.kr/f/vat-calculator/",
    "title": "부가세 계산기",
    "description": "공급가액에서 부가세·합계를, 합계금액에서 공급가액을 거꾸로 계산합니다.",
    "image": "/tool-previews/form-vat.webp",
    "tag": "엑셀 계산기"
   }
  ]
 },
 {
  "title": "공과금·생활비",
  "items": [
   {
    "href": "https://pinda.kr/tools/electricity",
    "title": "주택용 전기요금 계산기",
    "description": "한 달 사용량으로 누진 구간별 요금과 부가세·전력기금까지 계산합니다.",
    "image": "/tool-previews/pinda-electricity.webp",
    "tag": "계산기"
   },
   {
    "href": "https://pinda.kr/tools/appliance",
    "title": "가전 전기요금 계산기",
    "description": "가전을 더 쓸 때 누진 구간까지 반영해 늘어나는 요금을 계산합니다.",
    "image": "/tool-previews/pinda-appliance.webp",
    "tag": "계산기"
   },
   {
    "href": "https://pinda.kr/tools/gas",
    "title": "도시가스 요금 계산기",
    "description": "지역과 고지서의 사용 열량으로 공급사 단가 기준 요금을 계산합니다.",
    "image": "/tool-previews/pinda-gas.webp",
    "tag": "계산기"
   },
   {
    "href": "https://pinda.kr/tools/water",
    "title": "수도요금 계산기 (서울)",
    "description": "상수도·하수도·물이용부담금을 나눠 서울 가정용 수도요금을 계산합니다.",
    "image": "/tool-previews/pinda-water.webp",
    "tag": "계산기"
   },
   {
    "href": "https://sise.pinda.kr/kimjang",
    "title": "김장 비용 계산",
    "description": "배추 포기 수를 고르면 오늘 소매가와 평년 값으로 김장 재료비를 계산합니다.",
    "image": "/tool-previews/sise-kimjang.webp",
    "tag": "계산기"
   },
   {
    "href": "https://it.pinda.kr/compare",
    "title": "AI·OTT 구독료 비교",
    "description": "챗GPT·클로드·제미나이, 넷플릭스·티빙 등 공식 요금을 가격순으로 비교합니다.",
    "image": "/tool-previews/it-compare.webp",
    "tag": "비교"
   }
  ]
 },
 {
  "title": "숨은 돈 찾기",
  "items": [
   {
    "href": "https://tipspedia.kr/money/dormant-account-search/",
    "title": "휴면계좌 찾기",
    "description": "흩어진 계좌를 한 번에 조회하고 100만 원 이하 계좌를 해지·잔고이전하는 방법입니다.",
    "image": "/tool-previews/tp-dormant.webp",
    "tag": "조회 안내"
   },
   {
    "href": "https://tipspedia.kr/money/unclaimed-tax-refund/",
    "title": "국세 미수령 환급금 조회",
    "description": "못 찾아간 국세 환급금을 홈택스·정부24에서 조회하고 신청하는 방법입니다.",
    "image": "/tool-previews/tp-tax.webp",
    "tag": "조회 안내"
   },
   {
    "href": "https://tipspedia.kr/money/hidden-insurance-money/",
    "title": "숨은 보험금 찾기",
    "description": "청구하지 않은 중도·만기·휴면보험금을 조회하고 청구하는 순서입니다.",
    "image": "/tool-previews/tp-insurance.webp",
    "tag": "조회 안내"
   },
   {
    "href": "https://tipspedia.kr/money/card-point-cash/",
    "title": "카드포인트 통합조회·현금화",
    "description": "흩어진 카드포인트를 한 번에 조회하고 계좌로 입금받는 방법입니다.",
    "image": "/tool-previews/tp-card.webp",
    "tag": "조회 안내"
   },
   {
    "href": "https://tipspedia.kr/money/health-insurance-refund/",
    "title": "병원비 환급금 조회",
    "description": "본인부담상한제 초과분을 조회하고 돌려받는 방법입니다.",
    "image": "/tool-previews/tp-hospital.webp",
    "tag": "조회 안내"
   }
  ]
 },
 {
  "title": "피해·환불 대처",
  "items": [
   {
    "href": "https://tipspedia.kr/phishing/voice-phishing-payment-stop/",
    "title": "보이스피싱 지급정지·피해구제",
    "description": "송금했다면 지급정지부터, 피해구제 신청과 환급까지의 순서입니다.",
    "image": "/tool-previews/tp-phishing.webp",
    "tag": "대처 순서"
   },
   {
    "href": "https://tipspedia.kr/refund/consumer-dispute-standard/",
    "title": "소비자분쟁해결기준 찾기",
    "description": "품목별 환불·교환 기준을 찾아 협상에 쓰는 방법입니다.",
    "image": "/tool-previews/tp-dispute.webp",
    "tag": "대처 순서"
   },
   {
    "href": "https://it.pinda.kr/cancel",
    "title": "구독 해지·환불 방법",
    "description": "서비스별 해지 경로와 환불 조건, 자동 결제를 멈추는 방법입니다.",
    "image": "/tool-previews/it-cancel.webp",
    "tag": "대처 순서"
   }
  ]
 },
 {
  "title": "퇴직 후 준비",
  "items": [
   {
    "href": "/challenge",
    "title": "퇴직 후 부업 30일",
    "description": "하루 한 가지씩 따라 하며 부업을 시작해 보는 30일 워크북입니다.",
    "image": "/tool-previews/challenge.webp",
    "tag": "워크북"
   },
   {
    "href": "/health",
    "title": "건강검진·질병예방",
    "description": "퇴직 후 챙겨야 할 건강검진과 질병별 확인 포인트를 정리했습니다.",
    "image": "/tool-previews/health.webp",
    "tag": "건강"
   }
  ]
 },
 {
  "title": "업무·생활 도구",
  "items": [
   {
    "href": "https://myreceipt.adbles.com/",
    "title": "영수증 정리도우미",
    "description": "영수증 사진을 여러 장 올리면 금액을 합산해 A4 PDF로 저장합니다.",
    "image": "/site-previews/myreceipt-adbles-com.webp",
    "tag": "무료 도구"
   },
   {
    "href": "https://proshot.adbles.com/",
    "title": "ProShot AI 사진 스튜디오",
    "description": "셀카 한 장으로 증명사진·비즈니스 헤드샷·프로필 사진을 만듭니다.",
    "image": "/site-previews/proshot-adbles-com.webp",
    "tag": "무료 도구"
   },
   {
    "href": "https://form.pinda.kr/",
    "title": "무료 서식 238종",
    "description": "계약서·이력서·내용증명 등 서식을 HWP·워드·엑셀로 받습니다.",
    "image": "/site-previews/form-pinda-kr.webp",
    "tag": "서식"
   },
   {
    "href": "https://fix.pinda.kr/guides",
    "title": "셀프 집수리 가이드 50가지",
    "description": "난이도·소요 시간·셀프 재료비와 업체 비용을 한눈에 비교합니다.",
    "image": "/tool-previews/fix-guides.webp",
    "tag": "가이드"
   },
   {
    "href": "https://soft.pinda.kr/",
    "title": "무료 소프트웨어 모음",
    "description": "분야별 무료 프로그램을 개발사 공식 페이지로 연결합니다.",
    "image": "/site-previews/soft-pinda-kr.webp",
    "tag": "다운로드"
   },
   {
    "href": "https://vpn.adbles.com/",
    "title": "VPN 비교",
    "description": "유료 VPN을 가격·갱신가·환불 기준으로 비교합니다.",
    "image": "/site-previews/vpn-adbles-com.webp",
    "tag": "비교"
   }
  ]
 },
 {
  "title": "재미로 보는 도구",
  "items": [
   {
    "href": "https://saju.pinda.kr/",
    "title": "AI 사주 풀이",
    "description": "이름과 생년월일로 사주팔자와 오행을 무료로 미리 봅니다.",
    "image": "/site-previews/saju-pinda-kr.webp",
    "tag": "재미"
   },
   {
    "href": "https://saju.pinda.kr/gunghap",
    "title": "궁합 초대",
    "description": "링크를 보내 두 사람의 기질 궁합 카드를 함께 받아 봅니다.",
    "image": "/tool-previews/saju-gunghap.webp",
    "tag": "재미"
   },
   {
    "href": "https://saju.pinda.kr/tojeong",
    "title": "2027 토정비결",
    "description": "생년월일로 정미년 토정비결 괘와 총운 앞부분을 봅니다.",
    "image": "/tool-previews/saju-tojeong.webp",
    "tag": "재미"
   }
  ]
 },
 {
  "title": "도구 활용법",
  "items": [
   {
    "href": "/blog/free-tools",
    "title": "무료 도구 활용법",
    "description": "도구를 실제 상황에 쓰는 방법을 정리한 글 모음입니다.",
    "image": "/tool-previews/free-tools-blog.webp",
    "tag": "블로그"
   }
  ]
 }
] as const;
