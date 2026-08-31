import { NextResponse } from "next/server";
import { getProperties } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const properties = await getProperties({
    q: searchParams.get("q") ?? undefined,
    type: searchParams.get("type") ?? undefined,
    status: searchParams.get("status") ?? undefined,
    neighborhood: searchParams.get("neighborhood") ?? undefined,
    minPrice: searchParams.get("minPrice") ?? undefined,
    maxPrice: searchParams.get("maxPrice") ?? undefined,
    beds: searchParams.get("beds") ?? undefined,
  });
  return NextResponse.json({ properties });
}
