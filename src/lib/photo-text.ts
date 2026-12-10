import type { Locale } from "@/lib/i18n";

export const photoText = {
  es: {
    title: "Tus fotos de la semana 📸",
    meaning: "Mira tu trabajo con otros ojos",
    creative: "Tres fotos a la semana, hechas con intención.",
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
    meaning: "See your work with new eyes",
    creative: "Three photos a week, taken with intention.",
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
