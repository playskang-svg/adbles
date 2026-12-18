import { CopyButton } from "./CopyButton";
import { walkPrep, type Walkthrough } from "../../lib/ai-walkthroughs";

// 그림으로 따라 하기: 단계마다 [툴] 배지 + 1~2줄 + 명령/지시문 상자(복사) + 실제 화면 캡처.
export function RecipeWalkthrough({ walk }: { walk: Walkthrough }) {
  const recipe = Boolean(walk.example);
  return (
    <section className="rw" aria-labelledby="rw-title">
      <div className="rw-summary">
        <h2 id="rw-title">{recipe ? "그대로 따라 하기" : "한눈에 보기"}</h2>
        {recipe ? (
          <dl>
            <div><dt>예시</dt><dd>{walk.example}</dd></div>
            {walk.result && <div><dt>결과물</dt><dd>{walk.result}</dd></div>}
            {walk.minutes && <div><dt>걸린 시간</dt><dd>{walk.minutes}</dd></div>}
          </dl>
        ) : (
          walk.result && <p className="rw-lead">{walk.result}</p>
        )}
        <p className="rw-note">{recipe ? "아래 화면은 2026년 12월 18일 실제로 따라 하며 찍었습니다. 예시 가게는 가상입니다." : "화면은 2026년 12월 18일에 찍었습니다. 툴 화면은 바뀔 수 있습니다."}</p>
      </div>

      {walk.prep && (
        <details className="rw-prep">
          <summary>준비물 4가지 (눌러서 보기)</summary>
          <ul>
            {walkPrep.map((p) => (
              <li key={p.name}><b>{p.href ? <a href={p.href} target="_blank" rel="noopener">{p.name} ↗</a> : p.name}</b><span>{p.how}</span></li>
            ))}
          </ul>
        </details>
      )}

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
            {s.chips && (
              <ul className="rw-chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
            )}
            {s.text && <p className="rw-text">{s.text}</p>}
            {s.command && (
              <div className="rw-box rw-cmd">
                <div className="rw-box-bar"><span>터미널에 입력</span><CopyButton text={s.command} /></div>
                <pre><code>{s.command.split("\n").map((l) => `> ${l}`).join("\n")}</code></pre>
              </div>
            )}
            {s.bad && (
              <div className="rw-bad"><span>✕ 이렇게 말고</span><p>{s.bad}</p></div>
            )}
            {s.prompt && (
              <div className="rw-box rw-prompt">
                <div className="rw-box-bar"><span>{s.boxLabel ?? (s.bad ? "✓ 이렇게 (복사해서 쓰세요)" : "AI에게 붙여넣을 지시문")}</span><CopyButton text={s.prompt} label={s.boxLabel ? "복사" : "지시문 복사"} /></div>
                <pre>{s.prompt}</pre>
              </div>
            )}
            {s.shots && s.shots.length > 0 && (
              <div className={`rw-shots${s.shots.length > 1 ? " is-multi" : ""}${s.shots.some((x) => x.phone) ? " has-phone" : ""}`}>
                {s.shots.map((shot, j) => (
                  <figure key={shot.src + j} className={shot.phone ? "is-phone" : undefined}>
                    <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
                    {shot.caption && <figcaption>{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
            {s.links && (
              <div className="rw-links">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{l.label} {l.href.startsWith("http") ? "↗" : "→"}</a>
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
