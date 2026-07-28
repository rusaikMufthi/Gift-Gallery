import { NextResponse } from "next/server";
import { giftFinderSchema } from "@/lib/validations";
import { recommendGifts } from "@/services";

/** POST /api/gift-finder — return scored gift recommendations. */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = giftFinderSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 422 },
    );
  }

  const products = await recommendGifts(parsed.data, 12);
  return NextResponse.json({ products });
}
