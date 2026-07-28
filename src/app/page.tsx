import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteFaqs } from "@/constants/site";
import {
  getFeaturedCategories,
  getFeaturedOccasions,
  getFeaturedRecipients,
  getFeaturedMerchants,
  getTrendingProducts,
  getEditorsPicks,
  getBestSellers,
  getRecentlyAdded,
  getLatestPosts,
  getAuthorBySlug,
  getBlogCategories,
} from "@/services";
import { testimonials } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { faqSchema } from "@/lib/structured-data";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { CollectionCard } from "@/components/shared/collection-card";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductScroller } from "@/components/products/product-scroller";
import { MerchantCard } from "@/components/merchants/merchant-card";
import { BlogCard } from "@/components/blog/blog-card";
import { FaqSection } from "@/components/shared/faq-section";
import { AdSlot } from "@/components/shared/ad-slot";
import { Hero } from "@/components/home/hero";
import { Testimonials } from "@/components/home/testimonials";
import { NewsletterSection } from "@/components/home/newsletter-section";

export const metadata = buildMetadata({ path: "/" });

export default async function HomePage() {
  const [
    categories,
    occasions,
    recipients,
    merchants,
    trending,
    editorsPicks,
    bestSellers,
    recent,
    posts,
    blogCats,
  ] = await Promise.all([
    getFeaturedCategories(),
    getFeaturedOccasions(),
    getFeaturedRecipients(),
    getFeaturedMerchants(),
    getTrendingProducts(10),
    getEditorsPicks(10),
    getBestSellers(10),
    getRecentlyAdded(10),
    getLatestPosts(3),
    getBlogCategories(),
  ]);

  const postAuthors = await Promise.all(
    posts.map((p) => getAuthorBySlug(p.authorSlug)),
  );

  return (
    <>
      <Hero />

      {/* Featured Categories */}
      <Section muted>
        <SectionHeading
          eyebrow="Browse"
          title="Featured Categories"
          description="Jump straight to the gifts that fit the moment."
          href="/categories"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.slice(0, 6).map((c) => (
            <CollectionCard
              key={c.id}
              href={`/categories/${c.slug}`}
              name={c.name}
              image={c.image}
              icon={c.icon}
            />
          ))}
        </div>
      </Section>

      {/* Trending Gifts */}
      <Section>
        <SectionHeading
          eyebrow="Hot right now"
          title="Trending Gifts"
          description="The gifts everyone is loving this season."
          href="/search?sort=rating"
        />
        <div className="mt-8">
          <ProductScroller products={trending} />
        </div>
      </Section>

      {/* Popular Occasions */}
      <Section muted>
        <SectionHeading
          eyebrow="Shop by moment"
          title="Popular Occasions"
          href="/occasions"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {occasions.slice(0, 8).map((o) => (
            <CollectionCard
              key={o.id}
              href={`/occasions/${o.slug}`}
              name={o.name}
              description={o.description}
              image={o.image}
              icon={o.icon}
            />
          ))}
        </div>
      </Section>

      <div className="container-wide">
        <AdSlot format="leaderboard" />
      </div>

      {/* Editor's Picks */}
      <Section>
        <SectionHeading
          eyebrow="Handpicked"
          title="Editor's Picks"
          description="Our team's favourite finds, tried and tested."
          href="/search?sort=rating"
        />
        <div className="mt-8">
          <ProductGrid products={editorsPicks.slice(0, 8)} priorityCount={4} />
        </div>
      </Section>

      {/* Featured Merchants */}
      <Section muted>
        <SectionHeading
          eyebrow="Trusted partners"
          title="Featured Merchants"
          description="We only recommend retailers we trust."
          href="/merchants"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {merchants.slice(0, 5).map((m) => (
            <MerchantCard key={m.id} merchant={m} />
          ))}
        </div>
      </Section>

      {/* Shop by Recipient */}
      <Section>
        <SectionHeading
          eyebrow="Who's it for?"
          title="Shop by Recipient"
          href="/recipients"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {recipients.slice(0, 6).map((r) => (
            <CollectionCard
              key={r.id}
              href={`/recipients/${r.slug}`}
              name={r.name}
              image={r.image}
              icon={r.icon}
            />
          ))}
        </div>
      </Section>

      {/* Best Sellers */}
      <Section muted>
        <SectionHeading
          eyebrow="Crowd favourites"
          title="Best Sellers"
          href="/search?sort=rating"
        />
        <div className="mt-8">
          <ProductScroller products={bestSellers} />
        </div>
      </Section>

      {/* Holiday Collections (occasions as banners) */}
      <Section>
        <SectionHeading
          eyebrow="Seasonal"
          title="Holiday Collections"
          description="Get ahead with curated seasonal gift edits."
        />
        <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-3">
          {["christmas", "valentines-day", "mothers-day"].map((slug) => {
            const occ = occasions.find((o) => o.slug === slug);
            if (!occ) return null;
            return (
              <CollectionCard
                key={occ.id}
                href={`/occasions/${occ.slug}`}
                name={occ.name}
                description={occ.description}
                image={occ.image}
                icon={occ.icon}
                className="aspect-[16/10]"
              />
            );
          })}
        </div>
      </Section>

      {/* Recently Added */}
      <Section muted>
        <SectionHeading
          eyebrow="Fresh finds"
          title="Recently Added Gifts"
          href="/search?sort=newest"
        />
        <div className="mt-8">
          <ProductGrid products={recent.slice(0, 8)} />
        </div>
      </Section>

      {/* Newsletter */}
      <Section>
        <NewsletterSection />
      </Section>

      {/* Latest Blog Posts */}
      <Section muted>
        <SectionHeading
          eyebrow="Read"
          title="Latest from the Blog"
          description="Guides, ideas and inspiration from our gifting experts."
          href="/blog"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard
              key={post.id}
              post={post}
              author={postAuthors[i] ?? undefined}
              category={blogCats.find((c) => c.slug === post.categorySlug)}
            />
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeading
          eyebrow="Loved by gift-givers"
          title="What our users say"
          align="center"
        />
        <div className="mt-10">
          <Testimonials items={testimonials} />
        </div>
      </Section>

      {/* FAQs */}
      <Section muted>
        <SectionHeading
          eyebrow="Questions?"
          title="Frequently Asked Questions"
          align="center"
        />
        <div className="mt-10">
          <FaqSection faqs={siteFaqs} />
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/gift-finder"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Still stuck? Try the Gift Finder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <JsonLd data={faqSchema(siteFaqs)} />
    </>
  );
}
