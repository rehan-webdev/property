import { NextResponse } from "next/server";
import { getCollections } from "@/db";
import type { NewsletterSubscriber } from "@/db/schema";
import { createMemoryId, ensureSeeded, getMemoryStore } from "@/db/seed";

export async function POST(request: Request) {
  await ensureSeeded();
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }

    const subscriber: NewsletterSubscriber = {
      id: createMemoryId("newsletter"),
      email,
      createdAt: new Date(),
    };

    const collections = await getCollections();
    if (collections) {
      await collections.newsletter.updateOne({ email }, { $setOnInsert: subscriber }, { upsert: true });
    } else if (!getMemoryStore().newsletter.some((item) => item.email === email)) {
      getMemoryStore().newsletter.push(subscriber);
    }

    return NextResponse.json({ ok: true, database: collections ? "mongodb" : "fallback" });
  } catch {
    return NextResponse.json({ error: "Could not subscribe." }, { status: 500 });
  }
}
