import type { Author, BlogCategory, BlogPost, BlogTag } from "@/types";

export const authors: Author[] = [
  {
    id: "auth-emma",
    slug: "emma-clarke",
    name: "Emma Clarke",
    bio: "Emma is our lead gifting editor with a decade of experience curating thoughtful presents for every occasion.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "auth-james",
    slug: "james-patel",
    name: "James Patel",
    bio: "James covers tech and gadgets, hunting down the smartest gifts that actually get used.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "auth-sofia",
    slug: "sofia-rossi",
    name: "Sofia Rossi",
    bio: "Sofia writes about sustainable living and eco-friendly gifting that's kind to the planet.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
  },
];

export const blogCategories: BlogCategory[] = [
  { id: "bcat-guides", slug: "gift-guides", name: "Gift Guides" },
  { id: "bcat-occasions", slug: "occasions", name: "Occasions" },
  { id: "bcat-trends", slug: "trends", name: "Trends" },
  { id: "bcat-eco", slug: "sustainable", name: "Sustainable" },
];

export const blogTags: BlogTag[] = [
  { id: "btag-budget", slug: "budget", name: "Budget" },
  { id: "btag-luxury", slug: "luxury", name: "Luxury" },
  { id: "btag-him", slug: "for-him", name: "For Him" },
  { id: "btag-her", slug: "for-her", name: "For Her" },
  { id: "btag-christmas", slug: "christmas", name: "Christmas" },
  { id: "btag-eco", slug: "eco", name: "Eco" },
  { id: "btag-personalized", slug: "personalized", name: "Personalized" },
];

const body = (intro: string, sections: [string, string][]) => `
${intro}

${sections
  .map(
    ([heading, text]) => `## ${heading}

${text}`,
  )
  .join("\n\n")}

## Final thoughts

The best gifts show that you truly know the person. Use these ideas as a starting point, add a personal touch, and you can't go wrong. Browse our curated collections to find the perfect match, then click through to a trusted merchant to buy with confidence.
`;

