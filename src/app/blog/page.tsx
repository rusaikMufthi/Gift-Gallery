import Link from "next/link";
import {
  queryPosts,
  getBlogCategories,
  getBlogTags,
  getAuthorBySlug,
  getFeaturedPosts,
} from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { BlogCard } from "@/components/blog/blog-card";
import { Pagination } from "@/components/shared/pagination";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Gift guides, ideas and inspiration from the Gift Gallery editorial team — for every occasion, recipient and budget.",
  path: "/blog",
});

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const asString = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

export default async function BlogPage({ searchParams }: Props) {
  const sp = await searchParams;
  const category = asString(sp.category);
  const tag = asString(sp.tag);
  const q = asString(sp.q);
  const page = Number(asString(sp.page) ?? "1") || 1;

  const [result, categories, tags, featured] = await Promise.all([
    queryPosts({ category, tag, q, page }),
    getBlogCategories(),
    getBlogTags(),
    getFeaturedPosts(1),
  ]);

  const authors = await Promise.all(
    result.items.map((p) => getAuthorBySlug(p.authorSlug)),
  );
  const featuredAuthor = featured[0]
    ? await getAuthorBySlug(featured[0].authorSlug)
    : undefined;

  const buildHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    if (q) params.set("q", q);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  const showFeatured = !category && !tag && !q && page === 1 && featured[0];

  return (
    <>
      <PageHeader
        title="The Gift Gallery Blog"
        description="Guides, ideas and inspiration to help you give better gifts."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

      <div className="container-wide py-12">
        {/* Category filter chips */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Link href="/blog">
            <Badge variant={!category ? "default" : "secondary"}>All</Badge>
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/blog?category=${c.slug}`}>
              <Badge variant={category === c.slug ? "default" : "secondary"}>
                {c.name}
              </Badge>
            </Link>
          ))}
        </div>

        {showFeatured && featured[0] && (
          <div className="mb-10">
            <BlogCard
              post={featured[0]}
              author={featuredAuthor ?? undefined}
              category={categories.find(
                (c) => c.slug === featured[0].categorySlug,
              )}
              featured
            />
          </div>
        )}

        {result.items.length === 0 ? (
          <EmptyState
            title="No articles found"
            description="Try a different category or check back soon for fresh content."
            actionHref="/blog"
            actionLabel="View all articles"
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {result.items.map((post, i) => (
              <BlogCard
                key={post.id}
                post={post}
                author={authors[i] ?? undefined}
                category={categories.find((c) => c.slug === post.categorySlug)}
              />
            ))}
          </div>
        )}

        <Pagination
          page={result.page}
          totalPages={result.totalPages}
          buildHref={buildHref}
        />

        {/* Popular tags */}
        <div className="mt-14">
          <h2 className="text-sm font-semibold text-muted-foreground">
            Popular tags
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Link key={t.id} href={`/blog?tag=${t.slug}`}>
                <Badge variant="outline">#{t.name}</Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
