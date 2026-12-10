import Anthropic from "@anthropic-ai/sdk";

export const MODEL = "claude-haiku-5-5";

// Eenvoudige rem op misbruik: maximaal 300 AI-aanvragen per adres per uur (per serverinstantie).
const calls = new Map<string, number[]>();

function allowed(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "lokaal";
  const recent = (calls.get(ip) ?? []).filter((time) => Date.now() - time < 3_600_000);
  if (recent.length >= 300) return false;
  calls.set(ip, [...recent, Date.now()]);
  return true;
}

// Geeft niets terug zonder sleutel of bij te veel aanvragen.
export function aiClient(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY || !allowed(request)) return null;
  return new Anthropic({ timeout: 30_000, maxRetries: 1 });
}
