// 애드블스 블로그: 기존 '퇴직생활연구소' 정보성 글을 주제별로 묶는다.
// 글 주소(/posts/<slug>)와 내용은 그대로 두고, 목록 페이지만 /blog, /blog/<주제> 로 새로 둔다.
import type { Post } from "./content";

export type BlogTopic = { slug: string; category: string; label: string; description: string; hidden?: boolean };

export const blogTopics: BlogTopic[] = [
  { slug: "retirement-money", category: "퇴직금·노후 생활비", label: "퇴직금·노후 생활비", description: "퇴직금 계산, 중간정산, 퇴직 후 생활비 설계" },
  { slug: "unemployment", category: "실업급여", label: "실업급여", description: "수급 조건, 신청 절차, 실업인정과 부업 신고" },
  { slug: "pension", category: "국민연금·퇴직연금", label: "국민연금·퇴직연금", description: "국민연금·기초연금·IRP 수령과 가입 유지" },
  { slug: "health-insurance", category: "건강보험료·건강검진", label: "건강보험료·건강검진", description: "퇴직 후 건강보험료와 국가건강검진" },
  { slug: "support-tax", category: "정부지원금·세금", label: "정부지원금·세금", description: "장려금·지원금과 세금 신고" },
  // 타겟 정리(5060 은퇴 후 사업)로 카테고리 표시에서 제외. 글·주소(/blog/side-job)는 유지한다.
  { slug: "side-job", category: "퇴직 후 부업·N잡", label: "부업·N잡", description: "경험을 수입으로 바꾸는 부업과 N잡", hidden: true },
  { slug: "career", category: "중장년 재취업·창업", label: "재취업·창업", description: "중장년 재취업, 경력 정리, 소자본 창업" },
  { slug: "ai", category: "AI 활용·바이브코딩", label: "AI 활용", description: "AI 도구와 바이브코딩 실전 활용" },
  { slug: "free-tools", category: "무료 도구 활용법", label: "무료 도구", description: "업무와 생활에 쓰는 무료 도구 사용법" },
  { slug: "web-solution", category: "웹솔루션 인사이트", label: "웹솔루션 인사이트", description: "광고·홈페이지·업무 자동화를 직접 점검할 때 쓰는 실무 기준" },
];

export const SOLUTION_CATEGORY = "웹솔루션 인사이트";

/** 카테고리 칩·메뉴·목록에 표시할 주제만. hidden 주제는 직접 주소로만 열린다. */
export const visibleBlogTopics = blogTopics.filter((t) => !t.hidden);

const byCategory = new Map(blogTopics.map((t) => [t.category, t]));

export function topicForCategory(category: string): BlogTopic | undefined {
  return byCategory.get(category);
}

export function topicHref(category: string) {
  const t = byCategory.get(category);
  return t ? `/blog/${t.slug}` : `/search?category=${encodeURIComponent(category)}`;
}

/** 글 목록을 주제 순서대로 묶는다. 주제표에 없는 카테고리는 뒤에 붙인다. */
export function groupPostsByTopic(posts: Post[]) {
  const groups = new Map<string, Post[]>();
  for (const p of posts) {
    const list = groups.get(p.category);
    if (list) list.push(p);
    else groups.set(p.category, [p]);
  }
  const ordered: { topic: BlogTopic; posts: Post[] }[] = [];
  for (const t of blogTopics) {
    if (t.hidden) { groups.delete(t.category); continue; }
    const list = groups.get(t.category);
    if (list?.length) ordered.push({ topic: t, posts: list });
    groups.delete(t.category);
  }
  for (const [category, list] of groups) {
    ordered.push({ topic: { slug: "", category, label: category, description: "" }, posts: list });
  }
  return ordered;
}
