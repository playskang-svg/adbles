// 레시피 상세 페이지의 "따라 하기" 단계.
// 화면 캡처(public/recipe-shots)는 2026-12-18에 이 PC에서 Claude Code(v2.1)로 실제로 따라 하며 찍은 것이다.
// 캡처가 없는 단계는 직접 돌려 보지 않은 지시문이라, 결과를 약속하지 말고 "이렇게 시키세요" 수준으로만 쓴다.
// 예시 가게(엄마손 반찬, 바른몸 시니어 요가, 들녘 참기름)는 설명용 가상 가게다.

export type WalkShot = { src: string; alt: string; w: number; h: number; caption?: string; phone?: boolean };
export type WalkStep = {
  tool: string;            // 어느 툴에서 하는지(배지)
  title: string;
  text: string;
  command?: string;        // 터미널에 치는 명령
  prompt?: string;         // AI에게 붙여넣는 지시문
  shots?: WalkShot[];
  tip?: string;
};
export type Walkthrough = { example: string; result: string; minutes: string; steps: WalkStep[] };

const S = "/recipe-shots/";
const term = (file: string, alt: string, caption?: string): WalkShot => ({ src: S + file, alt, w: 944, h: 608, caption });
const phone = (file: string, alt: string, caption?: string, h = 843, w = 390): WalkShot => ({ src: S + file, alt, w, h, caption, phone: true });

// 준비물: 모든 레시피 공통
export const walkPrep = [
  { name: "터미널", how: "윈도우 시작 메뉴에서 '터미널'을 검색해 엽니다. 맥은 '터미널' 앱입니다.", href: "" },
  { name: "Claude Code", how: "AI 코딩 도구입니다. 설치 방법은 공식 안내를 따르세요. Claude 계정이 필요합니다.", href: "https://github.com/anthropics/claude-code" },
  { name: "Node.js", how: "인터넷에 올리는 명령(npx wrangler)을 쓸 때 필요합니다. LTS 버전을 설치하세요.", href: "https://nodejs.org/ko" },
  { name: "Cloudflare 계정", how: "만든 사이트를 무료로 공개할 곳입니다. 올릴 때만 있으면 됩니다.", href: "https://dash.cloudflare.com/sign-up" },
];

const websitePrompt = `천안 쌍용동에서 반찬가게 '엄마손 반찬'을 합니다.
'천안 반찬가게', '쌍용동 반찬'으로 검색한 손님이 보고 바로 전화할 수 있는 홈페이지를 index.html 한 파일로 만들어 주세요.
1. 첫 화면: 가게 이름, 한 줄 소개, 큰 전화 버튼(010-0000-0000)
2. 오늘의 반찬 6가지 카드(이름, 가격 자리)
3. 영업시간, 위치, 주차 안내
4. 자주 묻는 질문 3개
5. 휴대폰에서 보기 좋게, 글자는 크게
6. 제목과 설명(meta description)에 검색어를 넣어 주세요`;

const deployStep: WalkStep = {
  tool: "터미널",
  title: "인터넷에 올립니다 (Cloudflare)",
  text: "Claude Code를 /exit 로 닫고, 같은 폴더에서 아래 명령을 칩니다. 먼저 끝에 --dry-run 을 붙여 시험으로 돌려 보고, 문제가 없으면 --dry-run 을 빼고 다시 실행하면 실제로 올라갑니다.",
  command: "npx wrangler deploy --assets . --name eommason-banchan --compatibility-date 2026-12-01 --dry-run",
  shots: [term("w-10-deploy.webp", "npx wrangler deploy --dry-run 실행 결과 화면", "'Ok to proceed? (y)'가 나오면 y 를 누릅니다. 마지막에 '--dry-run: exiting now'가 나오면 시험 통과입니다.")],
  tip: "--name 뒤의 이름이 주소의 앞부분이 됩니다. 올릴 파일만 들어 있는 폴더에서 실행하세요. 처음 실제로 올릴 때는 Cloudflare 로그인 창이 열립니다.",
};

