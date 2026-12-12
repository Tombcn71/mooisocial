import type { Locale } from "@/lib/i18n";

type Question =
  | { id: string; label: string; kind: "text"; placeholder?: string }
  | { id: string; label: string; kind: "choice"; options: string[] };

const es = {
  title: "Ayúdanos a hacer las preguntas de tus clientas",
  intro: "Con tus respuestas, mooisocial preparará cada día la pregunta adecuada para cada una.",
  save: "Guardar",
  saved: "¡Guardado! Gracias, Martina.",
  failed: "No se ha podido guardar. Inténtalo otra vez.",
  questions: [
    { id: "who", kind: "text", label: "¿A qué se dedican tus clientas?", placeholder: "Por ejemplo: peluquería, nutrición, tienda online" },
    { id: "goal", kind: "text", label: "¿Qué quieren conseguir cuando publican?", placeholder: "Más clientes, que las conozcan, ganar confianza…" },
    { id: "ask", kind: "text", label: "¿Qué preguntas les haces tú para que se abran?", placeholder: "Tal como se las harías" },
    { id: "topics", kind: "text", label: "¿De qué cosas quieres que hablen en sus publicaciones?" },
    { id: "hard", kind: "text", label: "¿Qué les da más miedo o vergüenza contar?" },
    { id: "nothing", kind: "text", label: "¿Qué les dices cuando piensan: «no tengo nada que contar»?" },
    { id: "avoid", kind: "text", label: "¿Qué preguntas no deberíamos hacerles nunca?" },
    { id: "stories", kind: "choice", label: "¿Qué historias funcionan mejor?", options: ["Casos de clientes", "Lo que he aprendido", "Mi día a día", "De todo un poco"] },
    { id: "register", kind: "choice", label: "¿Cómo deben sonar las preguntas?", options: ["Cercanas, de tú", "Profesionales, de tú", "De usted"] },
  ] satisfies Question[],
};

export type CoachText = typeof es;

const en: CoachText = {
  title: "Help us make the questions for your clients",
  intro: "With your answers, mooisocial will prepare the right daily question for each of them.",
  save: "Save",
  saved: "Saved! Thank you, Martina.",
  failed: "It couldn't be saved. Please try again.",
  questions: [
    { id: "who", kind: "text", label: "What do your clients do for a living?", placeholder: "For example: hairdresser, nutritionist, online shop" },
    { id: "goal", kind: "text", label: "What do they want to achieve by posting?", placeholder: "More clients, being known, building trust…" },
    { id: "ask", kind: "text", label: "What questions do you ask them to make them open up?", placeholder: "Just as you would ask them" },
    { id: "topics", kind: "text", label: "What do you want them to talk about in their posts?" },
    { id: "hard", kind: "text", label: "What are they most afraid or embarrassed to share?" },
    { id: "nothing", kind: "text", label: "What do you tell them when they think: \"I have nothing to say\"?" },
    { id: "avoid", kind: "text", label: "What questions should we never ask them?" },
    { id: "stories", kind: "choice", label: "Which stories work best?", options: ["Client cases", "What I have learned", "My daily life", "A bit of everything"] },
    { id: "register", kind: "choice", label: "How should the questions sound?", options: ["Friendly and informal", "Professional and informal", "Formal"] },
  ],
};

export const coachText: Record<Locale, CoachText> = { es, en };
