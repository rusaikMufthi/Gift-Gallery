import { authors, blogCategories, blogPosts, blogTags } from "@/data";
import { POSTS_PER_PAGE } from "@/constants/site";
import type {
  Author,
  BlogCategory,
  BlogPost,
  BlogTag,
  Paginated,
} from "@/types";
import { clamp } from "@/lib/utils";

const sortByDate = (a: BlogPost, b: BlogPost) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

export interface BlogQuery {
  q?: string;
  category?: string;
  tag?: string;
  author?: string;
  page?: number;
  perPage?: number;
}

export async function queryPosts(
  query: BlogQuery = {},
): Promise<Paginated<BlogPost>> {
  const {
    q,
    category,
    tag,
    author,
    page = 1,
    perPage = POSTS_PER_PAGE,
  } = query;
  const term = q?.trim().toLowerCase();

  let filtered = blogPosts.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (tag && !p.tagSlugs.includes(tag)) return false;
    if (author && p.authorSlug !== author) return false;
    if (term) {
      const haystack = `${p.title} ${p.excerpt} ${p.content}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  filtered = filtered.sort(sortByDate);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = clamp(page, 1, totalPages);
  const start = (safePage - 1) * perPage;
  const items = filtered.slice(start, start + perPage);

  return { items, total, page: safePage, perPage, totalPages };
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  return blogPosts.find((p) => p.slug === slug);
}

export async function getFeaturedPosts(limit = 3): Promise<BlogPost[]> {
  return blogPosts
    .filter((p) => p.featured)
    .sort(sortByDate)
    .slice(0, limit);
}

export async function getLatestPosts(limit = 3): Promise<BlogPost[]> {
  return [...blogPosts].sort(sortByDate).slice(0, limit);
}

export async function getRelatedPosts(
  post: BlogPost,
  limit = 3,
): Promise<BlogPost[]> {
  return blogPosts
    .filter((p) => p.id !== post.id)
    .map((p) => {
      let score = 0;
      if (p.categorySlug === post.categorySlug) score += 2;
      score += p.tagSlugs.filter((t) => post.tagSlugs.includes(t)).length;
      return { post: p, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.post);
}

export async function getAuthors(): Promise<Author[]> {
  return authors;
}

export async function getAuthorBySlug(
  slug: string,
): Promise<Author | undefined> {
  return authors.find((a) => a.slug === slug);
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  return blogCategories;
}

export async function getBlogTags(): Promise<BlogTag[]> {
  return blogTags;
}
