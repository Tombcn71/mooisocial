import { z } from "zod";
import { getDb } from "@/lib/db";

const Input = z.object({
  type: z.enum(["compliment", "idea", "change"]),
  message: z.string().trim().min(2).max(2000),
  lang: z.enum(["es", "en"]),
});

export async function POST(request: Request) {
  const input = Input.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "invalid" }, { status: 400 });

  const { type, message, lang } = input.data;

  // Zonder database staat de feedback alleen (tijdelijk) in de logs van Vercel.
  if (!process.env.DATABASE_URL) {
    console.log("FEEDBACK", JSON.stringify(input.data));
    return Response.json({ saved: "log" });
  }

  try {
    const sql = getDb();
    await sql`create table if not exists feedback (
      id serial primary key,
      type text not null,
      message text not null,
      lang text not null,
      created_at timestamptz not null default now()
    )`;
    await sql`insert into feedback (type, message, lang) values (${type}, ${message}, ${lang})`;
    return Response.json({ saved: "database" });
  } catch (error) {
    console.error("Feedback opslaan mislukt", error);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
