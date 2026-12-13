import type { Locale } from "@/lib/i18n";

const text = {
  es: {
    title: "Preguntas frecuentes",
    items: [
      ["No se me da bien la tecnología. ¿Podré usarlo?", "Sí. Tocas un botón y hablas. Nada más."],
      ["¿Publicáis en mi nombre?", "No. Tú copias el texto y lo publicas cuando quieras."],
      ["¿Sonará como yo?", "La IA parte de tus palabras. Léelo siempre antes y cambia lo que no suene a ti."],
      ["¿Qué pasa con lo que digo?", "Tu navegador convierte tu voz en texto y la IA lo usa para escribir. Nosotros no lo guardamos."],
      ["¿Puedo hablar de mis clientes?", "Sí, pero sin nombres ni datos que permitan reconocerlos."],
    ],
  },
  en: {
    title: "Frequently asked questions",
    items: [
      ["I'm not good with technology. Can I use it?", "Yes. You tap a button and talk. That's it."],
      ["Do you post for me?", "No. You copy the text and post it whenever you like."],
      ["Will it sound like me?", "The AI starts from your words. Always read it first and change what doesn't sound like you."],
      ["What happens to what I say?", "Your browser turns your voice into text and the AI uses it to write. We don't store it."],
      ["Can I talk about my clients?", "Yes, but without names or details that identify them."],
    ],
  },
} satisfies Record<Locale, unknown>;

export function Faq({ lang }: { lang: Locale }) {
  const t = text[lang];

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <h2 className="font-heading text-2xl sm:text-4xl font-black text-foreground">{t.title}</h2>
      {t.items.map(([question, answer]) => (
        <details key={question} className="rounded-2xl border bg-card">
          <summary className="cursor-pointer p-4 text-base sm:p-5 sm:text-xl font-semibold">{question}</summary>
          <p className="px-4 pb-4 text-base sm:px-5 sm:pb-5 sm:text-lg text-muted-foreground">{answer}</p>
        </details>
      ))}
    </section>
  );
}
