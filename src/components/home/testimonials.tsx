"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Testimonial } from "@/types";
import { RatingStars } from "@/components/shared/rating-stars";
import { Card } from "@/components/ui/card";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t, i) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <Card className="flex h-full flex-col p-6">
            <RatingStars rating={t.rating} />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              “{t.quote}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full bg-muted">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
