import { NextResponse } from "next/server";
import { getProductBySlug } from "@/services";
import { trackAffiliateClick } from "@/services/engagement.service";
import { env } from "@/lib/env";

/**
 * GET /go/[slug] — affiliate redirect + click tracking.
 *
 * We never process payments. This endpoint records the click (analytics-ready)
 * and forwards the user to the merchant's affiliate URL with the tracking tag
 * appended. Marked nofollow/sponsored on the client links for SEO compliance.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return NextResponse.redirect(new URL("/products", request.url));
  }

  // Fire-and-forget so redirect latency stays low.
  void trackAffiliateClick({
    productId: product.id,
    merchantSlug: product.merchantSlug,
    source: new URL(request.url).searchParams.get("src") ?? "product",
    referrer: request.headers.get("referer") ?? undefined,
    userAgent: request.headers.get("user-agent") ?? undefined,
  });

  const target = new URL(product.affiliateUrl);
  const tag = product.trackingId || env.NEXT_PUBLIC_AFFILIATE_TAG;
  if (tag && !target.searchParams.has("tag")) {
    target.searchParams.set("tag", tag);
  }

  return NextResponse.redirect(target.toString(), { status: 302 });
}
