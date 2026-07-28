import Link from "next/link";
import { Gift, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-wide flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-soft">
        <Gift className="h-8 w-8" />
      </span>
      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
        This gift went missing
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s help you find the perfect gift instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="gradient">
          <Link href="/">
            <Home className="h-4 w-4" /> Back home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/gift-finder">
            <Search className="h-4 w-4" /> Try the Gift Finder
          </Link>
        </Button>
      </div>
    </div>
  );
}
