"use client";

import { useState } from "react";
import {
  MOVING_SPECIALTY_PRESETS,
  getMovingPhoneHref,
  type MovingCompany,
} from "../../lib/moving-companies";
import { MovingNoticePopup } from "./MovingNoticePopup";

const CHECKLIST_ITEMS = [
  { title: "귀중품·서류 따로 챙기기", desc: "현금, 통장, 계약서, 신분증은 직접 들고 이동하세요." },
  { title: "냉장고 비우고 전원 끄기", desc: "음식은 전날까지 정리하고, 이사 당일 아침 전원을 끄세요." },
  { title: "세탁기 물 빼기", desc: "호스를 분리해 남은 물을 비워 두면 운반이 안전합니다." },
  { title: "관리사무소에 엘리베이터 예약", desc: "이사 날짜와 시간을 알리고 사용 가능 시간을 확인하세요." },
  { title: "버릴 가구·가전 정리", desc: "대형 폐기물은 미리 신고해 이사 당일 혼선을 줄이세요." },
  { title: "새집 가구 배치도 정하기", desc: "침대, 소파, 책상 자리를 미리 정하면 배치가 빨라집니다." },
  { title: "주소 변경·우편물 전환 신청", desc: "은행, 카드, 구독 서비스 주소를 새집으로 바꾸세요." },
  { title: "당일 입을 옷·세면도구 분리", desc: "첫날 밤에 쓸 물건은 따로 가방에 담아 두세요." },
] as const;

