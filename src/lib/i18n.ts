export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

const en = {
  "meta": {
    "title": "mooisocial — from client conversation to social media",
    "description": "Answer one question a day in your own words and AI turns it into a beautiful social media post."
  },
  "login": "Log in",
  "hero": {
    "badge": "Powered by AI, in your own words",
    "before": "You've already ",
    "highlight": "said your best posts",
    "text": "One question a day. You talk, AI writes your post.",
    "cta": "Get started"
  },
  "demo": {
    "label": "Example conversation",
    "you": "You",
    "listening": "You talk…",
    "thinking": "mooisocial is thinking…",
    "done": "Your post is ready",
    "replay": "Play again",
    "pause": "Pause",
    "resume": "Continue",
    "q1": "Today's question: which client conversation stayed with you?",
    "a1": "A client didn't dare raise her prices. She was afraid everyone would leave.",
    "q2": "That sounds familiar. What did you tell her?",
    "a2": "That a low price says something too. Together we worked out what she really needs.",
    "writing": "Writing your post…",
    "author": "Carmen Ruiz",
    "role": "Business coach for women founders",
    "actions": ["Like", "Comment", "Share"],
    "time": "Now",
    "example": "Example post",
    "quote": "“If I raise my prices, everyone will leave.”",
    "thanks": "Thank you! I'm going to turn this into a beautiful post for you. ✨",
    "post": "“Everyone will leave,” a client told me this week. I understand that fear so well.\n\nBut a low price says something too: how you see your own work.\n\nSo we worked out what she really needs. What does your price say about you? 👇",
    "tags": "#entrepreneurship #pricing #womeninbusiness"
  },
  "how": {
    "title": "How it works",
    "steps": [["1. Question", "One a day, about your work."], ["2. Talk", "Say it your way."], ["3. Post", "Ready to share."]]
  },
  "closing": {
    "title": "No tech skills needed.",
    "text": "Nothing is posted without your approval.",
    "cta": "Start a conversation"
  },
  "footer": "mooisocial — for women in business",
  "authMissing": "Login isn't connected yet. Add the Clerk keys to .env.local.",
  "language": "Language"
};

export type Dictionary = typeof en;

const es: Dictionary = {
  "meta": {
    "title": "mooisocial — de la conversación con clientes a las redes sociales",
    "description": "Responde una pregunta al día con tus propias palabras y la IA la convierte en una publicación bonita."
  },
  "login": "Iniciar sesión",
  "hero": {
    "badge": "Con IA, con tus propias palabras",
    "before": "Tus mejores publicaciones ya las has ",
    "highlight": "contado",
    "text": "Una pregunta al día. Tú hablas, la IA escribe tu publicación.",
    "cta": "Empieza ahora"
  },
  "demo": {
    "label": "Conversación de ejemplo",
    "you": "Tú",
    "listening": "Tú hablas…",
    "thinking": "mooisocial está pensando…",
    "done": "Tu publicación está lista",
    "replay": "Ver otra vez",
    "pause": "Pausar",
    "resume": "Continuar",
    "q1": "La pregunta de hoy: ¿qué conversación con un cliente se te ha quedado grabada?",
    "a1": "Una clienta no se atrevía a subir sus precios. Tenía miedo de que todos se fueran.",
    "q2": "Me suena. ¿Qué le dijiste?",
    "a2": "Que un precio bajo también dice algo. Calculamos juntas lo que ella necesita de verdad.",
    "writing": "Escribiendo tu publicación…",
    "author": "Carmen Ruiz",
    "role": "Coach de mujeres emprendedoras",
    "actions": ["Me gusta", "Comentar", "Compartir"],
    "time": "Ahora",
    "example": "Publicación de ejemplo",
    "quote": "«Si subo mis precios, se me van a ir todos».",
    "thanks": "¡Gracias! Voy a convertirlo en una publicación bonita para ti. ✨",
    "post": "«Se me van a ir todos», me dijo una clienta esta semana. Y entiendo muy bien ese miedo.\n\nPero un precio bajo también dice algo: cómo ves tu propio trabajo.\n\nAsí que calculamos lo que ella necesita de verdad. ¿Qué dice tu precio de ti? 👇",
    "tags": "#emprendimiento #precios #mujeresemprendedoras"
  },
  "how": {
    "title": "Cómo funciona",
    "steps": [["1. Pregunta", "Una al día, sobre tu trabajo."], ["2. Habla", "Cuéntalo a tu manera."], ["3. Publica", "Lista para compartir."]]
  },
  "closing": {
    "title": "Sin complicaciones.",
    "text": "No se publica nada sin tu aprobación.",
    "cta": "Empieza una conversación"
  },
  "footer": "mooisocial — para mujeres emprendedoras",
  "authMissing": "El inicio de sesión aún no está conectado. Añade las claves de Clerk en .env.local.",
  "language": "Idioma"
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };

// Spaans is de hoofdtaal en staat niet in het adres; Engels staat onder /en.
export function href(lang: Locale, path = "") {
  return lang === "es" ? path || "/" : `/${lang}${path}`;
}
