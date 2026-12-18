// AI 만들기 가이드(/ai-build/*)의 "그림으로 따라 하기" 데이터.
// 원칙: 단계 설명은 1~2줄. 나머지는 툴 배지, 복사 상자, 실제 화면 캡처로 보여 준다.
// 캡처(public/recipe-shots)는 2026-12-18 이 PC에서 직접 따라 하며 찍은 화면과, 같은 날 찍은 각 툴 공식 페이지 화면이다.
// 공식 페이지 캡처는 로그인 이름·프로필 사진을 가렸다. 예시 가게는 설명용 가상 가게다.
// 직접 돌려 보지 않은 단계는 결과를 약속하지 말고 지시문만 준다.

export type WalkShot = { src: string; alt: string; w: number; h: number; caption?: string; phone?: boolean };
export type WalkLink = { label: string; href: string };
export type WalkStep = {
  tool: string;            // 어느 툴에서 하는지(배지)
  title: string;
  text?: string;           // 1~2줄
  command?: string;        // 터미널에 치는 명령
  prompt?: string;         // AI에게 붙여넣는 지시문(좋은 예)
  bad?: string;            // 이렇게 말고(나쁜 예)
  boxLabel?: string;       // 지시문 상자 이름(기본: AI에게 붙여넣을 지시문)
  chips?: string[];        // 한눈에 보는 키워드
  shots?: WalkShot[];
  links?: WalkLink[];      // 공식 사이트 바로가기
  tip?: string;
};
export type Walkthrough = { example?: string; result?: string; minutes?: string; prep?: boolean; steps: WalkStep[] };

const S = "/recipe-shots/";
const term = (file: string, alt: string, caption?: string): WalkShot => ({ src: S + file, alt, w: 944, h: 608, caption });
const phone = (file: string, alt: string, caption?: string, h = 843, w = 390): WalkShot => ({ src: S + file, alt, w, h, caption, phone: true });
const site = (file: string, alt: string, caption?: string): WalkShot => ({ src: S + file, alt, w: 1200, h: 750, caption });

// 준비물: 레시피 공통
export const walkPrep = [
  { name: "터미널", how: "시작 메뉴에서 '터미널' 검색. 맥은 '터미널' 앱.", href: "" },
  { name: "Claude Code", how: "AI 코딩 도구. Claude 계정이 필요합니다.", href: "https://claude.com/ko/product/claude-code" },
  { name: "Node.js", how: "인터넷에 올릴 때 필요. LTS 버전 설치.", href: "https://nodejs.org/ko" },
  { name: "Cloudflare 계정", how: "무료로 공개할 곳. 올릴 때만 필요.", href: "https://dash.cloudflare.com/sign-up" },
];

const websitePrompt = `천안 쌍용동에서 반찬가게 '엄마손 반찬'을 합니다.
'천안 반찬가게', '쌍용동 반찬'으로 검색한 손님이 보고 바로 전화할 수 있는 홈페이지를 index.html 한 파일로 만들어 주세요.
1. 첫 화면: 가게 이름, 한 줄 소개, 큰 전화 버튼(010-0000-0000)
2. 오늘의 반찬 6가지 카드(이름, 가격 자리)
3. 영업시간, 위치, 주차 안내
4. 자주 묻는 질문 3개
5. 휴대폰에서 보기 좋게, 글자는 크게
6. 제목과 설명(meta description)에 검색어를 넣어 주세요`;

const fixPrompt = `배경 색은 그대로 두세요.
휴대폰 맨 아래 고정된 전화 버튼 옆에 '카카오톡 문의' 버튼을 반반으로 나란히 넣어 주세요. 링크는 나중에 바꿀 수 있게 # 으로 두세요.`;

const dryRunShot = term("w-10-deploy.webp", "npx wrangler deploy --dry-run 실행 결과 화면", "'Ok to proceed? (y)'에서 y. 마지막에 '--dry-run: exiting now'가 나오면 시험 통과.");

const deployStep: WalkStep = {
  tool: "터미널",
  title: "인터넷에 올립니다",
  text: "/exit 로 Claude Code를 닫고 아래 명령을 칩니다. 시험 통과 후 끝의 --dry-run 을 빼고 다시 치면 실제로 올라갑니다.",
  command: "npx wrangler deploy --assets . --name eommason-banchan --compatibility-date 2026-12-01 --dry-run",
  shots: [dryRunShot],
  tip: "--name 뒤의 이름이 주소 앞부분이 됩니다. 처음 올릴 때는 Cloudflare 로그인 창이 열립니다.",
};
const deployFor = (name: string): WalkStep => ({ ...deployStep, command: deployStep.command!.replace("eommason-banchan", name), shots: undefined, text: "웹사이트 레시피 7번과 같습니다. 이름만 바꿔 치세요." });

