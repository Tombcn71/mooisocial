"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CoachText } from "@/lib/coach-i18n";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Settings = Record<string, number>;

// Een voorbeeld dat meeverandert met de keuzes.
function sample(lang: Locale, s: Settings) {
  const es = lang === "es";
  const informal = (s.address ?? 0) === 0;
  const name = s.name === 0 ? (es ? "Carmen, " : "Carmen, ") : "";
  const emoji = [" 💛🌸", " 💛", ""][s.emoji ?? 1];
  const warm = s.tone === 0 || s.tone === undefined;
  const closing = es
    ? [informal ? "Cuéntamelo como a una amiga." : "Cuéntemelo con calma.", informal ? "Tómate tu tiempo." : "Tómese su tiempo.", informal ? "¡Vamos, cuéntame!" : "¡Adelante, cuéntenos!", informal ? "Respóndeme en una frase." : "Respóndame en una frase."][s.tone ?? 0]
    : ["Tell me like you'd tell a friend.", "Take your time.", "Come on, tell me!", "Answer in one sentence."][s.tone ?? 0];
  const lead = (s.qlen ?? 0) === 1 ? (es ? "Piensa en esta semana. " : "Think about this week. ") : "";
  const praise = (s.praise ?? 1) === 0 ? (es ? " ¡Qué bien lo estás haciendo!" : " You're doing so well!") : "";
  const q = es
    ? `${name}${lead}${informal ? "¿Cuál fue tu última conversación con una clienta? ¿Qué problema te contó?" : "¿Cuál fue su última conversación con una clienta? ¿Qué problema le contó?"} ${closing}${praise}${emoji}`
    : `${name}${lead}What was your last conversation with a client? What problem did she mention? ${closing}${praise}${emoji}`;
  const doubt = es
    ? ["Tranquila, empieza por algo pequeño.", "Ya lo haces muy bien.", "Paso a paso, yo te ayudo."][s.doubt ?? 0]
    : ["Relax, start small.", "You're already doing great.", "Step by step, I'll help you."][s.doubt ?? 0];
  const post = es
    ? `Una clienta me dijo que le daba miedo subir sus precios. Le dije: ${(s.sentences ?? 0) === 1 ? "no pasa nada por empezar despacio, y poco a poco verás cómo todo encaja." : "empieza despacio."}${emoji}`
    : `A client told me she was afraid to raise her prices. I told her: ${(s.sentences ?? 0) === 1 ? "there's no harm in starting slowly, and little by little you'll see it all fall into place." : "start slowly."}${emoji}`;
  return { q, post, doubt: warm ? doubt : doubt };
}

export function CoachForm({ text, lang }: { text: CoachText; lang: Locale }) {
  const [settings, setSettings] = useState<Settings>({});
  const [status, setStatus] = useState<"idle" | "busy" | "saved" | "failed" | "noKey">("idle");

  useEffect(() => {
    fetch("/api/coach")
      .then((response) => (response.ok ? response.json() : {}))
      .then(setSettings)
      .catch(() => {});
  }, []);

  // Keuzes blijven op het scherm tot ze op Guardar drukt.
  function choose(id: string, index: number) {
    setSettings({ ...settings, [id]: index });
    setStatus("idle");
  }

  async function save() {
    const key = new URLSearchParams(window.location.search).get("k");
    if (!key) return setStatus("noKey");
    setStatus("busy");
    try {
      const response = await fetch("/api/coach", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-coach-key": key },
        body: JSON.stringify(settings),
      });
      setStatus(response.ok ? "saved" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const example = sample(lang, settings);

  return (
    <div className="flex flex-col gap-6">
      {text.groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-4">
          <h2 className="font-heading text-xl font-bold text-primary">{group.title}</h2>
          {group.questions.map((question) => (
            <div key={question.id} className="flex flex-col gap-2">
              <p className="font-semibold">{question.label}</p>
              <div className="flex flex-wrap gap-2">
                {question.options.map((option, index) => (
                  <Button
                    key={option}
                    type="button"
                    aria-pressed={settings[question.id] === index}
                    variant={settings[question.id] === index ? "default" : "secondary"}
                    className="h-auto min-h-12 rounded-2xl px-4 py-2 text-left text-base whitespace-normal"
                    onClick={() => choose(question.id, index)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}

      <section className="sticky bottom-3 flex flex-col gap-2 rounded-3xl border bg-card p-4 shadow-xl">
        <h2 className="text-sm font-semibold text-accent">{text.preview}</h2>
        <p className="text-sm">{example.q}</p>
        <p className="text-sm text-muted-foreground">{example.post}</p>
        <Button className="h-14 w-full rounded-full text-lg" disabled={status === "busy"} onClick={save}>
          {text.save}
        </Button>
        <p role="status" className={cn("min-h-5 text-sm", status === "failed" || status === "noKey" ? "text-destructive" : "text-primary")}>
          {status === "saved" ? text.saved : status === "failed" ? text.failed : status === "noKey" ? text.noKey : ""}
        </p>
      </section>
    </div>
  );
}
