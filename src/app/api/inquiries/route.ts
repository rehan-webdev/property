import { NextResponse } from "next/server";
import { getCollections } from "@/db";
import type { Inquiry } from "@/db/schema";
import { createMemoryId, ensureSeeded, getMemoryStore } from "@/db/seed";

export async function POST(request: Request) {
  await ensureSeeded();
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      propertyId?: number | string;
    };
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
    }

    const propertyId = body.propertyId ? Number(body.propertyId) : null;
    const inquiry: Inquiry = {
      id: createMemoryId("inquiries"),
      name: String(body.name),
      email: String(body.email),
      phone: String(body.phone),
      message: String(body.message),
      propertyId: propertyId && !Number.isNaN(propertyId) ? propertyId : null,
      createdAt: new Date(),
    };

    const collections = await getCollections();
    if (collections) {
      await collections.inquiries.insertOne(inquiry);
    } else {
      getMemoryStore().inquiries.push(inquiry);
    }

    return NextResponse.json({ ok: true, database: collections ? "mongodb" : "fallback" });
  } catch {
    return NextResponse.json({ error: "Could not save inquiry." }, { status: 500 });
  }
}
