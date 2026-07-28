/**
 * Prisma seed script.
 *
 * Populates a PostgreSQL database from the same seed data that powers the
 * in-memory data source, so switching `DATA_SOURCE="prisma"` gives an
 * identical catalogue. Run with: `npm run db:seed`.
 */
import { PrismaClient, Prisma } from "@prisma/client";
import { categories } from "../src/data/categories";
import { occasions } from "../src/data/occasions";
import { recipients } from "../src/data/recipients";
import { interests } from "../src/data/interests";
import { merchants } from "../src/data/merchants";
import { products } from "../src/data/products";
import {
  authors,
  blogCategories,
  blogTags,
  blogPosts,
} from "../src/data/blog";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database…");

  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description,
        icon: c.icon,
        image: c.image,
        featured: c.featured,
      },
    });
  }

  for (const o of occasions) {
    await prisma.occasion.upsert({
      where: { slug: o.slug },
      update: {},
      create: {
        id: o.id,
        slug: o.slug,
        name: o.name,
        description: o.description,
        icon: o.icon,
        image: o.image,
        month: o.month,
        featured: o.featured,
      },
    });
  }

  for (const r of recipients) {
    await prisma.recipient.upsert({
      where: { slug: r.slug },
      update: {},
      create: {
        id: r.id,
        slug: r.slug,
        name: r.name,
        description: r.description,
        icon: r.icon,
        image: r.image,
        featured: r.featured,
      },
    });
  }

  for (const i of interests) {
    await prisma.interest.upsert({
      where: { slug: i.slug },
      update: {},
      create: { id: i.id, slug: i.slug, name: i.name, icon: i.icon },
    });
  }

  for (const m of merchants) {
    await prisma.merchant.upsert({
      where: { slug: m.slug },
      update: {},
      create: {
        id: m.id,
        slug: m.slug,
        name: m.name,
        description: m.description,
        logo: m.logo,
        website: m.website,
        rating: m.rating,
        commissionRate: m.commissionRate,
        affiliateTag: m.affiliateTag,
        featured: m.featured,
      },
    });
  }

  for (const p of products) {
    const category = categories.find((c) => c.slug === p.categorySlug)!;
    const merchant = merchants.find((m) => m.slug === p.merchantSlug)!;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        id: p.id,
        slug: p.slug,
        title: p.title,
        description: p.description,
        shortDesc: p.shortDesc,
        images: p.images,
        price: p.price,
        originalPrice: p.originalPrice,
        currency: p.currency,
        rating: p.rating,
        reviewCount: p.reviewCount,
        features: p.features,
        pros: p.pros,
        cons: p.cons,
        specs: p.specs as unknown as Prisma.InputJsonValue,
        affiliateUrl: p.affiliateUrl,
        trackingId: p.trackingId,
        commission: p.commission,
        featured: p.featured,
        editorsPick: p.editorsPick,
        bestSeller: p.bestSeller,
        trending: p.trending,
        categoryId: category.id,
        merchantId: merchant.id,
        occasions: {
          connect: p.occasionSlugs.map((slug) => ({ slug })),
        },
        recipients: {
          connect: p.recipientSlugs.map((slug) => ({ slug })),
        },
        interests: {
          connect: p.interestSlugs.map((slug) => ({ slug })),
        },
      },
    });
  }

  for (const a of authors) {
    await prisma.author.upsert({
      where: { slug: a.slug },
      update: {},
      create: {
        id: a.id,
        slug: a.slug,
        name: a.name,
        bio: a.bio,
        avatar: a.avatar,
      },
    });
  }

  for (const c of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug: c.slug },
      update: {},
      create: { id: c.id, slug: c.slug, name: c.name },
    });
  }

  for (const t of blogTags) {
    await prisma.blogTag.upsert({
      where: { slug: t.slug },
      update: {},
      create: { id: t.id, slug: t.slug, name: t.name },
    });
  }

  for (const post of blogPosts) {
    const author = authors.find((a) => a.slug === post.authorSlug)!;
    const category = blogCategories.find((c) => c.slug === post.categorySlug);
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        featured: post.featured,
        readingTime: post.readingTime,
        publishedAt: new Date(post.publishedAt),
        authorId: author.id,
        categoryId: category?.id,
        tags: { connect: post.tagSlugs.map((slug) => ({ slug })) },
      },
    });
  }

  console.log("✅ Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
