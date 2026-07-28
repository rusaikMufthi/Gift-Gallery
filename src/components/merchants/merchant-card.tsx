import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Merchant } from "@/types";
import { Card } from "@/components/ui/card";

export function MerchantCard({ merchant }: { merchant: Merchant }) {
  return (
    <Link href={`/merchants/${merchant.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col items-center p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
        <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-muted">
          <Image
            src={merchant.logo}
            alt={merchant.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <h3 className="mt-4 font-semibold group-hover:text-primary">
          {merchant.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {merchant.description}
        </p>
        <div className="mt-3 flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-medium">{merchant.rating.toFixed(1)}</span>
        </div>
      </Card>
    </Link>
  );
}
