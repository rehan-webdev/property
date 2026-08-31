import { getMongoHealth } from "@/db";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeeded();
    const mongo = await getMongoHealth();
    return Response.json({ ok: true, ...mongo });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        database: "mongodb",
        error: error instanceof Error ? error.message : "Unknown MongoDB health error",
      },
      { status: 500 },
    );
  }
}
