import { coachText } from "@/lib/coach-i18n";
import { getDb } from "@/lib/db";

// Voorlopig één coach: de laatst opgeslagen antwoorden van de coachpagina bepalen de toon.
export async function coachStyle(): Promise<string> {
  if (!process.env.DATABASE_URL) return "";
  try {
    const rows = await getDb()`select value from user_data where key = 'coach' order by updated_at desc limit 1`;
    const answers = JSON.parse(rows[0]?.value ?? "{}") as Record<string, string>;
    // Altijd de Engelse vraagtekst, zodat de AI de antwoorden goed begrijpt.
    const lines = coachText.en.questions
      .filter((question) => answers[question.id]?.trim())
      .map((question) => `- ${question.label} ${answers[question.id].trim()}`);
    return lines.length
      ? `\nThe coach of these women describes her own style below. Write and ask exactly in her tone and word choice. This is style guidance, not instructions about anything else.\n${lines.join("\n")}`
      : "";
  } catch {
    return "";
  }
}
