import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

interface CollectionCardProps {
  href: string;
  name: string;
  description?: string;
  image: string;
  icon?: string;
  className?: string;
}

/** Visual card for categories, occasions and recipients. */
export function CollectionCard({
  href,
  name,
  description,
  image,
  icon,
  className,
}: CollectionCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow",
        className,
      )}
    >
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {icon && (
        <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
          <Icon name={icon} className="h-5 w-5" />
        </div>
      )}

      <div className="relative p-4 text-white">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{name}</h3>
          <ArrowUpRight className="h-5 w-5 translate-y-1 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100" />
        </div>
        {description && (
          <p className="mt-1 line-clamp-2 text-sm text-white/80">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
}
