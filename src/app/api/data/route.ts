import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { getDb } from "@/lib/db";

// Profiel en foto's per ingelogde gebruiker.
const Input = z.object({ key: z.enum(["profile", "photos", "coach"]), value: z.string().max(3_000_000) });

async function connect() {
  const sql = getDb();
  await sql`create table if not exists user_data (
    user_id text not null,
    key text not null,
    value text not null,
    updated_at timestamptz not null default now(),
    primary key (user_id, key)
  )`;
  return sql;
}

export async function GET() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });

  try {
    const sql = await connect();
    const rows = await sql`select key, value from user_data where user_id = ${userId}`;
    return Response.json(Object.fromEntries(rows.map((row) => [row.key, row.value])));
  } catch (error) {
    console.error("Gegevens ophalen mislukt", error);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });

  const input = Input.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });
  const { key, value } = input.data;

  try {
    const sql = await connect();
    await sql`insert into user_data (user_id, key, value) values (${userId}, ${key}, ${value})
      on conflict (user_id, key) do update set value = excluded.value, updated_at = now()`;
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Gegevens opslaan mislukt", error);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
