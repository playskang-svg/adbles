import { CopyButton } from "./CopyButton";
import { walkPrep, type Walkthrough } from "../../lib/ai-walkthroughs";

// 레시피 따라 하기: 단계마다 [어느 툴] 배지 + 할 일 + 명령/지시문 상자(복사) + 실제 화면 캡처.
export function RecipeWalkthrough({ walk }: { walk: Walkthrough }) {
  return (
    <section className="rw" aria-labelledby="rw-title">
      <div className="rw-summary">
        <h2 id="rw-title">그대로 따라 하기</h2>
        <dl>
          <div><dt>예시</dt><dd>{walk.example}</dd></div>
          <div><dt>결과물</dt><dd>{walk.result}</dd></div>
          <div><dt>걸린 시간</dt><dd>{walk.minutes}</dd></div>
        </dl>
        <p className="rw-note">아래 화면은 2026년 12월 18일에 실제로 따라 하며 찍은 것입니다. 버전에 따라 글자나 색이 조금 다를 수 있습니다. 예시 가게는 설명을 위한 가상 가게입니다.</p>
      </div>

      <details className="rw-prep">
        <summary>준비물 4가지 (처음이면 눌러서 보기)</summary>
        <ul>
          {walkPrep.map((p) => (
            <li key={p.name}><b>{p.href ? <a href={p.href} target="_blank" rel="noopener">{p.name} ↗</a> : p.name}</b><span>{p.how}</span></li>
          ))}
        </ul>
      </details>

      <ol className="rw-steps">
        {walk.steps.map((s, i) => (
          <li className="rw-step" key={i}>
            <div className="rw-head">
              <span className="rw-no">{i + 1}</span>
              <div>
                <span className="rw-tool">{s.tool}</span>
                <h3>{s.title}</h3>
              </div>
            </div>
            <p className="rw-text">{s.text}</p>
            {s.command && (
              <div className="rw-box rw-cmd">
                <div className="rw-box-bar"><span>터미널에 입력</span><CopyButton text={s.command} /></div>
                <pre><code>{s.command.split("\n").map((l) => `> ${l}`).join("\n")}</code></pre>
              </div>
            )}
            {s.prompt && (
              <div className="rw-box rw-prompt">
                <div className="rw-box-bar"><span>AI에게 붙여넣을 지시문</span><CopyButton text={s.prompt} label="지시문 복사" /></div>
                <pre>{s.prompt}</pre>
              </div>
            )}
            {s.shots && s.shots.length > 0 && (
              <div className={`rw-shots${s.shots.some((x) => x.phone) ? " has-phone" : ""}`}>
                {s.shots.map((shot) => (
                  <figure key={shot.src} className={shot.phone ? "is-phone" : undefined}>
                    <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
                    {shot.caption && <figcaption>{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
            {s.tip && <p className="rw-tip"><b>TIP</b> {s.tip}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
