import { Reveal } from "../components/Reveal";
import type { Metadata } from "next";
import Link from "next/link";
import { InnerHeader, SiteFooter } from "../components/SiteChrome";
import { ArticleThumbnail } from "../components/ArticleMedia";
import { getPublishedPosts } from "../../lib/repository";
import { groupPostsByTopic } from "../../lib/blog";

export const metadata: Metadata = {
  title: "블로그 — 퇴직·생활 정보와 웹솔루션 인사이트",
  description: "퇴직금·실업급여·국민연금·건강보험·지원금·5060 창업·재취업·AI 활용 정보를 공식 자료로 확인해 주제별로 정리한 애드블스 블로그.",
  alternates: { canonical: "/blog" },
};

export const revalidate = 3600;
const PER_TOPIC = 5;

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const groups = groupPostsByTopic(posts);
  return <>
    <InnerHeader path="/blog" eyebrow="ADBLES BLOG" title="애드블스 블로그" description="퇴직 후의 경제활동을 설계합니다. 공식 자료로 확인한 생활·제도 정보와 웹솔루션 실무 글을 주제별로 모았습니다."/>
    <main className="content-shell blog-index">
      <nav className="blog-topic-chips" aria-label="블로그 주제">
        {groups.map(({ topic, posts }) => topic.slug
          ? <a key={topic.category} href={`/blog/${topic.slug}`}>{topic.label} <small>{posts.length}</small></a>
          : null)}
        <a href="/tools">퇴직금 계산기</a><a href="/official-info">실업급여·국민연금 확인처</a><a href="/challenge">5060 창업 워크북</a><a href="/health">건강검진·질병예방</a>
      </nav>
      {groups.map(({ topic, posts }) => (
        <section className="newsroom-category-block" key={topic.category} id={topic.slug || undefined}>
          <div className="newsroom-category-block-header">
            <h2>{topic.label}</h2>
            {topic.slug && <a href={`/blog/${topic.slug}`}>전체 {posts.length}편 보기 <span aria-hidden="true">→</span></a>}
          </div>
          {topic.description && <p className="blog-topic-desc">{topic.description}</p>}
          <div className="newsroom-category-grid">
            {posts.slice(0, PER_TOPIC).map((post) => (
              <article className="post-card" key={post.slug}>
                <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
                  <ArticleThumbnail post={post} variant="search" />
                  <div className="post-body"><p className="post-meta">{post.category} · {post.readingMinutes}분</p><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    <Reveal /></main>
    <SiteFooter/>
  </>;
}
