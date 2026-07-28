"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

/** Command-style search overlay with live product suggestions. */
export function SearchDialog({ trigger }: { trigger: React.ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(false);
  const debounced = useDebounce(query, 250);

  React.useEffect(() => {
    let active = true;
    const term = debounced.trim();
    if (!term) {
      setResults([]);
      return;
    }
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(term)}`)
      .then((res) => res.json())
      .then((data: { products: Product[] }) => {
        if (active) setResults(data.products ?? []);
      })
      .catch(() => active && setResults([]))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [debounced]);

  const goToSearch = () => {
    setOpen(false);
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="top" className="mx-auto max-w-2xl rounded-b-2xl">
        <SheetHeader>
          <SheetTitle>Search gifts</SheetTitle>
        </SheetHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToSearch();
          }}
          className="mt-4 flex items-center gap-2 rounded-xl border bg-background px-4"
        >
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gifts, brands, occasions…"
            className="h-12 w-full bg-transparent outline-none"
          />
        </form>

        <div className="mt-4 max-h-[50vh] overflow-y-auto">
          {loading && (
            <p className="px-1 py-6 text-center text-sm text-muted-foreground">
              Searching…
            </p>
          )}
          {!loading && debounced && results.length === 0 && (
            <p className="px-1 py-6 text-center text-sm text-muted-foreground">
              No results for “{debounced}”.
            </p>
          )}
          <ul className="space-y-1">
            {results.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(`/products/${product.slug}`);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-secondary"
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={product.images[0]}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {product.title}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {formatPrice(product.price, product.currency)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {query && (
          <Button
            variant="ghost"
            className="mt-2 w-full justify-between"
            onClick={goToSearch}
          >
            See all results for “{query}”
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </SheetContent>
    </Sheet>
  );
}
