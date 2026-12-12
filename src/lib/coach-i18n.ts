import type { Locale } from "@/lib/i18n";

export type Group = { title: string; questions: { id: string; label: string; options: string[] }[] };

const es = {
  title: "Ajustes de la IA",
  intro: "Elige cómo habla tu asistente de IA con tus clientas.",
  back: "Atrás",
  save: "Guardar",
  overview: "Tus respuestas",
  again: "Empezar de nuevo",
  saved: "¡Listo! Guardado.",
  failed: "No se ha podido guardar.",
  noKey: "Abre el enlace que te hemos enviado para poder guardar.",
  preview: "Así sonará",
  previewQuestion: "La pregunta del día",
  previewPost: "Una publicación",
  groups: [
    { title: "¿Cómo las trata?", questions: [
      { id: "address", label: "¿De tú o de usted?", options: ["De tú", "De usted"] },
    ] },
    { title: "¿Cómo suena?", questions: [
      { id: "tone", label: "Tono", options: ["Cálida, como una amiga", "Tranquila y cuidadosa", "Enérgica y motivadora", "Directa y clara"] },
      { id: "feminine", label: "¿Cuánto debe notarse que es para mujeres?", options: ["Mucho, muy suave y femenino", "Un poco", "Neutro"] },
      { id: "humor", label: "Humor", options: ["Mucho", "Un poco", "Nada"] },
      { id: "emoji", label: "Emojis", options: ["Muchos", "Algunos", "Ninguno"] },
      { id: "sentences", label: "Frases", options: ["Cortas", "Más largas"] },
    ] },
    { title: "¿Cómo pregunta?", questions: [
      { id: "doubt", label: "Si dudan, dice", options: ["«Tranquila, empieza por algo pequeño.»", "«Ya lo haces muy bien.»", "«Paso a paso, yo te ayudo.»"] },
    ] },
  ] satisfies Group[],
};

export type CoachText = typeof es;

const en: CoachText = {
  title: "AI settings",
  intro: "Choose how your AI assistant talks to your clients.",
  back: "Back",
  save: "Save",
  overview: "Your answers",
  again: "Start again",
  saved: "Done! Saved.",
  failed: "It couldn't be saved.",
  noKey: "Open the link we sent you so you can save.",
  preview: "This is how it will sound",
  previewQuestion: "The question of the day",
  previewPost: "A post",
  groups: [
    { title: "How does it address them?", questions: [
      { id: "address", label: "Informal or formal?", options: ["Informal", "Formal"] },
    ] },
    { title: "How does it sound?", questions: [
      { id: "tone", label: "Tone", options: ["Warm, like a friend", "Calm and caring", "Energetic and motivating", "Direct and clear"] },
      { id: "feminine", label: "How feminine should it feel?", options: ["Very soft and feminine", "A little", "Neutral"] },
      { id: "humor", label: "Humour", options: ["A lot", "A little", "None"] },
      { id: "emoji", label: "Emojis", options: ["Lots", "A few", "None"] },
      { id: "sentences", label: "Sentences", options: ["Short", "Longer"] },
    ] },
    { title: "How does it ask?", questions: [
      { id: "doubt", label: "When they doubt, it says", options: ["\"Relax, start small.\"", "\"You're already doing great.\"", "\"Step by step, I'll help you.\""] },
    ] },
  ],
};

export const coachText: Record<Locale, CoachText> = { es, en };
