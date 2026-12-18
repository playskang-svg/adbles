import { Reveal } from "../../components/Reveal";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHeader, SiteFooter } from "../../components/SiteChrome";
import { ArticleThumbnail } from "../../components/ArticleMedia";
import { getPublishedPosts } from "../../../lib/repository";
import { blogTopics, visibleBlogTopics } from "../../../lib/blog";
import { SITE_URL } from "../../../lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return blogTopics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const t = blogTopics.find((x) => x.slug === topic);
  if (!t) return {};
  return { title: `${t.label} — 블로그`, description: `${t.description}. 애드블스 블로그 ${t.label} 글 모음.`, alternates: { canonical: `/blog/${t.slug}` } };
}

export default async function BlogTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = blogTopics.find((x) => x.slug === topic);
  if (!t) notFound();
  const posts = (await getPublishedPosts()).filter((p) => p.category === t.category);
  const url = `${SITE_URL}/blog/${t.slug}`;
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"CollectionPage","@id":`${url}#webpage`,url,name:t.label,description:t.description,inLanguage:"ko-KR",isPartOf:{"@id":`${SITE_URL}/#website`},hasPart:posts.slice(0,30).map(p=>({"@type":"BlogPosting",headline:p.title,url:`${SITE_URL}/posts/${p.slug}`}))},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"홈",item:SITE_URL},{"@type":"ListItem",position:2,name:"블로그",item:`${SITE_URL}/blog`},{"@type":"ListItem",position:3,name:t.label,item:url}]}
  ]};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
    <InnerHeader eyebrow="ADBLES BLOG" title={t.label} description={t.description}/>
    <main className="content-shell blog-index">
      <nav className="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span>›</span><a href="/blog">블로그</a><span>›</span><span aria-current="page">{t.label}</span></nav>
      <nav className="blog-topic-chips" aria-label="블로그 주제">
        {visibleBlogTopics.map((x) => <a key={x.slug} href={`/blog/${x.slug}`} aria-current={x.slug === t.slug ? "page" : undefined} className={x.slug === t.slug ? "is-active" : undefined}>{x.label}</a>)}
      </nav>
      {posts.length === 0 ? <p>아직 글이 없습니다.</p> :
      <div className="newsroom-category-grid">
        {posts.map((post) => (
          <article className="post-card" key={post.slug}>
            <Link href={`/posts/${post.slug}`} className="post-card-link" style={{display: 'contents'}}>
              <ArticleThumbnail post={post} variant="search" />
              <div className="post-body"><p className="post-meta">{post.category} · {post.readingMinutes}분</p><h3>{post.title}</h3><p>{post.excerpt}</p></div>
            </Link>
          </article>
        ))}
      </div>}
    <Reveal /></main>
    <SiteFooter/>
  </>;
}
