import type { Metadata } from "next";
import { MascotTip } from "../components/Mascot";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";

export const metadata:Metadata={title:"회사 소개",description:"애드블스는 은퇴 후 사업을 시작하려는 분을 위해 온라인·SNS광고대행, 웹사이트 제작(검색형 홈페이지·랜딩·상세페이지·붙박이형 그룹웨어), 업무 자동화 컨설팅을 한 팀에서 연결해, 광고부터 상담과 업무 처리까지 문의가 끊기지 않게 설계하는 웹솔루션 회사입니다.",alternates:{canonical:"/about"}};

export default function About(){return <><InnerHeader path="/about" eyebrow="회사 소개" title="퇴직을 앞두고 은퇴 후 사업을 고민하신다면" description="경험은 충분한데 온라인·광고·홈페이지는 처음이라 어디서 시작할지 막막하신가요. 애드블스는 퇴직을 앞둔 분이 은퇴 후 사업을 준비할 때, 문의가 끊기지 않게 처음부터 끝까지 잇는 서비스를 제공합니다. 온라인·SNS광고대행, 웹사이트 제작, 업무 자동화 컨설팅을 따로 맡기지 마세요. 고객이 찾고, 문의하고, 답받고, 기록으로 남는 전 과정을 한 팀이 설계합니다."/><main className="content-shell">
  <h2>이런 상태라면 구조 문제입니다</h2>
  <ul>
    <li>사업은 시작했는데 고객이 어디서 오는지 모릅니다.</li>
    <li>광고비는 나가는데 상담 신청은 그대로입니다.</li>
    <li>홈페이지는 있는데 검색하면 경쟁사가 먼저 나옵니다.</li>
    <li>문의가 와도 답이 늦어 고객을 놓칩니다.</li>
    <li>광고, 홈페이지, 상담이 따로 놀아 어디서 고객이 새는지 보이지 않습니다.</li>
    <li>디지털 도구가 낯설어 같은 반복 업무에 매일 사람이 묶입니다.</li>
  </ul>
  <p>퇴직을 앞두고 은퇴 후 사업을 고민하거나, 이미 시작하셨다면 업력에서 오는 경험은 강점이지만, 고객을 만나는 방식은 예전과 다릅니다. 문제는 광고, 홈페이지, 상담, 업무를 각각 따로 맡길 때 생깁니다. 조각 사이에서 고객이 새는데, 어디서 새는지 보이지 않기 때문입니다.</p>

  <h2>애드블스는 조각이 아니라 연결을 만듭니다</h2>
  <ol>
    <li><strong>찾게 합니다</strong> — 검색형 홈페이지와 온라인·SNS광고로 고객이 먼저 찾게 합니다.</li>
    <li><strong>문의하게 합니다</strong> — 광고 문구와 이어지는 랜딩페이지로 상담 신청까지 연결합니다.</li>
    <li><strong>놓치지 않습니다</strong> — 24시간 AI 상담 챗봇과 상담 구조로 영업시간 외 문의까지 받습니다.</li>
    <li><strong>남기고 줄입니다</strong> — 붙박이형 그룹웨어와 업무 자동화로 기록은 남기고 반복은 줄입니다.</li>
  </ol>
  <p>디지털 도구가 처음이어도 괜찮습니다. 무엇을 왜 쓰는지는 한 팀이 처음부터 끝까지 보고 설명하고, 사업하시는 분은 본업에 집중하시면 됩니다.</p>

  <h2>애드블스가 하는 일</h2>
  <ul>
    <li><a href="/solutions/ads">온라인·SNS광고대행</a> — 네이버·구글·메타·당근 광고를 클릭이 아니라 문의·구매 기준으로 운영합니다.</li>
    <li><a href="/solutions/homepage">웹사이트 제작</a> — 검색에 노출되는 구조의 홈페이지, 랜딩페이지·상세페이지, 회사 방식에 맞춘 붙박이형 그룹웨어를 만듭니다.</li>
    <li><a href="/solutions/automation">업무 자동화 컨설팅</a> — 반복 업무 자동화와 24시간 AI 상담 챗봇을 설계·구축합니다.</li>
  </ul>

  <MascotTip pose="wave">안녕하세요, 애드블스 안내 로봇 애디예요. 광고·홈페이지·자동화를 따로따로 맡기지 않고, 한 팀에서 이어서 설계해요.</MascotTip>

  <h2>상담 신청</h2>
  <p>퇴직을 앞두고 은퇴 후 사업을 고민 중이시거나 이미 시작하셨다면, 지금 광고, 홈페이지, 상담 중 어디서 고객이 새는지부터 함께 확인합니다. 업종과 현재 상태를 남겨 주세요.</p>
  <div className="hero-actions">
    <a className="primary-button" href="/contact?service=consult">상담 신청하기 <span aria-hidden="true">→</span></a>
    <a className="text-button" href="mailto:contact@adbles.com">contact@adbles.com</a>
  </div>
</main><SiteFooter/></>}