export const walkthroughs: Record<string, Walkthrough> = {
  // ───────── 레시피 ─────────
  "recipe-website": {
    example: "천안 쌍용동 반찬가게 '엄마손 반찬'(예시)",
    result: "검색어가 들어간 홈페이지 + 휴대폰 아래 전화·카톡 버튼",
    minutes: "AI 작업 1분 30초 (만들기 55초 + 고치기 30초)",
    prep: true,
    steps: [
      {
        tool: "네이버 검색창",
        title: "손님이 찾는 말을 적습니다",
        text: "'지역 + 업종'을 쳐 보고, 펼쳐지는 자동완성 중 2~3개를 메모합니다.",
        shots: [{ src: S + "w-01-search.webp", alt: "네이버 검색창에 '천안 반찬'을 입력하자 자동완성이 펼쳐진 화면", w: 888, h: 575, caption: "'천안 반찬가게', '천안 반찬배달' → 홈페이지 제목에 넣을 말" }],
      },
      {
        tool: "터미널",
        title: "폴더를 만들고 Claude Code를 켭니다",
        text: "한 줄씩 치고 Enter.",
        command: "mkdir banchan-site\ncd banchan-site\nclaude",
        shots: [
          term("w-02-firstrun.webp", "Claude Code 첫 실행 화면 색 고르기", "처음 한 번만 나옵니다. 그냥 Enter."),
          term("w-03-ready.webp", "Claude Code 준비 완료 화면", "맨 아래 ❯ 칸에 지시를 씁니다."),
        ],
      },
      {
        tool: "Claude Code",
        title: "지시문을 붙여넣고 Enter",
        text: "복사 → Claude Code 칸에 Ctrl+V. 가게 이름·동네·번호만 바꾸세요.",
        prompt: websitePrompt,
        shots: [term("w-04-pasted.webp", "지시문을 붙여넣자 [Pasted text #1 +7 lines]로 보이는 화면", "이렇게 줄여 보이면 정상. Enter.")],
      },
      {
        tool: "Claude Code",
        title: "기다립니다 (55초)",
        shots: [term("w-05-working.webp", "Claude Code가 index.html을 만드는 화면", "초록 줄 = 새로 쓴 부분. 코드는 몰라도 됩니다.")],
      },
      {
        tool: "브라우저",
        title: "만든 화면을 엽니다",
        text: "폴더의 index.html 을 더블클릭. 휴대폰 크기는 크롬 F12 → 휴대폰 아이콘.",
        shots: [
          site("w-06-result-pc.webp", "엄마손 반찬 홈페이지 컴퓨터 화면", "컴퓨터 화면"),
          phone("w-07-result-m.webp", "엄마손 반찬 홈페이지 휴대폰 화면", "휴대폰 화면"),
        ],
      },
      {
        tool: "Claude Code",
        title: "고칠 곳은 화면 기준으로 말합니다",
        text: "'어디를, 어떻게'만 적으면 됩니다.",
        prompt: fixPrompt,
        shots: [
          term("w-08-fix-prompt.webp", "수정 지시를 넣자 고치기 시작한 화면", "영어 안내가 섞여 나와도 괜찮습니다."),
          phone("w-09-fix-result.webp", "수정 후 휴대폰 화면, 아래 버튼이 전화하기와 카카오톡 문의로 나뉨", "30초 뒤: 전화 | 카톡 버튼"),
        ],
        tip: "한 번에 하나씩 고치세요.",
      },
      deployStep,
      {
        tool: "검색 등록",
        title: "검색에 등록합니다",
        text: "올린 주소를 두 곳에 등록해야 검색에 나옵니다.",
        shots: [site("t-searchadvisor.webp", "네이버 서치어드바이저 첫 화면", "네이버 서치어드바이저"), site("t-gsc.webp", "구글 서치 콘솔 첫 화면", "구글 서치 콘솔")],
        links: [{ label: "네이버 서치어드바이저", href: "https://searchadvisor.naver.com/" }, { label: "구글 서치 콘솔", href: "https://search.google.com/search-console/about" }],
      },
    ],
  },

  "recipe-landing": {
    example: "천안 '바른몸 시니어 요가' 무료 체험(예시)",
    result: "질문 제목 + 버튼 하나 + 신청 양식",
    minutes: "AI 작업 45초",
    prep: true,
    steps: [
      {
        tool: "메모장",
        title: "손님이 할 일 딱 하나",
        chips: ["전화", "상담 신청", "무료 체험 신청"],
        text: "셋 중 하나만 고릅니다. 버튼도 그 하나만.",
      },
      {
        tool: "터미널",
        title: "새 폴더에서 Claude Code 켜기",
        command: "mkdir yoga-landing\ncd yoga-landing\nclaude",
      },
      {
        tool: "Claude Code",
        title: "지시문을 붙여넣습니다",
        text: "핵심은 6번 줄: 버튼은 하나, 다른 링크는 빼기.",
        prompt: `천안에서 '바른몸 시니어 요가'를 운영합니다. 50~60대 무료 체험 1회 신청을 받는 랜딩페이지를 index.html 한 파일로 만들어 주세요.
1. 첫 화면: 고민을 묻는 큰 질문 제목 + '무료 체험 신청' 버튼 하나
2. 이런 분께 맞습니다 3가지
3. 수업 방식과 시간표
4. 신청 양식: 이름, 연락처, 희망 요일 (보내기는 아직 동작 안 해도 됩니다)
5. 자주 묻는 질문 3개
6. 버튼은 '무료 체험 신청' 하나만, 다른 곳으로 가는 링크는 넣지 마세요
7. 휴대폰에서 보기 좋게`,
        shots: [term("l-01-done.webp", "Claude Code가 작업을 마치고 한국어로 정리한 화면", "45초 뒤: 만든 내용을 한국어로 정리해 줍니다.")],
      },
      {
        tool: "브라우저",
        title: "휴대폰 화면으로 확인",
        shots: [
          phone("l-02-top.webp", "요가 랜딩페이지 첫 화면, 질문형 제목과 무료 체험 신청 버튼", "첫 화면: 질문 + 버튼 하나", 1055, 488),
          phone("l-03-form.webp", "요가 랜딩페이지 신청 양식", "신청 양식", 1055, 488),
        ],
      },
      {
        tool: "Claude Code",
        title: "신청이 실제로 오게 연결",
        text: "받을 곳(이메일·구글 시트 등)을 정해 적으세요. 연결 후 직접 한 번 신청해 보세요.",
        prompt: `신청 양식을 보내면 [받을 곳: 예) 구글 시트]로 들어오게 연결해 주세요.
보낸 뒤에는 '신청이 접수되었습니다. 하루 안에 연락드립니다.' 문구를 보여 주세요.
연결에 필요한 계정 설정이 있으면 제가 할 일을 순서대로 알려 주세요.`,
      },
      deployFor("yoga-landing"),
    ],
  },

  "recipe-detail": {
    example: "국산 참깨 '들녘 참기름 300ml'(예시)",
    result: "고민 → 해법 → 과정 → 쓰는 법 → 보관 → 질문 → 구매",
    minutes: "AI 작업 50초",
    prep: true,
    steps: [
      {
        tool: "Claude Code",
        title: "순서를 정해 주고 만들게 합니다",
        text: "2번 줄이 핵심: 사진 자리에 '무엇을 찍을지' 적게 하면 촬영 목록이 됩니다.",
        command: "mkdir sesame-detail\ncd sesame-detail\nclaude",
        prompt: `국산 참깨로 짠 '들녘 참기름 300ml' 상품 상세페이지를 index.html 한 파일로 만들어 주세요.
1. 순서: 손님의 고민 → 해법 → 만드는 과정 → 쓰는 법 → 보관법 → 자주 묻는 질문 → 구매 버튼
2. 사진 자리는 회색 상자로 두고, 상자 안에 무엇을 찍을지 글로 적어 주세요
3. 확인되지 않은 효능, 가짜 후기는 넣지 마세요
4. 휴대폰 폭 기준으로 세로로 길게, 글자는 크게`,
        shots: [term("d-01-working.webp", "상세페이지 지시문을 넣고 작업 중인 화면")],
      },
      {
        tool: "브라우저",
        title: "찍을 사진 목록이 생깁니다",
        shots: [
          phone("d-02-top.webp", "참기름 상세페이지 첫 화면과 대표 사진 자리 설명", "회색 상자 = 찍을 사진 설명", 1055, 488),
          phone("d-03-body.webp", "참기름 상세페이지 본문과 아래 고정 구매 버튼", "아래 구매 버튼 고정", 1055, 488),
        ],
      },
      {
        tool: "휴대폰 카메라",
        title: "목록대로 찍어 넣습니다",
        text: "photos 폴더에 1.jpg, 2.jpg… 순서대로 넣고 아래처럼 시킵니다.",
        prompt: `photos 폴더에 넣은 사진 1.jpg부터 순서대로 회색 사진 자리에 넣어 주세요.
사진이 휴대폰에서 너무 무겁지 않게 크기를 맞춰 주세요.`,
      },
      {
        tool: "미리캔버스",
        title: "글자 들어간 이미지만 보완",
        text: "가격표·구성 안내는 템플릿으로 빠르게.",
        shots: [site("t-miricanvas.webp", "미리캔버스 첫 화면", "미리캔버스 → 템플릿 보러 가기")],
        tip: "확인 안 된 효능·받지 않은 후기·근거 없는 '1위'는 넣지 마세요.",
      },
      deployFor("sesame-detail"),
    ],
  },

  "recipe-groupware": {
    example: "직원 5명 회사 사내 공지 게시판(예시)",
    result: "목록·글쓰기·읽기 + 중요 공지 맨 위 고정",
    minutes: "AI 작업 30초",
    prep: true,
    steps: [
      {
        tool: "메모장",
        title: "매일 반복되는 일 하나만",
        chips: ["사내 공지", "휴가 신청", "업무 일지"],
        text: "기능 목록 말고, 가장 자주 반복되는 일 하나. 이 예시는 '사내 공지'.",
      },
      {
        tool: "Claude Code",
        title: "작은 시험판부터",
        command: "mkdir notice-board\ncd notice-board\nclaude",
        prompt: `직원 5명 회사에서 쓸 사내 공지 게시판을 index.html 한 파일로 만들어 주세요.
1. 글 목록, 글쓰기, 글 읽기 화면
2. 항목: 제목, 작성자, 날짜, 내용
3. '중요 공지'로 표시한 글은 목록 맨 위에 고정
4. 데이터는 시험용으로 브라우저(localStorage)에 저장
5. 예시 글 3개를 미리 넣어 주세요
6. 컴퓨터와 휴대폰 모두에서 보기 좋게`,
        shots: [term("g-01-working.webp", "게시판 지시문을 넣고 작업 중인 화면")],
      },
      {
        tool: "Claude Code",
        title: "'제외한 것'을 꼭 읽기",
        text: "'직원이 함께 보려면 서버·데이터베이스가 필요하다'고 알려 줍니다. 이게 다음 단계.",
        shots: [term("g-02-done.webp", "게시판을 만든 뒤 만든 것과 제외한 것을 정리한 화면", "31초 뒤")],
      },
      {
        tool: "브라우저",
        title: "직원 눈으로 써 보기",
        shots: [
          site("g-03-list.webp", "사내 공지 게시판 목록, 중요 글이 맨 위", "목록: 중요 글 맨 위"),
          site("g-04-write.webp", "사내 공지 게시판 글쓰기 화면", "글쓰기: 중요 공지 체크"),
        ],
      },
      {
        tool: "Claude Code",
        title: "직원이 함께 쓰게 바꾸기",
        prompt: `이 게시판을 Cloudflare Workers와 D1 데이터베이스에 저장하도록 바꿔 주세요.
지금 화면과 기능은 그대로 두세요.
직원만 볼 수 있게 로그인은 다음 단계에서 따로 할 테니, 그 전까지는 공개 주소로 올리지 말아 주세요.
제가 Cloudflare에서 해야 할 설정이 있으면 순서대로 알려 주세요.`,
        tip: "회사 자료가 들어가면 로그인·권한·백업부터. 이 단계부터는 상담을 권합니다.",
      },
    ],
  },

  // ───────── 기본 가이드 ─────────
  tools: {
    result: "툴은 역할별로 하나씩, 딱 4개면 시작합니다.",
    steps: [
      {
        tool: "만들기",
        title: "Claude Code: 화면을 만들어 주는 AI",
        text: "한국어로 시키면 홈페이지 파일을 직접 만들고 고칩니다.",
        shots: [site("t-claude-code.webp", "Claude Code 공식 페이지", "공식 페이지 → Windows용 다운로드 또는 문서 읽기")],
        links: [{ label: "Claude Code 공식 페이지", href: "https://claude.com/ko/product/claude-code" }],
      },
      {
        tool: "확인하기",
        title: "브라우저: 실제 화면 보기",
        text: "만든 파일을 열어 컴퓨터·휴대폰 화면을 눈으로 확인합니다.",
        shots: [site("w-06-result-pc.webp", "만든 홈페이지를 브라우저로 연 화면", "레시피에서 만든 화면을 연 모습")],
      },
      {
        tool: "이미지",
        title: "미리캔버스 · Google Flow: 이미지 채우기",
        text: "글자 들어간 이미지는 미리캔버스, 사진 느낌 이미지는 Google Flow.",
        shots: [site("t-miricanvas.webp", "미리캔버스 첫 화면", "미리캔버스"), site("t-flow.webp", "Google Flow 첫 화면", "Google Flow (로그인 이름은 가렸습니다)")],
        links: [{ label: "미리캔버스", href: "https://www.miricanvas.com/ko" }, { label: "Google Flow", href: "https://flow.google.com/" }],
      },
      {
        tool: "공개하기",
        title: "Cloudflare Workers: 인터넷에 올리기",
        text: "작은 홈페이지는 무료 요금제로 시작할 수 있습니다.",
        shots: [site("t-cf-workers.webp", "Cloudflare Workers 소개 페이지", "Start building for free = 무료로 시작")],
        links: [{ label: "Cloudflare 가입", href: "https://dash.cloudflare.com/sign-up" }],
      },
      {
        tool: "고르는 기준",
        title: "이 세 가지만 보세요",
        chips: ["한국어로 알아듣나", "파일로 남나", "남이 이어서 고칠 수 있나"],
        tip: "처음부터 많이 깔지 마세요. 막히면 화면을 캡처해 상담을 남기세요.",
      },
    ],
  },

  prompts: {
    result: "네 가지만 적으면 원하는 화면이 나옵니다.",
    steps: [
      {
        tool: "공식",
        title: "누구 + 무엇 + 행동 + 조건",
        chips: ["누구를 위한", "무엇을 보여 주고", "어떤 행동으로", "지킬 조건"],
      },
      {
        tool: "비교",
        title: "이렇게 말고, 이렇게",
        bad: "홈페이지 예쁘게 만들어 줘",
        prompt: `[누구] 천안에서 반찬가게를 찾는 30~50대 손님을 위한
[무엇] 가게 소개와 오늘의 반찬을 보여 주는 홈페이지를 만들어 주세요.
[행동] 보고 나서 바로 전화하게 큰 전화 버튼을 위·아래에 두세요.
[조건] 휴대폰에서 글자가 넘치지 않게, 확인 안 된 후기·수치는 넣지 마세요.`,
        shots: [term("w-04-pasted.webp", "지시문을 Claude Code에 붙여넣은 화면", "이 공식으로 쓴 지시문을 붙여넣은 모습")],
      },
      {
        tool: "고칠 때",
        title: "고칠 땐 '어디를 + 어떻게'",
        bad: "버튼이 좀 이상해",
        prompt: fixPrompt,
        shots: [phone("w-09-fix-result.webp", "수정 지시대로 바뀐 휴대폰 화면", "30초 뒤 이렇게 바뀌었습니다")],
      },
      {
        tool: "순서",
        title: "한 번에 다 시키지 않기",
        chips: ["① 첫 화면", "② 소개", "③ 서비스", "④ 상담"],
        text: "하나 만들고 화면 확인, 그다음 하나.",
      },
    ],
  },

  "aside-browser": {
    result: "화면을 보고, 화면 기준으로 고칩니다.",
    steps: [
      {
        tool: "확인 1",
        title: "컴퓨터 화면과 휴대폰 화면을 둘 다",
        shots: [site("w-06-result-pc.webp", "컴퓨터 화면", "컴퓨터"), phone("w-07-result-m.webp", "휴대폰 화면", "휴대폰")],
      },
      {
        tool: "확인 2",
        title: "이 순서로 눌러 봅니다",
        chips: ["첫 화면", "메뉴", "상담·전화 버튼", "휴대폰 화면"],
        text: "버튼은 실제로 눌러서 전화·상담으로 이어지는지 확인.",
      },
      {
        tool: "고치기",
        title: "보이는 위치로 말하기",
        bad: "디자인이 별로야",
        prompt: fixPrompt,
        shots: [phone("w-07-result-m.webp", "고치기 전 휴대폰 화면", "전: 전화 버튼만"), phone("w-09-fix-result.webp", "고친 뒤 휴대폰 화면", "후: 전화 | 카톡")],
      },
    ],
  },

  deploy: {
    result: "시험 → 실제 공개 → 검색 등록, 세 단계.",
    steps: [
      {
        tool: "터미널",
        title: "① 시험으로 먼저 돌리기",
        command: "npx wrangler deploy --assets . --name 내사이트이름 --compatibility-date 2026-12-01 --dry-run",
        shots: [dryRunShot],
      },
      {
        tool: "터미널",
        title: "② --dry-run 빼고 실제로 올리기",
        command: "npx wrangler deploy --assets . --name 내사이트이름 --compatibility-date 2026-12-01",
        text: "처음이면 Cloudflare 로그인 창이 열립니다. 끝나면 주소가 나옵니다.",
        tip: "올릴 파일만 있는 폴더에서 치세요. 토큰·비밀번호는 채팅이나 문서에 적지 마세요.",
      },
      {
        tool: "Cloudflare",
        title: "내 도메인 연결 (선택)",
        text: "도메인이 있으면 Cloudflare 대시보드 → Workers → 설정 → 도메인에서 연결합니다.",
        links: [{ label: "Cloudflare 대시보드", href: "https://dash.cloudflare.com/" }],
      },
      {
        tool: "검색 등록",
        title: "③ 네이버·구글에 등록",
        shots: [site("t-searchadvisor.webp", "네이버 서치어드바이저", "네이버 서치어드바이저"), site("t-gsc.webp", "구글 서치 콘솔", "구글 서치 콘솔")],
        links: [{ label: "네이버 서치어드바이저", href: "https://searchadvisor.naver.com/" }, { label: "구글 서치 콘솔", href: "https://search.google.com/search-console/about" }],
      },
      {
        tool: "마지막 확인",
        title: "올린 뒤 직접 눌러 보기",
        chips: ["첫 화면", "상담 버튼", "휴대폰 화면"],
      },
    ],
  },

  pricing: {
    result: "처음은 무료로. 기능이 늘 때 올립니다.",
    steps: [
      {
        tool: "무료로 시작",
        title: "작은 홈페이지·랜딩페이지",
        chips: ["Cloudflare Workers 무료 요금제", "방문 적음", "기능 단순"],
      },
      {
        tool: "유료로 올릴 때",
        title: "데이터·파일·자동 실행이 늘 때",
        chips: ["데이터베이스", "파일 저장", "자동 실행", "로그 보관"],
        text: "Workers 유료는 계정당 월 최소 5달러부터입니다(공식 문서, 2026-12-08 갱신본 기준).",
        shots: [site("t-cf-pricing.webp", "Cloudflare Workers 요금 공식 문서", "공식 문서: '$5 USD per month' 부분. 결제 전 꼭 다시 확인하세요.")],
        links: [{ label: "Workers 요금 공식 문서", href: "https://developers.cloudflare.com/workers/platform/pricing/" }],
      },
      {
        tool: "따로 드는 돈",
        title: "AI 툴 요금 · 도메인 비용",
        text: "AI 툴은 쓰는 만큼 달라집니다. 한 달 써 보고 매일 쓰게 되면 올리세요.",
        links: [{ label: "Claude 요금제", href: "https://claude.com/pricing" }],
      },
    ],
  },

  help: {
    result: "세 가지만 남기면 원인을 빨리 찾습니다.",
    steps: [
      {
        tool: "남길 것",
        title: "이 세 가지",
        chips: ["① 무엇을 만들려 했나", "② 어디서 막혔나", "③ 그 화면 캡처"],
        text: "쓰신 지시문이 있으면 같이 붙여 주세요.",
      },
      {
        tool: "예시",
        title: "이렇게 남겨 주세요",
        boxLabel: "상담 요청에 이렇게 적기",
        prompt: `만들려던 것: 반찬가게 홈페이지 (웹사이트 레시피 따라 함)
막힌 곳: 7번 인터넷에 올리기에서 빨간 오류가 나옵니다
쓴 명령: npx wrangler deploy --assets . --name banchan --dry-run
첨부: 오류 화면 캡처 1장`,
      },
      {
        tool: "상담",
        title: "시간이 아까우면 맡기세요",
        text: "창업 단계에서는 본업에 시간을 쓰고, 페이지는 맡기셔도 됩니다.",
        links: [{ label: "상담 요청하기", href: "/contact?service=consult" }],
      },
    ],
  },
};
