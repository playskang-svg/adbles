"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// 메인 소개 영상: 영상에 박힌 자막과 겹치지 않도록 유튜브 자동 자막(CC)을 강제로 끈다.
// cc_load_policy=0만으로는 자막 켜짐이 저장된 시청자 환경에서 자막이 다시 켜지므로,
// IFrame API의 unloadModule로 captions 모듈 자체를 내린다.
export function MainYoutube() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let player: any;
    let timer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;

    const killCaptions = () => {
      try {
        player?.unloadModule?.("captions");
      } catch {}
      try {
        player?.unloadModule?.("cc");
      } catch {}
    };

    const create = () => {
      if (cancelled || !hostRef.current || !window.YT?.Player) return;
      player = new window.YT.Player(hostRef.current, {
        host: "https://www.youtube-nocookie.com",
        videoId: "eTS7IhDkrcQ",
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: "eTS7IhDkrcQ",
          playsinline: 1,
          cc_load_policy: 0,
          rel: 0,
        },
        events: {
          onReady: (event: any) => {
            event.target.mute();
            killCaptions();
            event.target.playVideo();
            // 자막 모듈이 늦게 붙는 경우까지 잡기 위해 잠시 반복해서 내린다.
            let count = 0;
            timer = setInterval(() => {
              killCaptions();
              if (++count >= 20 && timer) clearInterval(timer);
            }, 500);
          },
          onApiChange: killCaptions,
          onStateChange: killCaptions,
        },
      });
    };

    if (window.YT?.Player) {
      create();
    } else {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        create();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      try {
        player?.destroy?.();
      } catch {}
    };
  }, []);

  return (
    <section className="hx-youtube" aria-label="한주소 오피스 소개 영상" style={{ maxWidth: "960px", margin: "0 auto", padding: "24px 20px 8px" }}>
      <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "20px", overflow: "hidden", background: "#000" }}>
        <div ref={hostRef} title="한주소 오피스 | 홈페이지 안의 회사" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      </div>
    </section>
  );
}
