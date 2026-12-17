import { sitePath, type SiteNode } from "../../lib/site-map";

export function SiteCard({ site }: { site: SiteNode }) {
  return <article className="sx-card">
    <a href={sitePath(site)} className="sx-card-link">
      <figure className="sx-thumb"><img src={site.image} alt={`${site.name}(${site.domain}) 첫 화면`} width="800" height="500" loading="lazy" decoding="async" /><span className="sx-own">{site.ownership}</span></figure>
      <div className="sx-body">
        <p className="sx-domain">{site.domain}</p>
        <h3>{site.name}</h3>
        <p>{site.summary}</p>
        <span className="sx-more">사이트 소개 보기 →</span>
      </div>
    </a>
  </article>;
}
