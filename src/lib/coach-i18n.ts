import type { Locale } from "@/lib/i18n";

type Question =
  | { id: string; label: string; kind: "text"; placeholder?: string }
  | { id: string; label: string; kind: "choice"; options: string[] };

const es = {
  title: "Cuéntanos cómo eres como coach",
  intro: "Con tus respuestas, mooisocial hablará con tus clientas como lo harías tú.",
  save: "Guardar",
  saved: "¡Guardado! Gracias, Martina.",
  failed: "No se ha podido guardar. Inténtalo otra vez.",
  questions: [
    { id: "style", kind: "text", label: "¿Cómo describirías tu forma de animar a tus clientas?", placeholder: "Por ejemplo: cercana, directa, con humor" },
    { id: "register", kind: "choice", label: "¿Cómo les hablas?", options: ["De tú, muy cercana", "De tú, más profesional", "De usted"] },
    { id: "encourage", kind: "text", label: "Escribe una frase con la que sueles animarlas", placeholder: "Tal como se la dirías" },
    { id: "never", kind: "text", label: "¿Qué frase o palabra nunca dirías?" },
    { id: "fears", kind: "text", label: "¿Qué miedo tienen tus clientas a la hora de publicar?" },
    { id: "questions", kind: "text", label: "¿Qué preguntas les haces normalmente para sacar ideas?" },
    { id: "emoji", kind: "choice", label: "¿Usas emojis?", options: ["Sí, muchos", "Alguno", "Casi nunca"] },
  ] satisfies Question[],
};

export type CoachText = typeof es;

const en: CoachText = {
  title: "Tell us what you are like as a coach",
  intro: "With your answers, mooisocial will talk to your clients the way you would.",
  save: "Save",
  saved: "Saved! Thank you, Martina.",
  failed: "It couldn't be saved. Please try again.",
  questions: [
    { id: "style", kind: "text", label: "How would you describe the way you encourage your clients?", placeholder: "For example: warm, direct, funny" },
    { id: "register", kind: "choice", label: "How do you talk to them?", options: ["Informal and close", "Informal but professional", "Formal"] },
    { id: "encourage", kind: "text", label: "Write a sentence you often use to encourage them", placeholder: "Just as you would say it" },
    { id: "never", kind: "text", label: "Which sentence or word would you never say?" },
    { id: "fears", kind: "text", label: "What are your clients afraid of when it comes to posting?" },
    { id: "questions", kind: "text", label: "What questions do you usually ask them to find ideas?" },
    { id: "emoji", kind: "choice", label: "Do you use emojis?", options: ["Yes, a lot", "A few", "Hardly ever"] },
  ],
};

export const coachText: Record<Locale, CoachText> = { es, en };
