import { NextResponse } from "next/server";
import { getSearchSuggestions } from "@/services";

/** GET /api/search?q=term — live product search suggestions. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const products = await getSearchSuggestions(q, 6);
  return NextResponse.json({ products });
}
