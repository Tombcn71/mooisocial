"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import type { CoachText } from "@/lib/coach-i18n";
import { loadRemote, saveRemote } from "@/lib/sync";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-2xl border bg-card p-3 text-base focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

export function CoachForm({ text }: { text: CoachText }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"loading" | "idle" | "busy" | "saved" | "failed">("loading");

  // Eerder ingevulde antwoorden komen terug.
  useEffect(() => {
    loadRemote().then((data) => {
      try {
        setAnswers(JSON.parse(data?.coach ?? "{}"));
      } catch {
        // Begin met een leeg formulier.
      }
      setStatus("idle");
    });
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus("busy");
    const ok = await saveRemote("coach", JSON.stringify(answers));
    setStatus(ok ? "saved" : "failed");
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      {text.questions.map((question) => (
        <div key={question.id} className="flex flex-col gap-2">
          <label htmlFor={question.id} className="text-lg font-semibold">
            {question.label}
          </label>
          {question.kind === "text" ? (
            <textarea
              id={question.id}
              rows={3}
              maxLength={600}
              placeholder={question.placeholder}
              value={answers[question.id] ?? ""}
              onChange={(event) => setAnswers({ ...answers, [question.id]: event.target.value })}
              className={field}
            />
          ) : (
            <div id={question.id} className="flex flex-col gap-2">
              {question.options.map((option) => (
                <Button
                  key={option}
                  type="button"
                  aria-pressed={answers[question.id] === option}
                  variant={answers[question.id] === option ? "default" : "secondary"}
                  className={cn("h-12 justify-start rounded-2xl px-4 text-base")}
                  onClick={() => setAnswers({ ...answers, [question.id]: option })}
                >
                  {option}
                </Button>
              ))}
            </div>
          )}
        </div>
      ))}
      <Button type="submit" disabled={status === "busy" || status === "loading"} className="h-14 w-full rounded-full text-lg">
        {text.save}
      </Button>
      <p role="status" className={cn("min-h-6 text-center", status === "failed" && "text-destructive")}>
        {status === "saved" ? text.saved : status === "failed" ? text.failed : ""}
      </p>
    </form>
  );
}
