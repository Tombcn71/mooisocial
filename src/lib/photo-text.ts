import type { Locale } from "@/lib/i18n";

export const photoText = {
  es: {
    title: "Tus fotos de la semana 📸",
    meaning: "Un poco de deberes, de los divertidos 📸",
    creative: "Tres fotos esta semana. Sin notas, solo aplausos.",
    pending: "📸 Te faltan fotos esta semana:",
    take: "Hacer foto",
    redo: "Cambiar foto",
    tip: "Ponte de cara a la luz.",
    choose: "Elige la imagen",
    quote: "Frase",
    full: "No queda espacio en el teléfono para esta foto.",
    tasks: ["Tu mesa de trabajo", "Tus manos mientras trabajas", "Un selfi junto a la ventana"],
  },
  en: {
    title: "Your photos this week 📸",
    meaning: "A little homework, the fun kind 📸",
    creative: "Three photos this week. No grades, just applause.",
    pending: "📸 Photos still to take this week:",
    take: "Take photo",
    redo: "Change photo",
    tip: "Face the light.",
    choose: "Choose the picture",
    quote: "Quote",
    full: "There is no space left on the phone for this photo.",
    tasks: ["Your work desk", "Your hands while you work", "A selfie by the window"],
  },
} satisfies Record<Locale, unknown>;