export function MovingCompanyView({
  company,
  faqItems,
}: {
  company: MovingCompany;
  faqItems: Array<{ q: string; a: string }>;
}) {
  const [checked, setChecked] = useState<boolean[]>(() => CHECKLIST_ITEMS.map(() => false));
  const preset = MOVING_SPECIALTY_PRESETS[company.specialty] || MOVING_SPECIALTY_PRESETS.general;
  const phoneHref = getMovingPhoneHref(company.phone);
  const extraKws = (company.extraKeywords || []).filter(Boolean);
  const doneCount = checked.filter(Boolean).length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);
  const truckName = company.name.length > 9 ? company.name.slice(0, 9) : company.name;
  const hasCoords = typeof company.lat === "number" && typeof company.lng === "number";
  const osmUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${(company.lng! - 0.006).toFixed(5)}%2C${(company.lat! - 0.004).toFixed(5)}%2C${(company.lng! + 0.006).toFixed(5)}%2C${(company.lat! + 0.004).toFixed(5)}&layer=mapnik&marker=${company.lat!.toFixed(5)}%2C${company.lng!.toFixed(5)}`
    : null;

  const toggle = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="pm-site">
      <header className="hd">
        <div className="wrap">
          <a className="logo" href="#top" aria-label={`${company.name} 처음으로`}>
            <span className="mark" aria-hidden="true">▦</span>
            <span>
              {company.name} <small>{company.region}</small>
            </span>
          </a>
          <nav className="nav" aria-label="주요 메뉴">
            <a href="#service">이사 종류</a>
            <a href="#process">진행 과정</a>
            <a href="#quote">견적 기준</a>
            <a href="#checklist">준비물</a>
            <a href="#faq">자주 묻는 질문</a>
            <a href="#location">오시는 길</a>
          </nav>
          {phoneHref ? (
            <a className="btn btn-a" href={phoneHref}>전화 상담</a>
          ) : (
            <a className="btn btn-a" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">플레이스 열기</a>
          )}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div>
              <p className="kick">{company.regionFull} · {preset.kicker}</p>
              <h1>
                짐 싸는 것부터
                <br />
                새집 정리까지,
                <br />
                <b>이사 하루를 통째로</b>
                <br />
                맡기세요
              </h1>
              <p className="sub">{preset.heroSub}</p>
              <div className="row">
                {phoneHref ? (
                  <a className="btn btn-a" href={phoneHref}>전화 상담하기</a>
                ) : null}
                <a className="btn btn-g" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
                  네이버 플레이스 ↗
                </a>
                {company.blogUrl ? (
                  <a className="btn btn-ln" href={company.blogUrl} target="_blank" rel="noopener noreferrer">
                    블로그 가기 ↗
                  </a>
                ) : null}
                {company.instaUrl ? (
                  <a className="btn btn-ln" href={company.instaUrl} target="_blank" rel="noopener noreferrer">
                    인스타그램 ↗
                  </a>
                ) : null}
              </div>
              <ul className="points">
                <li><span className="tick" aria-hidden="true">✓</span>{company.regionFull} 중심</li>
                <li><span className="tick" aria-hidden="true">✓</span>현장 확인 후 견적 확정</li>
                <li><span className="tick" aria-hidden="true">✓</span>안전 포장 · 가구 배치</li>
              </ul>
            </div>

            <figure className="hero-art">
              <svg viewBox="0 0 560 380" role="img" aria-label={`${company.name} 이사 트럭 일러스트`}>
                <circle cx="478" cy="62" r="34" fill="#f6b04a" />
                <rect x="0" y="318" width="560" height="10" rx="5" fill="#e3d9c6" />
                <g fill="#cfe0d4">
                  <rect x="18" y="150" width="86" height="168" rx="6" />
                  <rect x="452" y="120" width="92" height="198" rx="6" />
                </g>
                <g fill="#fffdf8">
                  <rect x="34" y="172" width="20" height="24" />
                  <rect x="66" y="172" width="20" height="24" />
                  <rect x="34" y="212" width="20" height="24" />
                  <rect x="66" y="212" width="20" height="24" />
                  <rect x="470" y="144" width="22" height="26" />
                  <rect x="504" y="144" width="22" height="26" />
                  <rect x="470" y="188" width="22" height="26" />
                  <rect x="504" y="188" width="22" height="26" />
                </g>
                <g className="truck">
                  <rect x="128" y="150" width="238" height="132" rx="12" fill="#17352c" />
                  <rect x="128" y="150" width="238" height="34" rx="12" fill="#1e6b52" />
                  <text x="150" y="236" fontFamily="Pretendard,sans-serif" fontSize="26" fontWeight="900" fill="#faf6ef">
                    {truckName}
                  </text>
                  <text x="152" y="264" fontFamily="Pretendard,sans-serif" fontSize="15" fontWeight="700" fill="#f6b04a">
                    {preset.truckTag}
                  </text>
                  <path d="M366 196h52l38 44v42h-90z" fill="#e8890c" />
                  <path d="M378 208h34l26 30h-60z" fill="#cfe6ef" />
                  <rect x="366" y="268" width="90" height="14" fill="#cf7606" />
                  <circle cx="186" cy="292" r="27" fill="#17352c" />
                  <circle cx="186" cy="292" r="12" fill="#faf6ef" />
                  <circle cx="402" cy="292" r="27" fill="#17352c" />
                  <circle cx="402" cy="292" r="12" fill="#faf6ef" />
                </g>
                <g>
                  <rect x="52" y="262" width="56" height="56" rx="6" fill="#d9a05b" />
                  <path d="M52 282h56M80 262v56" stroke="#b97f3e" strokeWidth="5" />
                  <rect x="66" y="214" width="44" height="44" rx="6" fill="#e8bc7d" />
                  <path d="M66 230h44M88 214v44" stroke="#c99a55" strokeWidth="4" />
                  <rect x="462" y="272" width="48" height="48" rx="6" fill="#d9a05b" />
                  <path d="M462 290h48M486 272v48" stroke="#b97f3e" strokeWidth="5" />
                </g>
              </svg>
              <figcaption>{company.name} · 포장 · 운반 · 배치 · 정리 안내</figcaption>
            </figure>
          </div>
        </section>

        <section id="worry">
          <div className="wrap">
            <p className="kick">이사 앞두고 이런 걱정, 하셨죠?</p>
            <h2 className="h2">걱정되는 부분부터<br />먼저 해결합니다</h2>
            {extraKws.length > 0 ? (
              <div className="kw-chips" aria-label="전문 분야 키워드">
                {extraKws.map((kw) => (
                  <span key={kw} className="kw-chip">#{kw}</span>
                ))}
              </div>
            ) : null}
            <div className="worries">
              <article className="worry">
                <p className="q">짐이 많아서 엄두가 안 나요</p>
                <p>옷장 속 옷부터 주방 잔짐까지, 어디서부터 손대야 할지 막막하시죠.</p>
                <p className="a"><b>포장부터 맡기세요.</b> 옷·그릇·잔짐을 분류해 포장하고 새집 배치와 정리까지 체계적으로 돕습니다.</p>
              </article>
              <article className="worry">
                <p className="q">가구·가전이 다칠까 봐 걱정돼요</p>
                <p>냉장고, 세탁기, 장롱처럼 크고 무거운 짐은 옮기다 흠집 나기 쉽습니다.</p>
                <p className="a"><b>전용 보강재로 감쌉니다.</b> 가구 모서리와 가전을 보호하고, 작업 전후 상태를 함께 확인합니다.</p>
              </article>
              <article className="worry">
                <p className="q">견적이 업체마다 너무 달라요</p>
                <p>전화로는 싸게 부르고, 당일에 추가 비용을 요구할까 봐 불안하시죠.</p>
                <p className="a"><b>조건을 먼저 확인합니다.</b> 짐 양과 층수·사다리차 여부를 미리 체크해 투명한 견적 기준을 안내합니다.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="svc-sec" id="service">
          <div className="wrap">
            <p className="kick">이사 종류</p>
            <h2 className="h2">집 크기·상황에 맞춰<br />골라 맡기세요</h2>
            <p className="lead">어떤 이사가 맞는지 모르겠다면 상담 때 짐 양과 일정만 알려 주세요. 맞는 방식으로 안내해 드립니다.</p>
            <div className="svc">
              <article className="card">
                <h3>가정이사 · 포장이사</h3>
                <p>아파트·주택으로 옮기는 가족 이사. 포장부터 새집 정리까지 전 과정을 맡깁니다.</p>
                <ul>
                  <li>옷·그릇·잔짐 분류 포장</li>
                  <li>가구 분해·조립, 가전 배치</li>
                  <li>새집 정리와 포장재 회수</li>
                </ul>
              </article>
              <article className="card">
                <h3>원룸 · 소형 · 용달이사</h3>
                <p>원룸, 투룸, 자취방 이사. 짐이 적어도 포장·운반·배치를 한 번에 끝냅니다.</p>
                <ul>
                  <li>침대·책상·냉장고 등 기본 가구 운반</li>
                  <li>박스 포장과 잔짐 정리</li>
                  <li>엘리베이터 없는 건물도 상담 가능</li>
                </ul>
              </article>
              <article className="card">
                <h3>사무실 · 보관이사</h3>
                <p>업무 공백을 줄이는 사무실 이전과 입주 일정 조율이 필요한 보관이사를 지원합니다.</p>
                <ul>
                  <li>책상·서류·장비 분류 포장</li>
                  <li>주말·야간 일정 및 보관 연계 협의</li>
                  <li>이전 일정표 사전 안내</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <p className="kick">진행 과정</p>
            <h2 className="h2">상담부터 정리까지<br />다섯 단계로 진행합니다</h2>
            <div className="steps">
              <div className="step"><div className="no">1</div><h3>상담·견적</h3><p>이사 날짜와 짐 양, 현장 조건을 확인하고 견적을 안내합니다.</p></div>
              <div className="step"><div className="no">2</div><h3>계약 확인</h3><p>확정 일정과 작업 범위, 추가 조건을 사전에 명확히 확인합니다.</p></div>
              <div className="step"><div className="no">3</div><h3>분류 포장</h3><p>이사 당일 옷·그릇·가구·가전 순으로 안전하게 포장합니다.</p></div>
              <div className="step"><div className="no">4</div><h3>운반·배치</h3><p>새집으로 이동해 가구와 가전을 원하는 위치에 배치합니다.</p></div>
              <div className="step"><div className="no">5</div><h3>정리·점검</h3><p>잔짐 정리와 함께 파손·누락 여부를 마지막까지 확인합니다.</p></div>
            </div>
          </div>
        </section>

        <section className="quote-sec" id="quote">
          <div className="wrap">
            <p className="kick">견적 기준</p>
            <h2 className="h2">이사 비용은<br />이 기준으로 정해집니다</h2>
            <p className="lead">아래 항목을 미리 확인하고 {company.name}에 전화 상담하시면 견적이 훨씬 빠르고 정확해집니다.</p>
            <div className="qgrid">
              <div className="qtable">
                <table>
                  <tbody>
                    <tr><th scope="row">짐의 양</th><td>가구·가전·박스 수량에 따라 차량 톤수와 작업 인원이 정해집니다.</td></tr>
                    <tr><th scope="row">이동 거리</th><td>출발지와 도착지 사이 거리, 시외·장거리 이동 여부가 반영됩니다.</td></tr>
                    <tr><th scope="row">층수·엘리베이터</th><td>엘리베이터 사용 가능 여부와 예약 시간에 따라 작업 방식이 달라집니다.</td></tr>
                    <tr><th scope="row">사다리차 여부</th><td>큰 가구·가전이 계단·승강기로 이동 불가하면 사다리차를 준비합니다.</td></tr>
                    <tr><th scope="row">이사 날짜</th><td>손 없는 날, 주말, 월말은 예약이 몰려 일정별 조건이 달라질 수 있습니다.</td></tr>
                    <tr><th scope="row">추가 작업</th><td>에어컨 탈부착, 돌침대·피아노, 보관·입주청소 등은 별도 협의합니다.</td></tr>
                  </tbody>
                </table>
              </div>
              <aside className="qnote">
                <h3>견적 받을 때 꼭 확인하세요</h3>
                <ul>
                  <li>전화 견적은 참고 기준이며 현장 확인 후 최종 확정됩니다.</li>
                  <li>사다리차·특수 가구 등 추가 조건은 계약 전에 미리 확인하세요.</li>
                  <li>이사 날짜가 정해졌다면 손 없는 날·주말은 서둘러 문의하세요.</li>
                  <li>실제 후기·상세 위치는 네이버 플레이스에서 확인하실 수 있습니다.</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="checklist">
          <div className="wrap">
            <p className="kick">준비물 체크리스트</p>
            <h2 className="h2">이사 전날까지<br />이것만 챙기세요</h2>
            <div className="check-grid">
              <div className="progress">
                <div className="big">
                  <span>{doneCount}</span>
                  <small> / {CHECKLIST_ITEMS.length} 완료</small>
                </div>
                <div className="bar" aria-hidden="true">
                  <i style={{ width: `${pct}%` }} />
                </div>
                <p>
                  {doneCount === CHECKLIST_ITEMS.length
                    ? "모든 준비를 마치셨습니다! 편안한 이사 되세요."
                    : "하나씩 눌러 확인해 보세요. 다 챙기면 이사 당일이 한결 수월합니다."}
                </p>
              </div>
              <div className="checks">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label key={item.title} className={`check${checked[idx] ? " done" : ""}`}>
                    <input type="checkbox" checked={checked[idx]} onChange={() => toggle(idx)} />
                    <span>
                      <b>{item.title}</b>
                      <span>{item.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="faq-sec" id="faq">
          <div className="wrap">
            <p className="kick">LOCAL INFO &amp; FAQ</p>
            <h2 className="h2">{company.name} 자주 묻는 질문</h2>
            <div className="faq">
              {faqItems.map((item, idx) => (
                <details key={item.q} open={idx === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="location">
          <div className="wrap">
            <div className="loc-grid">
              <div>
                <p className="kick">LOCATION &amp; CONTACT</p>
                <h2 className="h2">오시는 길 · 상담 안내</h2>
                <p className="lead">
                  <strong style={{ color: "var(--ink)" }}>{company.name}</strong> ({company.industry})
                  <br />
                  {company.address}
                  {company.roadGuide ? (<><br />{company.roadGuide}</>) : null}
                </p>
                <div className="call-box">
                  <h3>{company.name} 전화 · 플레이스 안내</h3>
                  <p>이사 날짜, 출발·도착 지역, 대략적인 짐 양을 알려 주시면 상담이 빨라집니다.</p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {phoneHref ? (
                      <a className="btn btn-a" href={phoneHref}>전화 상담</a>
                    ) : null}
                    <a
                      className="btn btn-ln"
                      style={{ borderColor: "rgba(255,255,255,.45)", color: "#f4efe3" }}
                      href={company.naverPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      네이버 플레이스 ↗
                    </a>
                    {company.blogUrl ? (
                      <a
                        className="btn btn-ln"
                        style={{ borderColor: "rgba(255,255,255,.45)", color: "#f4efe3" }}
                        href={company.blogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        블로그 가기 ↗
                      </a>
                    ) : null}
                    {company.instaUrl ? (
                      <a
                        className="btn btn-ln"
                        style={{ borderColor: "rgba(255,255,255,.45)", color: "#f4efe3" }}
                        href={company.instaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        인스타그램 ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
              <div>
                {osmUrl ? (
                  <iframe
                    title={`${company.name} 위치 약도`}
                    src={osmUrl}
                    style={{ width: "100%", aspectRatio: "4 / 3", border: "1px solid var(--line)", borderRadius: 18 }}
                    loading="lazy"
                  />
                ) : (
                  <div style={{ padding: 28, background: "var(--card)", border: "1px solid var(--line)", borderRadius: 18, color: "var(--muted)" }}>
                    {company.address} — 네이버 플레이스 지도에서 상세 위치를 확인해 주세요.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="logo">
            <span className="mark" aria-hidden="true">▦</span>
            <span>{company.name}</span>
          </div>
          <p>{company.name} · {company.regionFull} · {company.industry}</p>
          <p>{company.address}{company.roadGuide ? ` (${company.roadGuide})` : ""}</p>
          <p style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,.16)", color: "#f4efe3" }}>
            <a
              href="https://adbles.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}
            >
              사이트 제작 애드블스 adbles.com
            </a>
            {" · "}
            <span>광고·협업·제휴 문의 </span>
            <a
              href="mailto:contact@adbles.com"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}
            >
              contact@adbles.com
            </a>
          </p>
        </div>
      </footer>

      <div className="mbar" role="navigation" aria-label="모바일 빠른 상담">
        {phoneHref ? (
          <a className="btn btn-a" href={phoneHref}>전화 상담</a>
        ) : (
          <a className="btn btn-a" href="#location">약도 보기</a>
        )}
        <a className="btn btn-g" href={company.naverPlaceUrl} target="_blank" rel="noopener noreferrer">
          네이버 플레이스
        </a>
      </div>

      <MovingNoticePopup company={company} />
    </div>
  );
}
