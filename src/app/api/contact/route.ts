import { NextResponse } from "next/server";
import { getCollections } from "@/db";
import type { Contact } from "@/db/schema";
import { createMemoryId, ensureSeeded, getMemoryStore } from "@/db/seed";

export async function POST(request: Request) {
  await ensureSeeded();
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      subject?: string;
      message?: string;
    };
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
    }

    const contact: Contact = {
      id: createMemoryId("contacts"),
      name: String(body.name),
      email: String(body.email),
      phone: String(body.phone),
      subject: String(body.subject || "General enquiry"),
      message: String(body.message),
      createdAt: new Date(),
    };

    const collections = await getCollections();
    if (collections) {
      await collections.contacts.insertOne(contact);
    } else {
      getMemoryStore().contacts.push(contact);
    }

    return NextResponse.json({ ok: true, database: collections ? "mongodb" : "fallback" });
  } catch {
    return NextResponse.json({ error: "Could not send message." }, { status: 500 });
  }
}
