import type { Metadata } from "next";
import { InnerHeader, SiteFooter } from "./components/SiteChrome";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다", robots: { index: false, follow: false } };

export default function NotFound() {
  return <>
    <InnerHeader eyebrow="안내" title="찾으시는 페이지가 없습니다" description="주소가 바뀌었거나 삭제된 페이지일 수 있습니다. 아래에서 다시 찾아보세요." />
    <main className="content-shell article-copy policy-copy">
      <p>입력하신 주소의 페이지를 찾을 수 없습니다. 주소를 다시 확인하시거나, 홈에서 원하는 내용을 찾아보세요.</p>
      <p style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 24 }}>
        <a className="btn-primary" href="/">홈으로 가기</a>
        <a className="btn-primary" href="https://web.adbles.com/#contact">상담 요청하기</a>
      </p>
    </main>
    <SiteFooter />
  </>;
}
