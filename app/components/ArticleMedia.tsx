import type { Post } from "../../lib/content";
import { enrichArticle, getThumbnailSeo, withAssetVersion } from "../../lib/article-enrichment";

export function ArticleThumbnail({ post, variant = "card" }: { post: Post; variant?: "card" | "hero" }) {
  const image = getThumbnailSeo(post);
  return <figure className={`article-thumbnail article-thumbnail-${variant}`}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={variant === "hero" ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={variant === "hero" ? "high" : "low"}
      />
    </figure>;
}

export function ArticleVideo({ post }: { post: Post }) {
  const enrichment = enrichArticle(post);
  if (!enrichment.video) return null;
  const separator = enrichment.video.embedUrl.includes("?") ? "&" : "?";
  return <figure className="article-video">
      <iframe
        src={`${enrichment.video.embedUrl}${separator}autoplay=1&mute=1&playsinline=1&rel=0`}
        title={enrichment.video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <figcaption>{enrichment.video.caption}</figcaption>
    </figure>;
}

export function ArticleInlineImage({ post }: { post: Post }) {
  if (!post.image) return null;
  const image = getThumbnailSeo(post);
  return <figure className="article-inline-image">
      <img
        src={withAssetVersion(post.image)}
        alt={`${post.title} 설명 이미지`}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </figure>;
}

export function ArticleSupport() {
  return <aside className="article-support">
      <h2>업무 자동화, 어디서부터 시작할지 막막하신가요?</h2>
      <p>현재 반복 업무와 사용 중인 도구를 알려주시면, 가장 먼저 줄일 수 있는 작업부터 현실적으로 정리해 드립니다.</p>
      <div className="article-support-actions">
        <a className="btn btn-primary" href="/contact">무료 상담 신청</a>
        <a className="btn btn-secondary" href="/services">서비스 보기</a>
      </div>
    </aside>;
}
