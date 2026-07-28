import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import {
  queryPosts,
  getPostBySlug,
  getRelatedPosts,
  getAuthorBySlug,
  getBlogCategories,
  getBlogTags,
} from "@/services";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { JsonLd } from "@/components/shared/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PostContent } from "@/components/blog/post-content";
import { BlogCard } from "@/components/blog/blog-card";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { NewsletterSection } from "@/components/home/newsletter-section";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await queryPosts({ perPage: 100 });
  return items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return buildMetadata({ title: "Article not found" });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [author, related, categories, tags] = await Promise.all([
    getAuthorBySlug(post.authorSlug),
    getRelatedPosts(post, 3),
    getBlogCategories(),
    getBlogTags(),
  ]);

  const category = categories.find((c) => c.slug === post.categorySlug);
  const postTags = tags.filter((t) => post.tagSlugs.includes(t.slug));
  const relatedAuthors = await Promise.all(
    related.map((p) => getAuthorBySlug(p.authorSlug)),
  );

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <article>
        <div className="container-wide py-8">
          <Breadcrumbs items={crumbs} />
        </div>

        <header className="container-wide max-w-3xl text-center">
          {category && (
            <Link href={`/blog?category=${category.slug}`}>
              <Badge className="mb-4">{category.name}</Badge>
            </Link>
          )}
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            {author && (
              <span className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={author.avatar} alt={author.name} />
                  <AvatarFallback>{author.name[0]}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">
                  {author.name}
                </span>
              </span>
            )}
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {post.readingTime} min read
            </span>
          </div>
        </header>

        <div className="container-wide mt-10">
          <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl bg-muted">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="container-wide mt-12">
          <div className="mx-auto max-w-3xl">
            <PostContent content={post.content} />

            {postTags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t pt-8">
                {postTags.map((t) => (
                  <Link key={t.id} href={`/blog?tag=${t.slug}`}>
                    <Badge variant="outline">#{t.name}</Badge>
                  </Link>
                ))}
              </div>
            )}

            {author && (
              <div className="mt-10 flex items-start gap-4 rounded-2xl border bg-secondary/40 p-6">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={author.avatar} alt={author.name} />
                  <AvatarFallback>{author.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{author.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {author.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <Section>
        <div className="mx-auto max-w-3xl">
          <NewsletterSection />
        </div>
      </Section>

      {related.length > 0 && (
        <Section muted>
          <SectionHeading title="Related articles" href="/blog" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <BlogCard
                key={p.id}
                post={p}
                author={relatedAuthors[i] ?? undefined}
                category={categories.find((c) => c.slug === p.categorySlug)}
              />
            ))}
          </div>
        </Section>
      )}

      {author && <JsonLd data={articleSchema(post, author.name)} />}
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
