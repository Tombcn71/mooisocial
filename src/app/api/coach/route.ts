import { z } from "zod";
import { readSettings } from "@/lib/coach";
import { getDb } from "@/lib/db";

// Zonder inloggen, maar opslaan kan alleen met de geheime sleutel uit de link van de coach.
const Input = z.record(z.string().max(20), z.number().int().min(0).max(5));

export async function GET() {
  return Response.json(await readSettings());
}

export async function PUT(request: Request) {
  const key = process.env.COACH_KEY;
  if (!key || request.headers.get("x-coach-key") !== key) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const input = Input.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });

  try {
    const sql = getDb();
    await sql`create table if not exists user_data (
      user_id text not null, key text not null, value text not null,
      updated_at timestamptz not null default now(), primary key (user_id, key))`;
    await sql`insert into user_data (user_id, key, value) values ('coach', 'settings', ${JSON.stringify(input.data)})
      on conflict (user_id, key) do update set value = excluded.value, updated_at = now()`;
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Coachinstellingen opslaan mislukt", error);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
