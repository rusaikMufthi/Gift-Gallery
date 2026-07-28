import { useDatabase } from "@/lib/env";
import type { ContactInput, NewsletterInput } from "@/lib/validations";

/**
 * Engagement service — newsletter, contact, and affiliate click tracking.
 *
 * Persists clicks, newsletter signups, and contact messages to Supabase PostgreSQL.
 */

export async function subscribeToNewsletter(
  input: NewsletterInput,
): Promise<void> {
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();

    await supabase.from("newsletter_subscribers").upsert(
      {
        email: input.email,
        source: input.source || "homepage",
        created_at: new Date().toISOString(),
      },
      { onConflict: "email" }
    );
  } catch (err) {
    console.warn("Failed to save newsletter subscriber to Supabase:", err);
  }

  if (useDatabase) {
    try {
      const { prisma } = await import("@/lib/prisma");
      await prisma.newsletterSubscriber.upsert({
        where: { email: input.email },
        update: { source: input.source },
        create: { email: input.email, source: input.source },
      });
    } catch (e) {
      // Prisma optional fallback
    }
  }
}

export async function submitContactMessage(
  input: ContactInput,
): Promise<void> {
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();

    await supabase.from("contact_messages").insert({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    console.warn("Failed to save contact message to Supabase:", err);
  }

  if (useDatabase) {
    try {
      const { prisma } = await import("@/lib/prisma");
      await prisma.contactMessage.create({ data: input });
    } catch (e) {
      // Prisma optional fallback
    }
  }
}

export interface ClickEvent {
  productId: string;
  merchantSlug?: string;
  source?: string;
  referrer?: string;
  userAgent?: string;
}

export async function trackAffiliateClick(event: ClickEvent): Promise<void> {
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();

    await supabase.from("clicks").insert({
      product_id: event.productId,
      merchant_slug: event.merchantSlug,
      source: event.source,
      referrer: event.referrer,
      user_agent: event.userAgent,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    console.warn("Failed to record affiliate click in Supabase:", err);
  }

  if (useDatabase) {
    try {
      const { prisma } = await import("@/lib/prisma");
      await prisma.click.create({
        data: {
          productId: event.productId,
          merchantSlug: event.merchantSlug,
          source: event.source,
          referrer: event.referrer,
          userAgent: event.userAgent,
        },
      });
    } catch (e) {
      // Prisma optional fallback
    }
  }
}
