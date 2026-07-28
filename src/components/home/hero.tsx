"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search/search-bar";

const popularSearches = [
  { label: "For Dad", href: "/recipients/dad" },
  { label: "Christmas", href: "/occasions/christmas" },
  { label: "Under £20", href: "/search?budget=under-20" },
  { label: "Tech Gifts", href: "/categories/tech-gifts" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="container-wide relative py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm font-medium shadow-soft backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-accent" />
            Curated gifts from trusted retailers
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            Find the Perfect Gift for{" "}
            <span className="gradient-text">Every Occasion</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground"
          >
            Discover thoughtful gift ideas tailored to the recipient, occasion,
            interest and budget — then buy securely from the retailers you trust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-8 max-w-xl"
          >
            <SearchBar size="lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 flex flex-col items-center gap-4"
          >
            <Button asChild variant="gradient" size="lg">
              <Link href="/gift-finder">
                <Gift className="h-5 w-5" />
                Launch the Gift Finder
              </Link>
            </Button>

            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Popular:</span>
              {popularSearches.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="rounded-full border bg-background/60 px-3 py-1 font-medium backdrop-blur transition-colors hover:bg-secondary"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex items-center justify-center gap-1.5 text-sm text-muted-foreground"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
            </span>
            Loved by 50,000+ thoughtful gift-givers
          </motion.div>
        </div>
      </div>
    </section>
  );
}
