import type { Locale } from "@/lib/i18n";

const es = {
  step: "Paso",
  of: "de",
  next: "Siguiente",
  back: "Atrás",
  name: "¿Cómo te llamas?",
  namePlaceholder: "Tu nombre",
  profession: "¿A qué te dedicas?",
  professionPlaceholder: "Escribe tu profesión",
  pickOrType: "Elige una o escribe la tuya",
  other: "Otro…",
  suggestions: ["Coach", "Nutricionista", "Terapeuta", "Diseñadora", "Consultora"],
  audience: "¿A quién ayudas?",
  audiencePlaceholder: "Por ejemplo: mujeres que empiezan un negocio",
  optional: "Puedes dejarlo vacío.",
  finish: "Preparar mis preguntas",
  colors: "¿Cuáles son tus colores?",
  colorsHint: "Elige hasta tres.",
  ownColor: "Mi propio color",
  preparing: "Preparando tus preguntas ✨",
  error: "Algo ha salido mal. Inténtalo otra vez.",
};

export type OnboardingText = typeof es;

const en: OnboardingText = {
  step: "Step",
  of: "of",
  next: "Next",
  back: "Back",
  name: "What's your name?",
  namePlaceholder: "Your name",
  profession: "What do you do?",
  professionPlaceholder: "Type your profession",
  pickOrType: "Pick one or type your own",
  other: "Other…",
  suggestions: ["Coach", "Nutritionist", "Therapist", "Designer", "Consultant"],
  audience: "Who do you help?",
  audiencePlaceholder: "For example: women starting a business",
  optional: "You can leave this empty.",
  finish: "Prepare my questions",
  colors: "What are your brand colors?",
  colorsHint: "Choose up to three.",
  ownColor: "My own color",
  preparing: "Preparing your questions ✨",
  error: "Something went wrong. Please try again.",
};

export const onboardingText: Record<Locale, OnboardingText> = { es, en };
