import { z } from "zod";

/**
 * Validated environment configuration.
 *
 * We validate lazily and fall back to sensible defaults so the app still builds
 * and renders (using the seed data source) even when no database or third-party
 * credentials are configured.
 */
const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().default("https://iqbwldztnyvzywczvuhi.supabase.co"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  DATA_SOURCE: z.enum(["seed", "prisma"]).default("seed"),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional(),
  NEXT_PUBLIC_CLARITY_PROJECT_ID: z.string().optional(),
  NEXT_PUBLIC_AFFILIATE_TAG: z.string().default("giftgallery-21"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  DATABASE_URL: process.env.DATABASE_URL,
  DATA_SOURCE: process.env.DATA_SOURCE,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  NEXT_PUBLIC_CLARITY_PROJECT_ID: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
  NEXT_PUBLIC_AFFILIATE_TAG: process.env.NEXT_PUBLIC_AFFILIATE_TAG,
});

export const env = parsed.success
  ? parsed.data
  : envSchema.parse({});

/** Whether to read from the Prisma/PostgreSQL data source. */
export const useDatabase = env.DATA_SOURCE === "prisma" && !!env.DATABASE_URL;
