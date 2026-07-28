import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { subscribeToNewsletter } from "@/services/engagement.service";

/** POST /api/newsletter — subscribe an email address. */
export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limited = rateLimit(`newsletter:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!limited.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 422 },
    );
  }

  await subscribeToNewsletter(parsed.data);

  return NextResponse.json({ success: true });
}
