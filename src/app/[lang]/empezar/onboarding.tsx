"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ColorPicker } from "@/components/color-picker";
import { Magic } from "@/components/today/magic";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/lib/i18n";
import type { OnboardingText } from "@/lib/onboarding-i18n";
import { PROFILE_KEY } from "@/lib/profile";
import { loadRemote, saveRemote } from "@/lib/sync";
import { cn } from "@/lib/utils";

const fields = ["name", "profession", "audience", "colors"] as const;

export function Onboarding({ lang, text }: { lang: Locale; text: OnboardingText }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", profession: "", audience: "" });
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const [colors, setColors] = useState<string[]>([]);

  // Wie al is ingelogd en haar gegevens heeft, gaat direct naar de dagelijkse vraag.
  useEffect(() => {
    loadRemote().then((data) => {
      if (!data?.profile) return;
      try {
        localStorage.setItem(PROFILE_KEY, data.profile);
      } catch {
        // Opslag geblokkeerd: de server heeft het profiel toch.
      }
      router.replace(href(lang, "/hoy"));
    });
  }, [lang, router]);

  const field = fields[step];
  const value = field === "colors" ? "" : values[field];
  const last = step === fields.length - 1;
  const ready = field === "audience" || field === "colors" || value.trim().length >= 2;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!ready || busy) return;
    if (!last) return setStep(step + 1);

    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, profession: values.profession, audience: values.audience }),
      });
      if (!response.ok) throw new Error(`${response.status}`);
      const { questions } = await response.json();
      const profile = JSON.stringify({ ...values, name: values.name.trim(), questions, colors });
      localStorage.setItem(PROFILE_KEY, profile);
      await saveRemote("profile", profile);
      // Na de onboarding vragen we pas om Google, zodat haar gegevens bewaard blijven.
      router.push(`${href(lang, "/aanmelden")}?save=1&redirect_url=${encodeURIComponent(href(lang, "/hoy"))}`);
      // Next.js bewaart dit scherm: maak het leeg voor een volgende persoon.
      setStep(0);
      setValues({ name: "", profession: "", audience: "" });
      setBusy(false);
      setColors([]);
    } catch {
      setBusy(false);
      setFailed(true);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col gap-6">
      {busy && <Magic label={text.preparing} />}

      <div className="flex gap-2" aria-hidden>
        {fields.map((name, index) => (
          <span key={name} className={cn("h-2 flex-1 rounded-full", index <= step ? "bg-accent" : "bg-border")} />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {text.step} {step + 1} {text.of} {fields.length}
      </p>

      <label htmlFor="answer" className="font-heading text-3xl font-black text-foreground">
        {text[field]}
      </label>
      {field !== "colors" && (
      <input
        key={field}
        id="answer"
        autoFocus
        autoComplete={field === "name" ? "given-name" : "off"}
        maxLength={field === "audience" ? 120 : 80}
        placeholder={text[`${field}Placeholder`]}
        value={value}
        onChange={(event) => setValues({ ...values, [field]: event.target.value })}
        className="h-16 w-full rounded-2xl border bg-card px-5 text-xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      />
      )}

      {field === "colors" && (
        <>
          <p className="text-muted-foreground">{text.colorsHint}</p>
          <ColorPicker value={colors} onChange={setColors} ownLabel={text.ownColor} />
        </>
      )}

      {field === "profession" && <p className="-mt-3 text-muted-foreground">{text.pickOrType}</p>}

      {field === "profession" && (
        <div className="flex flex-wrap gap-2">
          {text.suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant={value === suggestion ? "default" : "secondary"}
              className="h-12 rounded-full px-5 text-base"
              onClick={() => setValues({ ...values, profession: suggestion })}
            >
              {suggestion}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            className="h-12 rounded-full border-dashed px-5 text-base"
            onClick={() => {
              if (text.suggestions.includes(value)) setValues({ ...values, profession: "" });
              document.getElementById("answer")?.focus();
            }}
          >
            {text.other}
          </Button>
        </div>
      )}
      {field === "audience" && <p className="text-muted-foreground">{text.optional}</p>}
      {failed && (
        <p role="alert" className="text-destructive">
          {text.error}
        </p>
      )}

      <Button type="submit" disabled={!ready || busy} className="h-14 w-full rounded-full text-lg">
        {last ? text.finish : text.next}
      </Button>
      {step > 0 && (
        <Button type="button" variant="ghost" className="h-12 self-center px-4 text-base" onClick={() => setStep(step - 1)}>
          <ArrowLeft aria-hidden />
          {text.back}
        </Button>
      )}
    </form>
  );
}
