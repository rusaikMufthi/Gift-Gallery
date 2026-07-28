import { z } from "zod";

/** Shared Zod schemas used by both client forms and API routes. */

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  source: z.string().optional(),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please add a subject."),
  message: z
    .string()
    .min(10, "Your message should be at least 10 characters.")
    .max(2000, "Your message is too long."),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const giftFinderSchema = z.object({
  recipient: z.string().optional(),
  occasion: z.string().optional(),
  budget: z.enum(["under-20", "20-50", "50-100", "luxury"]).optional(),
  interests: z.array(z.string()).optional(),
});
export type GiftFinderInput = z.infer<typeof giftFinderSchema>;
