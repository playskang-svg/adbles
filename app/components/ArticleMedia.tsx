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
  const article = enrichArticle(post);
  if (!article.youtubeId) return null;
  return <figure className="article-video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${article.youtubeId}?autoplay=1&mute=1&playsinline=1&rel=0`}
        title={`${post.title} 영상`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <figcaption>{post.title} 관련 영상</figcaption>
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
