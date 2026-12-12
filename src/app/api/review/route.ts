import { z } from "zod";
import { getDb } from "@/lib/db";

// Ideeën van Martina bij pagina's en onderdelen. Alles werkt zonder inloggen.
const Input = z.object({
  path: z.string().max(200),
  selector: z.string().max(300),
  snippet: z.string().max(200),
  width: z.number().int().min(0).max(5000),
  category: z.enum(["design", "function", "text", "other"]),
  importance: z.enum(["nice", "better", "must"]),
  message: z.string().trim().min(2).max(2000),
});

async function connect() {
  const sql = getDb();
  await sql`create table if not exists review_notes (
    id serial primary key,
    path text not null,
    selector text not null,
    snippet text not null,
    width int not null,
    message text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`alter table review_notes add column if not exists category text not null default 'other'`;
  await sql`alter table review_notes add column if not exists importance text not null default 'better'`;
  await sql`alter table review_notes add column if not exists english text not null default ''`;
  await sql`alter table review_notes add column if not exists done boolean not null default false`;
  return sql;
}

export async function GET() {
  try {
    const sql = await connect();
    return Response.json(await sql`select * from review_notes order by done, id desc limit 300`);
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const input = Input.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });
  const { path, selector, snippet, width, category, importance, message } = input.data;

  try {
    const sql = await connect();
    await sql`insert into review_notes (path, selector, snippet, width, category, importance, message, english)
      values (${path}, ${selector}, ${snippet}, ${width}, ${category}, ${importance}, ${message}, ${message})`;
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Opmerking opslaan mislukt", error);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const input = z.object({ id: z.number().int(), done: z.boolean() }).safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });
  try {
    const sql = await connect();
    await sql`update review_notes set done = ${input.data.done} where id = ${input.data.id}`;
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const input = z.object({ id: z.number().int() }).safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });
  try {
    const sql = await connect();
    await sql`delete from review_notes where id = ${input.data.id}`;
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
