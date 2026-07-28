"use client";

import * as React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { getActiveAdvertisement, AdvertisementRecord } from "@/services/advertisement.service";

type AdFormat = "leaderboard" | "banner" | "rectangle" | "sidebar" | "in-content";

const sizes: Record<AdFormat, string> = {
  leaderboard: "h-24 sm:h-28",
  banner: "h-20 sm:h-24",
  rectangle: "h-64",
  sidebar: "h-96",
  "in-content": "h-32",
};

/**
 * Advertisement placeholder and dynamic admin banner slot.
 * Renders active admin-configured banners or reserves layout space to prevent CLS.
 */
export function AdSlot({
  format = "leaderboard",
  label = "Advertisement",
  className,
}: {
  format?: AdFormat;
  label?: string;
  className?: string;
}) {
  const [ad, setAd] = React.useState<AdvertisementRecord | null>(null);

  React.useEffect(() => {
    async function loadActiveAd() {
      const activeAd = await getActiveAdvertisement(format);
      setAd(activeAd);
    }
    loadActiveAd();
  }, [format]);

  if (ad && ad.image_url) {
    return (
      <aside
        aria-label={ad.title}
        className={cn(
          "relative w-full overflow-hidden rounded-2xl border border-white/10 glass shadow-soft group transition-all",
          sizes[format],
          className,
        )}
      >
        <Link
          href={ad.target_url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="relative w-full h-full flex items-center justify-between p-4 bg-cover bg-center text-white"
          style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url(${ad.image_url})` }}
        >
          <div className="space-y-1 z-10">
            <span className="inline-block px-2 py-0.5 rounded-full bg-primary/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white">
              {ad.label || label}
            </span>
            <p className="text-base sm:text-lg font-bold font-display line-clamp-1 group-hover:underline">
              {ad.title}
            </p>
          </div>
          <div className="z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold hover:bg-white/30 transition-all shrink-0">
            <span>Shop Deal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </Link>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-secondary/40 text-center transition-all",
        sizes[format],
        className,
      )}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span className="mt-1 text-xs text-muted-foreground/70">
        Your ad could be here
      </span>
    </aside>
  );
}
