"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Heart, Share2 } from "lucide-react";
import type { Product } from "@/types";
import { calcDiscount, cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/shared/rating-stars";
import { useWishlist } from "@/hooks/use-wishlist";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  index?: number;
}

export function ProductCard({
  product,
  priority = false,
  index = 0,
}: ProductCardProps) {
  const { has, toggle, hydrated } = useWishlist();
  const [shared, setShared] = React.useState(false);
  const discount = calcDiscount(product.price, product.originalPrice);
  const wishlisted = hydrated && has(product.id);
  const href = `/products/${product.slug}`;

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}${href}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1500);
      }
    } catch {
      // User dismissed the share sheet — no action needed.
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link href={href} aria-label={product.title}>
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <Badge variant="accent" className="shadow-soft">
              -{discount}%
            </Badge>
          )}
          {product.bestSeller && (
            <Badge variant="success" className="shadow-soft">
              Best Seller
            </Badge>
          )}
          {product.editorsPick && !product.bestSeller && (
            <Badge variant="default" className="shadow-soft">
              Editor&apos;s Pick
            </Badge>
          )}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => toggle(product.id)}
            aria-pressed={wishlisted}
            aria-label={
              wishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className="grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground shadow-soft backdrop-blur transition-colors hover:bg-background"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                wishlisted && "fill-accent text-accent",
              )}
            />
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share product"
            className="grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground shadow-soft backdrop-blur transition-colors hover:bg-background"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {shared && (
          <span className="absolute bottom-3 right-3 rounded-full bg-foreground px-2 py-1 text-xs text-background">
            Link copied
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.merchantSlug.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 line-clamp-2 font-semibold leading-snug">
          <Link href={href} className="hover:text-primary">
            {product.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
          {product.shortDesc}
        </p>

        <div className="mt-3">
          <RatingStars rating={product.rating} count={product.reviewCount} />
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <span className="text-lg font-bold">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
          </div>
        </div>

        <Button asChild variant="gradient" size="sm" className="mt-3 w-full">
          <a
            href={`/go/${product.slug}`}
            target="_blank"
            rel="nofollow sponsored noopener"
          >
            View Deal <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </motion.article>
  );
}