export const walkthroughs: Record<string, Walkthrough> = {
  "recipe-website": {
    example: "천안 쌍용동 반찬가게 '엄마손 반찬'(예시)",
    result: "검색어가 들어간 한 페이지 홈페이지 + 휴대폰 아래 고정 전화·카톡 버튼",
    minutes: "AI 작업 약 1분 30초 (처음 만들기 55초 + 고치기 30초)",
    steps: [
      {
        tool: "네이버 검색창",
        title: "손님이 찾는 말부터 적습니다",
        text: "네이버 검색창에 '지역 + 업종'을 천천히 입력해 보세요. 아래로 펼쳐지는 자동완성이 손님이 실제로 많이 찾는 말입니다. 그중 내 가게에 맞는 말 2~3개를 메모해 둡니다.",
        shots: [{ src: S + "w-01-search.webp", alt: "네이버 검색창에 '천안 반찬'을 입력하자 '천안 반찬가게', '천안 반찬배달' 등 자동완성이 펼쳐진 화면", w: 888, h: 575, caption: "'천안 반찬'만 쳐도 '천안 반찬가게', '천안 반찬배달'이 나옵니다. 이 말들을 홈페이지 제목에 넣을 겁니다." }],
      },
      {
        tool: "터미널",
        title: "폴더를 만들고 Claude Code를 엽니다",
        text: "터미널을 열고 아래 세 줄을 한 줄씩 칩니다. 사이트 파일이 이 폴더 안에 만들어집니다.",
        command: "mkdir banchan-site\ncd banchan-site\nclaude",
        shots: [
          term("w-02-firstrun.webp", "Claude Code를 처음 실행하면 나오는 화면 색 고르기", "처음 한 번만: 화면 색을 고르라고 합니다. 그냥 Enter 를 누르세요. 안내 문구가 몇 번 더 나오면 계속 Enter."),
          term("w-03-ready.webp", "Claude Code 준비 완료 화면, 맨 아래에 입력 칸이 보인다", "준비 완료 화면입니다. 맨 아래 ❯ 표시가 있는 칸에 지시를 적습니다."),
        ],
      },
      {
        tool: "Claude Code",
        title: "이 지시문을 그대로 붙여넣고 Enter",
        text: "아래 상자의 '복사' 버튼을 누르고, Claude Code 입력 칸에서 마우스 오른쪽 클릭(또는 Ctrl+V)으로 붙여넣습니다. 가게 이름·동네·전화번호만 내 것으로 바꾸세요.",
        prompt: websitePrompt,
        shots: [term("w-04-pasted.webp", "지시문을 붙여넣자 입력 칸에 [Pasted text #1 +7 lines]로 줄여 보이는 화면", "여러 줄을 붙여넣으면 '[Pasted text #1 +7 lines]'처럼 줄여 보입니다. 정상입니다. Enter 를 누르세요.")],
      },
      {
        tool: "Claude Code",
        title: "만드는 동안 기다립니다",
        text: "Claude Code가 index.html 파일을 직접 만들고 고칩니다. 중간에 무언가 물어보면 읽고 답하면 됩니다. 이 예시는 55초 걸렸습니다.",
        shots: [term("w-05-working.webp", "Claude Code가 index.html을 만들며 바뀐 줄을 초록·빨강으로 보여 주는 화면", "초록 줄은 새로 쓴 부분, 빨간 줄은 지운 부분입니다. 코드는 몰라도 됩니다.")],
      },
      {
        tool: "브라우저",
        title: "만든 화면을 열어 봅니다",
        text: "폴더에 생긴 index.html 을 더블클릭하면 브라우저로 열립니다. 컴퓨터 화면과 휴대폰 화면을 둘 다 확인하세요. 크롬에서 F12 를 누른 뒤 휴대폰 모양 아이콘을 누르면 휴대폰 크기로 볼 수 있습니다.",
        shots: [
          { src: S + "w-06-result-pc.webp", alt: "Claude Code가 만든 엄마손 반찬 홈페이지 컴퓨터 화면", w: 1200, h: 750, caption: "컴퓨터 화면: 가게 이름, 전화 주문 버튼, 오늘의 반찬 카드" },
          phone("w-07-result-m.webp", "같은 홈페이지의 휴대폰 화면", "휴대폰 화면: 아래에 전화 버튼이 따라다닙니다."),
        ],
      },
      {
        tool: "Claude Code",
        title: "고칠 곳은 '화면 기준'으로 말합니다",
        text: "코드를 몰라도 됩니다. 눈에 보이는 위치와 바라는 모양을 적으면 됩니다. 이 예시에서는 휴대폰 아래 버튼에 카카오톡 문의를 추가했습니다.",
        prompt: `배경 색은 그대로 두세요.
휴대폰 맨 아래 고정된 전화 버튼 옆에 '카카오톡 문의' 버튼을 반반으로 나란히 넣어 주세요. 링크는 나중에 바꿀 수 있게 # 으로 두세요.`,
        shots: [
          term("w-08-fix-prompt.webp", "수정 지시를 입력하자 Claude Code가 index.html을 고치기 시작한 화면", "지시를 넣으면 바로 고치기 시작합니다. 중간에 영어 안내가 섞여 나와도 신경 쓰지 않아도 됩니다."),
          phone("w-09-fix-result.webp", "수정 후 휴대폰 화면, 아래에 전화하기와 카카오톡 문의 버튼이 반반으로 보인다", "30초 뒤: 아래 버튼이 '전화하기 | 카카오톡 문의'로 바뀌었습니다."),
        ],
        tip: "한 번에 하나씩 고치세요. 여러 가지를 한꺼번에 시키면 무엇이 바뀌었는지 확인하기 어렵습니다.",
      },
      deployStep,
      {
        tool: "검색 등록",
        title: "올린 뒤 검색에 등록합니다",
        text: "공개한 주소를 네이버 서치어드바이저와 구글 서치 콘솔에 등록해야 검색에 나오기 시작합니다. 등록 방법은 '배포하고 공개하기' 글에 정리했습니다.",
      },
    ],
  },

  "recipe-landing": {
    example: "천안 '바른몸 시니어 요가' 무료 체험 신청(예시)",
    result: "질문형 제목 + 버튼 하나 + 신청 양식으로 된 한 페이지",
    minutes: "AI 작업 약 45초",
    steps: [
      {
        tool: "메모장",
        title: "손님이 할 일을 딱 하나 정합니다",
        text: "랜딩페이지는 '한 가지 행동'만 시키는 페이지입니다. 전화, 상담 신청, 무료 체험 신청 중 하나만 고르세요. 버튼도 그 하나만 둡니다.",
        tip: "예시: '50~60대가 무료 체험 1회를 신청한다'",
      },
      {
        tool: "터미널",
        title: "새 폴더에서 Claude Code를 엽니다",
        text: "페이지마다 폴더를 따로 만드세요. 처음 쓰는 분은 '웹사이트 레시피'의 2번 단계 화면을 먼저 보세요.",
        command: "mkdir yoga-landing\ncd yoga-landing\nclaude",
      },
      {
        tool: "Claude Code",
        title: "이 지시문을 붙여넣습니다",
        text: "핵심은 6번 줄입니다. '버튼은 하나만, 다른 링크는 넣지 말라'고 분명히 적어야 손님이 딴 데로 새지 않습니다.",
        prompt: `천안에서 '바른몸 시니어 요가'를 운영합니다. 50~60대 무료 체험 1회 신청을 받는 랜딩페이지를 index.html 한 파일로 만들어 주세요.
1. 첫 화면: 고민을 묻는 큰 질문 제목 + '무료 체험 신청' 버튼 하나
2. 이런 분께 맞습니다 3가지
3. 수업 방식과 시간표
4. 신청 양식: 이름, 연락처, 희망 요일 (보내기는 아직 동작 안 해도 됩니다)
5. 자주 묻는 질문 3개
6. 버튼은 '무료 체험 신청' 하나만, 다른 곳으로 가는 링크는 넣지 마세요
7. 휴대폰에서 보기 좋게`,
        shots: [term("l-01-done.webp", "Claude Code가 작업을 마치고 무엇을 바꿨는지 한국어로 설명한 화면", "끝나면 무엇을 만들고 바꿨는지 한국어로 정리해 줍니다. 이 예시는 45초 걸렸습니다.")],
      },
      {
        tool: "브라우저",
        title: "휴대폰 화면으로 확인합니다",
        text: "랜딩페이지는 대부분 휴대폰으로 봅니다. 첫 화면에 질문과 버튼이 한눈에 보이는지, 버튼을 누르면 신청 양식으로 내려가는지 확인하세요.",
        shots: [
          phone("l-02-top.webp", "요가 랜딩페이지 첫 화면, '무릎, 허리, 어깨… 요즘 몸이 예전 같지 않으신가요?' 제목과 무료 체험 신청 버튼", "첫 화면: 고민을 묻는 질문 + 버튼 하나", 1055, 488),
          phone("l-03-form.webp", "요가 랜딩페이지 신청 양식, 이름·연락처·희망 요일 입력 칸", "신청 양식: 이름, 연락처, 희망 요일", 1055, 488),
        ],
      },
      {
        tool: "Claude Code",
        title: "신청이 실제로 오게 연결합니다",
        text: "지금 양식은 모양만 있습니다. 신청을 어디서 받을지(이메일, 구글 시트, 카카오톡 채널 등) 먼저 정하고, 정한 곳을 적어 시키세요. 연결한 뒤에는 꼭 직접 한 번 신청해 보고 실제로 도착하는지 확인하세요.",
        prompt: `신청 양식을 보내면 [받을 곳: 예) 구글 시트]로 들어오게 연결해 주세요.
보낸 뒤에는 '신청이 접수되었습니다. 하루 안에 연락드립니다.' 문구를 보여 주세요.
연결에 필요한 계정 설정이 있으면 제가 할 일을 순서대로 알려 주세요.`,
        tip: "이 단계는 받을 곳마다 방법이 달라 화면 캡처 대신 지시문만 드립니다. 막히면 상담을 요청하세요.",
      },
      { ...deployStep, command: "npx wrangler deploy --assets . --name yoga-landing --compatibility-date 2026-12-01 --dry-run", shots: undefined, text: "웹사이트 레시피와 같은 방법입니다. 시험(--dry-run)으로 먼저 돌려 보고, 문제가 없으면 --dry-run 을 빼고 실행하세요." },
    ],
  },

  "recipe-detail": {
    example: "국산 참깨 '들녘 참기름 300ml'(예시)",
    result: "고민 → 해법 → 과정 → 쓰는 법 → 보관 → 질문 → 구매 순서의 세로로 긴 상세페이지",
    minutes: "AI 작업 약 50초",
    steps: [
      {
        tool: "Claude Code",
        title: "순서를 정해 주고 만들게 합니다",
        text: "상세페이지는 순서가 전부입니다. 지시문 1번 줄처럼 순서를 정해 주세요. 2번 줄이 중요합니다. 사진 자리에 '무엇을 찍을지' 적게 하면 그대로 촬영 목록이 됩니다.",
        command: "mkdir sesame-detail\ncd sesame-detail\nclaude",
        prompt: `국산 참깨로 짠 '들녘 참기름 300ml' 상품 상세페이지를 index.html 한 파일로 만들어 주세요.
1. 순서: 손님의 고민 → 해법 → 만드는 과정 → 쓰는 법 → 보관법 → 자주 묻는 질문 → 구매 버튼
2. 사진 자리는 회색 상자로 두고, 상자 안에 무엇을 찍을지 글로 적어 주세요
3. 확인되지 않은 효능, 가짜 후기는 넣지 마세요
4. 휴대폰 폭 기준으로 세로로 길게, 글자는 크게`,
        shots: [term("d-01-working.webp", "상세페이지 지시문을 넣고 Claude Code가 작업 중인 화면", "지시문이 그대로 보이고, 아래에 작업 중 표시가 돕니다.")],
      },
      {
        tool: "브라우저",
        title: "사진 자리에 적힌 대로 찍을 목록을 얻습니다",
        text: "만든 페이지를 열면 회색 상자마다 어떤 사진을 찍을지 적혀 있습니다. 이 목록 그대로 휴대폰으로 찍으면 됩니다.",
        shots: [
          phone("d-02-top.webp", "참기름 상세페이지 첫 화면과 대표 사진 자리 설명", "대표 사진 자리: '나무 식탁 위 참기름 한 병, 창가 자연광으로 정면 촬영'처럼 적혀 있습니다.", 1055, 488),
          phone("d-03-body.webp", "참기름 상세페이지 해법 부분과 아래 고정 구매하기 버튼", "아래에는 구매하기 버튼이 따라다닙니다.", 1055, 488),
        ],
      },
      {
        tool: "휴대폰 카메라",
        title: "목록대로 찍어 폴더에 넣습니다",
        text: "사진은 직접 찍은 것이 가장 좋습니다. 폴더 안에 photos 폴더를 만들고 1.jpg, 2.jpg처럼 순서대로 이름을 붙여 넣으세요. 그다음 아래처럼 시킵니다.",
        prompt: `photos 폴더에 넣은 사진 1.jpg부터 순서대로 회색 사진 자리에 넣어 주세요.
사진이 휴대폰에서 너무 무겁지 않게 크기를 맞춰 주세요.`,
      },
      {
        tool: "미리캔버스",
        title: "부족한 이미지만 보완합니다",
        text: "가격표, 구성 안내처럼 글이 들어간 이미지는 미리캔버스 템플릿으로 만들면 빠릅니다. 만든 이미지를 photos 폴더에 넣고 같은 방법으로 넣게 하세요.",
        tip: "확인하지 않은 효능, 받은 적 없는 후기, 근거 없는 '1위' 표현은 넣지 마세요. 광고 심사와 신뢰 모두에서 손해입니다.",
      },
      { ...deployStep, command: "npx wrangler deploy --assets . --name sesame-detail --compatibility-date 2026-12-01 --dry-run", shots: undefined, text: "스마트스토어 등 판매처에 올릴 때는 이 페이지를 캡처해 이미지로 쓰고, 내 사이트에 둘 때는 웹사이트 레시피와 같은 방법으로 올립니다." },
    ],
  },

  "recipe-groupware": {
    example: "직원 5명 회사의 사내 공지 게시판(예시)",
    result: "목록·글쓰기·읽기, 중요 공지 상단 고정이 되는 시험용 게시판",
    minutes: "AI 작업 약 30초",
    steps: [
      {
        tool: "메모장",
        title: "매일 하는 일부터 적습니다",
        text: "기능 목록부터 만들지 마세요. '공지는 카톡방에 올리고, 중요한 건 다시 묻는다'처럼 지금 일하는 순서를 적고, 그중 가장 자주 반복되는 하나만 고릅니다. 이 예시는 '사내 공지'입니다.",
      },
      {
        tool: "Claude Code",
        title: "작은 기능 하나만 만들게 합니다",
        text: "처음에는 저장을 브라우저(localStorage)로 하는 시험판으로 만들어, 화면과 순서가 맞는지부터 봅니다.",
        command: "mkdir notice-board\ncd notice-board\nclaude",
        prompt: `직원 5명 회사에서 쓸 사내 공지 게시판을 index.html 한 파일로 만들어 주세요.
1. 글 목록, 글쓰기, 글 읽기 화면
2. 항목: 제목, 작성자, 날짜, 내용
3. '중요 공지'로 표시한 글은 목록 맨 위에 고정
4. 데이터는 시험용으로 브라우저(localStorage)에 저장
5. 예시 글 3개를 미리 넣어 주세요
6. 컴퓨터와 휴대폰 모두에서 보기 좋게`,
        shots: [term("g-01-working.webp", "게시판 지시문을 넣고 Claude Code가 작업 중인 화면")],
      },
      {
        tool: "Claude Code",
        title: "끝난 뒤 '제외한 것'을 꼭 읽습니다",
        text: "작업이 끝나면 만든 것과 빠진 것을 알려 줍니다. 이 예시에서는 '저장이 기기마다 따로 돼서, 직원 5명이 같은 글을 보려면 서버나 데이터베이스가 필요하다'고 알려 줬습니다. 이게 다음 단계입니다.",
        shots: [term("g-02-done.webp", "Claude Code가 게시판을 만든 뒤 화면·항목·저장 방식과 제외한 것을 정리한 화면", "이 예시는 31초 걸렸습니다.")],
      },
      {
        tool: "브라우저",
        title: "직원 눈으로 써 봅니다",
        text: "index.html 을 열어 직접 글을 써 보고, 중요 공지가 맨 위로 올라가는지 확인하세요.",
        shots: [
          { src: S + "g-03-list.webp", alt: "사내 공지 게시판 목록 화면, 중요 표시 글이 맨 위에 있다", w: 1200, h: 785, caption: "목록: '중요' 글이 맨 위에 고정됩니다." },
          { src: S + "g-04-write.webp", alt: "사내 공지 게시판 글쓰기 화면, 제목·작성자·내용과 중요 공지 체크", w: 1200, h: 785, caption: "글쓰기: 중요 공지 체크 칸이 있습니다." },
        ],
      },
      {
        tool: "Claude Code",
        title: "직원이 함께 쓰게 바꿉니다",
        text: "화면이 마음에 들면 저장 위치를 Cloudflare D1 데이터베이스로 옮깁니다. 직원 정보가 들어가는 순간부터는 로그인과 권한이 꼭 필요합니다.",
        prompt: `이 게시판을 Cloudflare Workers와 D1 데이터베이스에 저장하도록 바꿔 주세요.
지금 화면과 기능은 그대로 두세요.
직원만 볼 수 있게 로그인은 다음 단계에서 따로 할 테니, 그 전까지는 공개 주소로 올리지 말아 주세요.
제가 Cloudflare에서 해야 할 설정이 있으면 순서대로 알려 주세요.`,
        tip: "회사 자료가 들어가는 그룹웨어는 로그인·권한·백업을 먼저 점검하세요. 이 단계부터는 상담을 받는 편이 안전합니다.",
      },
    ],
  },
};
