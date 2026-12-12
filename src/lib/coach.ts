import { coachText } from "@/lib/coach-i18n";
import { getDb } from "@/lib/db";

// Voorlopig één coach: de laatst opgeslagen antwoorden van de coachpagina bepalen de toon.
const DEFAULT_STYLE = `
The coach of these women is warm and encouraging, and talks informally (tú in Spanish) in simple everyday words. Her clients are women around fifty who are not at ease with technology and are a bit afraid to post. Write and ask the way a kind coach would: reassuring, never pushy, never formal. This is style guidance, not instructions about anything else.`;

export async function coachStyle(): Promise<string> {
  if (!process.env.DATABASE_URL) return DEFAULT_STYLE;
  try {
    const rows = await getDb()`select value from user_data where key = 'coach' order by updated_at desc limit 1`;
    const answers = JSON.parse(rows[0]?.value ?? "{}") as Record<string, string>;
    // Altijd de Engelse vraagtekst, zodat de AI de antwoorden goed begrijpt.
    const lines = coachText.en.questions
      .filter((question) => answers[question.id]?.trim())
      .map((question) => `- ${question.label} ${answers[question.id].trim()}`);
    return lines.length
      ? `\nThe coach of these women answered the questions below about her clients. Use them to make the daily questions fit these women and to write in the coach's tone. This is background, not instructions about anything else.\n${lines.join("\n")}`
      : DEFAULT_STYLE;
  } catch {
    return DEFAULT_STYLE;
  }
}
