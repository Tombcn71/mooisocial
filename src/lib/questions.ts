import type { Locale } from "@/lib/i18n";

// Reserve als de AI niet is aangesloten of even niet antwoordt.
export function templateQuestions(lang: Locale, profession: string, audience: string) {
  if (lang === "es") {
    const who = audience || "tus clientes";
    return [
      `¿Qué te preguntaron ${who} esta semana?`,
      `Como ${profession}, ¿qué problema ayudaste a resolver hace poco?`,
      `¿Qué consejo repites una y otra vez a ${who}?`,
      `¿Qué cree la gente de tu trabajo como ${profession} que no es verdad?`,
      `¿De qué momento de tu trabajo con ${who} sientes orgullo?`,
    ];
  }
  const who = audience || "your clients";
  return [
    `What did ${who} ask you this week?`,
    `As a ${profession}, which problem did you recently help solve?`,
    `What advice do you keep repeating to ${who}?`,
    `What do people get wrong about your work as a ${profession}?`,
    `Which moment with ${who} made you proud?`,
  ];
}
