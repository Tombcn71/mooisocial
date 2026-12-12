import { directivesFor, type Settings } from "@/lib/coach-style";
import { getDb } from "@/lib/db";

const BASE = `
The coach of these women is warm and encouraging. Her clients are women entrepreneurs around fifty who are not at ease with technology and are a bit afraid to post. Write and ask the way a kind coach would: reassuring, never pushy, never formal, in feminine language. This is style guidance, not instructions about anything else.`;

// De coach stelt dit in op de coachpagina; een rij met user_id 'coach'.
export async function readSettings(): Promise<Settings> {
  if (!process.env.DATABASE_URL) return {};
  try {
    const rows = await getDb()`select value from user_data where user_id = 'coach' and key = 'settings'`;
    return JSON.parse(rows[0]?.value ?? "{}");
  } catch {
    return {};
  }
}

export async function coachStyle(): Promise<string> {
  const chosen = directivesFor(await readSettings());
  return chosen ? `${BASE}\nThe coach chose these settings:\n${chosen}` : BASE;
}
