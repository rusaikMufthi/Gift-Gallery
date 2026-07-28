import type { BudgetRange, Faq } from "@/types";

/** Global site configuration. Central source for branding & metadata. */
export const siteConfig = {
  name: "Gift Gallery",
  shortName: "GiftGallery",
  tagline: "Find the Perfect Gift for Every Occasion",
  description:
    "Gift Gallery helps you discover the perfect gift for every occasion, recipient, interest and budget — curated from trusted merchants around the web.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og-image.png",
  locale: "en_GB",
  defaultCurrency: "GBP" as const,
  creator: "Gift Gallery Team",
  keywords: [
    "gift ideas",
    "gift finder",
    "gift recommendations",
    "birthday gifts",
    "christmas gifts",
    "gifts for him",
    "gifts for her",
    "affiliate gifts",
  ],
  links: {
    twitter: "https://twitter.com/giftgallery",
    facebook: "https://facebook.com/giftgallery",
    instagram: "https://instagram.com/giftgallery",
    pinterest: "https://pinterest.com/giftgallery",
  },
  contactEmail: "hello@giftgallery.example",
};

export type SiteConfig = typeof siteConfig;

/** Primary navigation used by the header. */
export const mainNav = [
  { title: "Home", href: "/" },
  { title: "Gift Finder", href: "/gift-finder" },
  { title: "Categories", href: "/categories" },
  { title: "Occasions", href: "/occasions" },
  { title: "Recipients", href: "/recipients" },
  { title: "Merchants", href: "/merchants" },
  { title: "Blog", href: "/blog" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

/** Footer link groups. */
export const footerNav = {
  explore: [
    { title: "Gift Finder", href: "/gift-finder" },
    { title: "Categories", href: "/categories" },
    { title: "Occasions", href: "/occasions" },
    { title: "Recipients", href: "/recipients" },
    { title: "Merchants", href: "/merchants" },
  ],
  company: [
    { title: "About", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Cookie Policy", href: "/cookie-policy" },
    { title: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { title: "Disclaimer", href: "/disclaimer" },
    { title: "Terms & Conditions", href: "/terms" },
  ],
};

/** Budget tiers used by the Gift Finder & product filters. */
export const budgetRanges: BudgetRange[] = [
  { id: "under-20", label: "Under £20", min: 0, max: 20 },
  { id: "20-50", label: "£20 – £50", min: 20, max: 50 },
  { id: "50-100", label: "£50 – £100", min: 50, max: 100 },
  { id: "luxury", label: "Luxury (£100+)", min: 100, max: Number.MAX_SAFE_INTEGER },
];

/** Site-wide FAQs surfaced on the homepage. */
export const siteFaqs: Faq[] = [
  {
    question: "How does Gift Gallery work?",
    answer:
      "We curate gift ideas from trusted retailers across the web. Browse by occasion, recipient, interest or budget — or use our Gift Finder. When you find something you love, we send you to the merchant to complete your purchase securely.",
  },
  {
    question: "Do you sell products directly?",
    answer:
      "No. Gift Gallery is a discovery platform. We never process payments. Every purchase happens on the merchant's own website, so you get their full customer protection and returns policy.",
  },
  {
    question: "How do you make money?",
    answer:
      "When you click through to a merchant and make a purchase, we may earn a small affiliate commission at no extra cost to you. This keeps Gift Gallery free to use.",
  },
  {
    question: "Are the prices always up to date?",
    answer:
      "Prices and availability are set by the merchants and can change. We always show the latest price on the merchant's site before you check out, so you'll never be caught out.",
  },
  {
    question: "Is the Gift Finder free?",
    answer:
      "Absolutely. Our Gift Finder is completely free — answer a few quick questions and we'll suggest thoughtful gifts tailored to your recipient, occasion and budget.",
  },
];

export const PRODUCTS_PER_PAGE = 12;
export const POSTS_PER_PAGE = 6;
