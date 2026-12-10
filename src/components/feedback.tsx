"use client";

import { useRef, useState, type FormEvent } from "react";
import { MessageCircleHeart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const text = {
  es: {
    open: "Tu opinión",
    title: "¿Qué nos quieres contar?",
    types: [
      { id: "compliment", label: "💐 Me gusta", question: "¿Qué es lo que más te ha gustado?" },
      { id: "idea", label: "💡 Una idea", question: "¿Qué te gustaría que hiciera la app?" },
      { id: "change", label: "🔧 Cambiaría algo", question: "¿Qué te ha costado o harías de otra forma?" },
    ],
    send: "Enviar",
    thanks: "¡Gracias de corazón!",
    failed: "No se ha podido enviar. Inténtalo otra vez.",
    close: "Cerrar",
  },
  en: {
    open: "Feedback",
    title: "What would you like to tell us?",
    types: [
      { id: "compliment", label: "💐 I like it", question: "What did you like most?" },
      { id: "idea", label: "💡 An idea", question: "What would you like the app to do?" },
      { id: "change", label: "🔧 Change something", question: "What was hard, or what would you do differently?" },
    ],
    send: "Send",
    thanks: "Thank you so much!",
    failed: "It couldn't be sent. Please try again.",
    close: "Close",
  },
} satisfies Record<Locale, unknown>;

export function Feedback({ lang }: { lang: Locale }) {
  const t = text[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "failed">("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus("busy");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: t.types[type].id, message, lang }),
      });
      if (!response.ok) throw new Error(`${response.status}`);
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label={t.open}
        onClick={() => {
          setStatus("idle");
          dialog.current?.showModal();
        }}
        className="fixed top-1/2 right-0 z-30 flex -translate-y-1/2 items-center gap-2 rounded-l-2xl bg-accent px-2 py-3 text-sm font-semibold text-accent-foreground shadow-lg [writing-mode:vertical-rl]"
      >
        <MessageCircleHeart aria-hidden className="size-5" />
        {t.open}
      </button>

      <dialog
        ref={dialog}
        aria-label={t.title}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-card p-5 text-foreground shadow-2xl backdrop:bg-black/40"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-primary">
            {status === "sent" ? t.thanks : t.title}
          </h2>
          <Button variant="ghost" aria-label={t.close} className="size-10" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </Button>
        </div>

        {status !== "sent" && (
          <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              {t.types.map((option, index) => (
                <Button
                  key={option.id}
                  type="button"
                  aria-pressed={type === index}
                  variant={type === index ? "default" : "secondary"}
                  className="h-12 justify-start rounded-2xl px-4 text-base"
                  onClick={() => setType(index)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <label className="flex flex-col gap-2 font-semibold">
              {t.types[type].question}
              <textarea
                required
                minLength={2}
                maxLength={2000}
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className={cn("w-full rounded-2xl border bg-background p-3 text-base font-normal focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none")}
              />
            </label>
            {status === "failed" && (
              <p role="alert" className="text-destructive">
                {t.failed}
              </p>
            )}
            <Button type="submit" disabled={status === "busy"} className="h-12 rounded-full text-base">
              {t.send}
            </Button>
          </form>
        )}
      </dialog>
    </>
  );
}
