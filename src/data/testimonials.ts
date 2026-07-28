import type { Testimonial } from "@/types";

const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/120/120`;

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Charlotte M.",
    role: "Verified user",
    avatar: avatar("test-charlotte"),
    quote:
      "The Gift Finder saved my Christmas! I answered a few questions and found the perfect present for my notoriously fussy brother in minutes.",
    rating: 5,
  },
  {
    id: "test-2",
    name: "David R.",
    role: "Verified user",
    avatar: avatar("test-david"),
    quote:
      "I love that everything links straight through to trusted retailers. No dodgy checkouts — just great ideas and a smooth, safe purchase.",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Aisha K.",
    role: "Verified user",
    avatar: avatar("test-aisha"),
    quote:
      "Beautifully designed and genuinely useful. The curated collections are spot on and I always find something a little different.",
    rating: 5,
  },
  {
    id: "test-4",
    name: "Tom W.",
    role: "Verified user",
    avatar: avatar("test-tom"),
    quote:
      "Finally a gift site that doesn't feel spammy. Clean, fast and full of thoughtful ideas. My go-to for every birthday now.",
    rating: 4,
  },
];
