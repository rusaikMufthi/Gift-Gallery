import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Author, BlogCategory, BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  post: BlogPost;
  author?: Author;
  category?: BlogCategory;
  featured?: boolean;
}

export function BlogCard({ post, author, category, featured }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <Link
        href={`/blog/${post.slug}`}
        className="relative aspect-[16/10] overflow-hidden bg-muted"
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {category && (
          <Badge className="absolute left-3 top-3 shadow-soft">
            {category.name}
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{author?.name ?? "Gift Gallery"}</span>
          <span className="flex items-center gap-3">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime} min
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