export const blogPosts: BlogPost[] = [
  {
    id: "post-fathers-day",
    slug: "best-fathers-day-gifts",
    title: "The Best Father's Day Gifts to Wow Dad This Year",
    excerpt:
      "From gadgets to grooming, our editors have rounded up the most thoughtful Father's Day gifts for every kind of dad.",
    content: body(
      "Father's Day is the perfect moment to show dad how much he means to you. Whether he's a gadget lover, a keen cook, or happiest with a good whisky, we've got ideas he'll genuinely love.",
      [
        [
          "For the tech-loving dad",
          "A pair of noise-cancelling headphones or a sleek smartwatch will delight the dad who loves his gadgets. Look for long battery life and easy setup so he can enjoy it straight away.",
        ],
        [
          "For the foodie dad",
          "A single malt whisky tasting set or a barista-grade espresso machine turns everyday routines into a treat. Pair with a heartfelt card for extra points.",
        ],
        [
          "For the adventurous dad",
          "Experience gifts like a supercar driving day create memories that last far longer than any object. Perfect for the dad who has everything.",
        ],
      ],
    ),
    coverImage: "/images/fathers-day-blog.png",
    featured: true,
    readingTime: 6,
    publishedAt: "2026-05-20",
    authorSlug: "james-patel",
    categorySlug: "occasions",
    tagSlugs: ["for-him", "luxury"],
  },
  {
    id: "post-christmas-50",
    slug: "christmas-gifts-under-50",
    title: "25 Christmas Gifts Under £50 Everyone Will Love",
    excerpt:
      "Great gifting doesn't have to break the bank. Here are our favourite Christmas presents, all under £50.",
    content: body(
      "The holidays can get expensive fast, but thoughtful gifting is about the sentiment, not the price tag. These crowd-pleasers all come in under £50.",
      [
        [
          "Cosy home treats",
          "Hand-poured soy candles, botanical bath bomb sets and soft blankets make the season feel magical without stretching your budget.",
        ],
        [
          "Fun and games",
          "An award-winning family board game or a retro instant camera guarantees laughter around the tree on Christmas Day.",
        ],
        [
          "Little luxuries",
          "A three-month artisan coffee subscription feels indulgent yet stays affordable — and keeps giving long after December.",
        ],
      ],
    ),
    coverImage: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1200&auto=format&fit=crop",
    featured: true,
    readingTime: 7,
    publishedAt: "2025-11-30",
    authorSlug: "emma-clarke",
    categorySlug: "gift-guides",
    tagSlugs: ["budget", "christmas"],
  },
  {
    id: "post-coffee-lovers",
    slug: "gift-ideas-for-coffee-lovers",
    title: "Gift Ideas for Coffee Lovers: From Beans to Machines",
    excerpt:
      "Know someone who can't start the day without a proper brew? These gifts are guaranteed to hit the spot.",
    content: body(
      "For coffee lovers, the ritual is everything. The right gift can transform their morning cup into a genuine moment of joy.",
      [
        [
          "Level up their brew",
          "A bean-to-cup espresso machine with a built-in grinder is the dream upgrade for anyone serious about coffee at home.",
        ],
        [
          "Explore new roasts",
          "A single-origin coffee subscription delivers fresh, exciting beans to their door each month, complete with tasting notes.",
        ],
        [
          "The finishing touches",
          "Add a quality ceramic mug or a milk frother to complete the home café experience.",
        ],
      ],
    ),
    coverImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop",
    featured: false,
    readingTime: 5,
    publishedAt: "2026-01-15",
    authorSlug: "emma-clarke",
    categorySlug: "gift-guides",
    tagSlugs: ["budget", "for-him", "for-her"],
  },
  {
    id: "post-eco-gifts",
    slug: "eco-friendly-gift-ideas",
    title: "Eco-Friendly Gift Ideas That Are Kind to the Planet",
    excerpt:
      "Thoughtful, sustainable gifts prove you can be generous and green at the same time.",
    content: body(
      "Sustainable gifting is one of the fastest-growing trends — and for good reason. These planet-friendly presents look great and do good.",
      [
        [
          "Everyday sustainable swaps",
          "A cork yoga mat or plastic-free bath bomb set makes a beautiful, guilt-free gift for the wellness lover.",
        ],
        [
          "Recycled and reusable",
          "Look for gifts made from recycled materials — like our plush teddy bear or weatherproof travel backpack — that last for years.",
        ],
        [
          "Experiences over things",
          "Experience gifts create memories without the packaging. A spa day or coffee subscription treads lightly on the planet.",
        ],
      ],
    ),
    coverImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
    featured: false,
    readingTime: 5,
    publishedAt: "2026-03-08",
    authorSlug: "sofia-rossi",
    categorySlug: "sustainable",
    tagSlugs: ["eco", "budget"],
  },
  {
    id: "post-him",
    slug: "birthday-gifts-for-him",
    title: "Birthday Gifts for Him: Ideas He'll Actually Use",
    excerpt:
      "Skip the socks. Our guide to birthday gifts for him is packed with ideas he'll genuinely appreciate.",
    content: body(
      "Shopping for the man in your life? Whether it's your dad, husband, brother or best friend, these birthday gift ideas are winners.",
      [
        [
          "The everyday upgrade",
          "A heritage leather wallet or premium headphones are gifts he'll use every single day and think of you each time.",
        ],
        [
          "For the hobbyist",
          "Match the gift to his passion — a mechanical keyboard for the gamer, a turntable for the music lover, or a whisky set for the connoisseur.",
        ],
        [
          "Make it memorable",
          "Add a personalised touch with a monogram, or go big with an experience like a supercar driving day.",
        ],
      ],
    ),
    coverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    featured: false,
    readingTime: 6,
    publishedAt: "2026-02-11",
    authorSlug: "james-patel",
    categorySlug: "gift-guides",
    tagSlugs: ["for-him"],
  },
  {
    id: "post-personalized",
    slug: "personalized-gift-ideas",
    title: "Personalized Gift Ideas That Feel Truly Special",
    excerpt:
      "A personal touch turns a nice gift into an unforgettable one. Here's how to get it right.",
    content: body(
      "Personalised gifts show real thought and effort. From engraved keepsakes to custom prints, these ideas will make anyone feel special.",
      [
        [
          "Keepsakes to treasure",
          "A personalised night sky star map or engraved jewellery box captures a meaningful moment in a way they'll cherish forever.",
        ],
        [
          "Everyday personal touches",
          "Monogrammed leather goods add a subtle, sophisticated personal note to items they use daily.",
        ],
        [
          "Tips for getting it right",
          "Double-check spellings and dates, order early to allow for made-to-order lead times, and choose a message that feels genuine.",
        ],
      ],
    ),
    coverImage: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=1200&auto=format&fit=crop",
    featured: true,
    readingTime: 5,
    publishedAt: "2026-04-02",
    authorSlug: "emma-clarke",
    categorySlug: "gift-guides",
    tagSlugs: ["personalized", "for-her"],
  },
];
