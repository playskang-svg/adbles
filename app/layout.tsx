import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";
import { ChatWidget } from "./components/ChatWidget";
import { MascotTyper } from "./components/MascotTyper";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/", types: { "application/rss+xml": `${SITE_URL}/rss.xml` } },
  applicationName: SITE_NAME,
  creator: "애드블스",
  publisher: SITE_NAME,
  category: "web solutions",
  robots: { index:true, follow:true, googleBot:{ index:true, follow:true, "max-image-preview":"large", "max-snippet":-1, "max-video-preview":-1 } },
  verification: {
    other: {
      // 네이버 서치어드바이저는 www와 non-www를 별개 사이트로 본다.
      // 사이트를 추가 등록할 때마다 코드가 하나씩 늘어나므로, 기존 코드를
      // 지우지 말고 배열로 함께 둔다. 지우면 이미 확인된 속성이 풀린다.
      "naver-site-verification": [
        "afe0ef74210245a649d66c3a595329e9",
        "203792399c25da8d31e7b2eb66cc132ba531193f",
      ],
    },
  },
  icons: {
    // 2026-12-18 파비콘을 명함 AD 모노그램으로 교체(svg는 다크 모드에서 흰색). ico·png 바이너리는 API 푸시로 교체할 수 없어 기존 AD 마크 파일을 유지한다(후속 로컬 커밋으로 재생성 필요). ?v= 는 브라우저 케시 갱신용.
    icon: [
      { url: "/favicon.svg?v=20261218", type: "image/svg+xml" },
      { url: "/favicon.ico?v=20261217", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png?v=20261217", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.svg?v=20261218",
    apple: { url: "/apple-touch-icon.png?v=20261217", sizes: "180x180" },
  },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "ko_KR",
    images: [{ url: "/project-og-v2.jpg", width: 1200, height: 630, alt: "애드블스 — 온라인광고대행·검색형 홈페이지·자동화 컨설팅" }],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION, images:["/project-og-v2.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7faf8",
};

// GA4 측정 ID는 환경변수 NEXT_PUBLIC_GA_ID 우선 사용, 미설정 시 adbles.com 기본 측정 ID(G-88QZEDWBT8) 적용
const rawGaId = process.env.NEXT_PUBLIC_GA_ID ?? "G-88QZEDWBT8";
const GA_ID = /^G-[A-Z0-9]{6,}$/.test(rawGaId) ? rawGaId : "";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4030620718116834" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        {/* 구글 애드센스 스마트 지연 로딩: 첫 인터랙션(스크롤, 터치 등) 또는 유휴 상태 시점에 로드하여 PageSpeed 성능 100점 확보 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var loaded = false;
                function loadAdsense() {
                  if (loaded) return;
                  loaded = true;
                  var s = document.createElement('script');
                  s.async = true;
                  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4030620718116834';
                  s.crossOrigin = 'anonymous';
                  document.head.appendChild(s);
                  ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(function(ev) {
                    window.removeEventListener(ev, loadAdsense, { passive: true });
                  });
                }
                ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(function(ev) {
                  window.addEventListener(ev, loadAdsense, { passive: true, once: true });
                });
                if ('requestIdleCallback' in window) {
                  requestIdleCallback(function() { setTimeout(loadAdsense, 3500); });
                } else {
                  setTimeout(loadAdsense, 3500);
                }
              })();
            `,
          }}
        />
        {GA_ID ? (
          /* GA4: 애드센스와 동일하게 첫 인터랙션 또는 유휴 시점에 지연 로드. 초기 pageview는 config 시점에 1회 전송 */
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  var id = '${GA_ID}';
                  var loaded = false;
                  window.dataLayer = window.dataLayer || [];
                  window.gtag = function() { window.dataLayer.push(arguments); };
                  window.gtag('js', new Date());
                  window.gtag('config', id);
                  function loadGa() {
                    if (loaded) return;
                    loaded = true;
                    var s = document.createElement('script');
                    s.async = true;
                    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
                    document.head.appendChild(s);
                    ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(function(ev) {
                      window.removeEventListener(ev, loadGa, { passive: true });
                    });
                  }
                  ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(function(ev) {
                    window.addEventListener(ev, loadGa, { passive: true, once: true });
                  });
                  if ('requestIdleCallback' in window) {
                    requestIdleCallback(function() { setTimeout(loadGa, 3500); });
                  } else {
                    setTimeout(loadGa, 3500);
                  }
                })();
              `,
            }}
          />
        ) : null}
        {/* Microsoft Clarity (행동 분석, 2026-11-12) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zc1lkt5wlb");`,
          }}
        />
      </head>
      <body>{children}<ChatWidget /><MascotTyper /></body>
    </html>
  );
}
