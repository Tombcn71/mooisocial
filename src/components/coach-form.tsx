"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CoachText } from "@/lib/coach-i18n";
import { cn } from "@/lib/utils";

type Settings = Record<string, number>;

// Een vraag per scherm; na de laatste wordt alles één keer opgeslagen.
export function CoachForm({ text }: { text: CoachText }) {
  const questions = text.groups.flatMap((group) => group.questions);
  const [settings, setSettings] = useState<Settings>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"asking" | "saving" | "saved" | "failed" | "noKey">("asking");

  // Eerdere antwoorden blijven staan.
  useEffect(() => {
    fetch("/api/coach")
      .then((response) => (response.ok ? response.json() : {}))
      .then(setSettings)
      .catch(() => {});
  }, []);

  async function save(final: Settings) {
    const key = new URLSearchParams(window.location.search).get("k");
    if (!key) return setStatus("noKey");
    setStatus("saving");
    try {
      const response = await fetch("/api/coach", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-coach-key": key },
        body: JSON.stringify(final),
      });
      setStatus(response.ok ? "saved" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  function choose(id: string, index: number) {
    const next = { ...settings, [id]: index };
    setSettings(next);
    if (step < questions.length - 1) setStep(step + 1);
    else void save(next);
  }

  if (status === "saved") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Check aria-hidden className="size-14 text-accent" />
        <p className="font-heading text-2xl font-bold text-primary">{text.saved}</p>
        <Button variant="secondary" className="h-12 rounded-full px-6 text-base" onClick={() => { setStep(0); setStatus("asking"); }}>
          {text.again}
        </Button>
      </div>
    );
  }

  const question = questions[step];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-1.5" aria-hidden>
        {questions.map((item, index) => (
          <span key={item.id} className={cn("h-2 flex-1 rounded-full", index <= step ? "bg-accent" : "bg-border")} />
        ))}
      </div>
      <h2 className="font-heading text-2xl font-bold text-primary">{question.label}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option, index) => (
          <Button
            key={option}
            type="button"
            variant={settings[question.id] === index ? "default" : "secondary"}
            disabled={status === "saving"}
            className="h-auto min-h-14 rounded-2xl px-5 py-3 text-left text-lg whitespace-normal"
            onClick={() => choose(question.id, index)}
          >
            {option}
          </Button>
        ))}
      </div>
      {step > 0 && (
        <Button variant="ghost" className="h-12 self-start px-3 text-base" onClick={() => setStep(step - 1)}>
          <ArrowLeft aria-hidden />
          {text.back}
        </Button>
      )}
      <p role="alert" className="min-h-6 text-destructive">
        {status === "failed" ? text.failed : status === "noKey" ? text.noKey : ""}
      </p>
    </div>
  );
}
