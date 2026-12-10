import type { Locale } from "@/lib/i18n";

export const channels = ["linkedin", "instagram", "facebook"] as const;
export type Channel = (typeof channels)[number];
export type Format = Channel | "article";

export const channelNames: Record<Channel, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
};

export const channelUrls: Record<Channel, string> = {
  linkedin: "https://www.linkedin.com/feed/",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
};

const es = {
  share: "Compartir en",
  copied: "Texto copiado. Ahora solo pégalo en tu publicación.",
  copyFailed: "No he podido copiar. Mantén pulsado el texto para copiarlo.",
  edit: "Cambiar el texto",
  save: "Listo",
  article: "Convertirlo en un artículo",
  followTitle: "Dos preguntas más y escribo tu artículo",
  follow: ["¿Qué hiciste exactamente para ayudar?", "¿Qué quieres que aprenda quien lo lea?"],
  writeArticle: "Escribir mi artículo",
  back: "Volver",
  failed: "La IA no está disponible ahora. Inténtalo otra vez.",
  retry: "Intentar otra vez",
  newAnswer: "Contar otra cosa",
};

export type ChannelText = typeof es;

const en: ChannelText = {
  share: "Share to",
  copied: "Text copied. Now just paste it into your post.",
  copyFailed: "I couldn't copy. Press and hold the text to copy it.",
  edit: "Change the text",
  save: "Done",
  article: "Turn it into an article",
  followTitle: "Two more questions and I'll write your article",
  follow: ["What exactly did you do to help?", "What do you want readers to learn?"],
  writeArticle: "Write my article",
  back: "Back",
  failed: "The AI isn't available right now. Please try again.",
  retry: "Try again",
  newAnswer: "Tell something else",
};

export const channelText: Record<Locale, ChannelText> = { es, en };
