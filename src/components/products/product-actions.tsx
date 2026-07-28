"use client";

import * as React from "react";
import { ExternalLink, Heart, Share2, Check } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/hooks/use-wishlist";

/** Affiliate CTA + wishlist + share actions for the product detail page. */
export function ProductActions({ product }: { product: Product }) {
  const { has, toggle, hydrated } = useWishlist();
  const [copied, setCopied] = React.useState(false);
  const wishlisted = hydrated && has(product.id);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      /* dismissed */
    }
  };

  return (
    <div className="space-y-3">
      <Button asChild variant="gradient" size="lg" className="w-full">
        <a
          href={`/go/${product.slug}?src=detail`}
          target="_blank"
          rel="nofollow sponsored noopener"
        >
          Buy at {product.merchantSlug.replace(/-/g, " ")}
          <ExternalLink className="h-5 w-5" />
        </a>
      </Button>
      <div className="flex gap-3">
        <Button
          variant="outline"
          size="lg"
          className="flex-1"
          onClick={() => toggle(product.id)}
          aria-pressed={wishlisted}
        >
          <Heart
            className={cn("h-5 w-5", wishlisted && "fill-accent text-accent")}
          />
          {wishlisted ? "Saved" : "Save"}
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="flex-1"
          onClick={share}
        >
          {copied ? (
            <>
              <Check className="h-5 w-5" /> Copied
            </>
          ) : (
            <>
              <Share2 className="h-5 w-5" /> Share
            </>
          )}
        </Button>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        You&apos;ll be redirected to the merchant to complete your purchase
        securely. We may earn a commission.
      </p>
    </div>
  );
}
