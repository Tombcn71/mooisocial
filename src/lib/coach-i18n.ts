import type { Locale } from "@/lib/i18n";

type Question =
  | { id: string; label: string; kind: "text"; placeholder?: string }
  | { id: string; label: string; kind: "choice"; options: string[] };

const es = {
  title: "¿Cómo eres como coach?",
  intro: "Toca la opción que más se parezca a ti. Sin escribir nada.",
  save: "Guardar",
  saved: "¡Guardado! Gracias, Martina.",
  failed: "No se ha podido guardar. Inténtalo otra vez.",
  questions: [
    { id: "voice", kind: "choice", label: "¿Cómo suenas con tus clientas?", options: ["Cercana y divertida", "Tranquila y cuidadosa", "Directa y clara", "Enérgica y motivadora"] },
    { id: "humor", kind: "choice", label: "¿Y el humor?", options: ["Mucho", "Un poco", "Casi nada"] },
    { id: "register", kind: "choice", label: "¿Les hablas de tú o de usted?", options: ["De tú", "De usted"] },
    { id: "emoji", kind: "choice", label: "¿Usas emojis?", options: ["Muchos", "Alguno", "Casi nunca"] },
    { id: "length", kind: "choice", label: "¿Cómo son tus frases?", options: ["Cortas y directas", "Largas y detalladas"] },
    { id: "doubt", kind: "choice", label: "Si una clienta duda, ¿qué le dirías?", options: ["«Tranquila, empieza por algo pequeño.»", "«Ya lo haces genial, confía en ti.»", "«Vamos paso a paso, yo te ayudo.»"] },
    { id: "ask", kind: "choice", label: "¿Qué pregunta te gusta más?", options: ["«¿Qué te preguntó un cliente?»", "«¿Qué te hizo sonreír esta semana?»", "«¿Qué has aprendido últimamente?»"] },
  ] satisfies Question[],
};

export type CoachText = typeof es;

const en: CoachText = {
  title: "What are you like as a coach?",
  intro: "Tap the option that is most like you. No typing.",
  save: "Save",
  saved: "Saved! Thank you, Martina.",
  failed: "It couldn't be saved. Please try again.",
  questions: [
    { id: "voice", kind: "choice", label: "How do you sound with your clients?", options: ["Warm and funny", "Calm and careful", "Direct and clear", "Energetic and motivating"] },
    { id: "humor", kind: "choice", label: "And humour?", options: ["A lot", "A little", "Hardly any"] },
    { id: "register", kind: "choice", label: "Do you talk to them informally or formally?", options: ["Informally", "Formally"] },
    { id: "emoji", kind: "choice", label: "Do you use emojis?", options: ["Lots", "A few", "Hardly ever"] },
    { id: "length", kind: "choice", label: "What are your sentences like?", options: ["Short and direct", "Long and detailed"] },
    { id: "doubt", kind: "choice", label: "If a client doubts herself, what would you say?", options: ["\"Relax, start with something small.\"", "\"You're already doing great, trust yourself.\"", "\"Let's go step by step, I'll help you.\""] },
    { id: "ask", kind: "choice", label: "Which question do you like best?", options: ["\"What did a client ask you?\"", "\"What made you smile this week?\"", "\"What have you learned lately?\""] },
  ],
};

export const coachText: Record<Locale, CoachText> = { es, en };
