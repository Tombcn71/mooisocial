"use client";

import { useEffect, useState } from "react";
import { Camera, Check } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { photoText } from "@/lib/photo-text";
import { currentWeek, readWeek, saveWeek, shrink, usePhotoWeek } from "@/lib/photos";

type Props = { lang: Locale; owner: string; profession: string };

export function PhotoHomework({ lang, owner, profession }: Props) {
  const t = photoText[lang];
  const data = usePhotoWeek(owner);
  const [failed, setFailed] = useState(false);

  // Elke week drie nieuwe opdrachten.
  useEffect(() => {
    const week = currentWeek();
    if (readWeek(owner)?.week === week) return;
    let cancelled = false;

    fetch("/api/photos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang, profession }),
    })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null)
      .then((result) => {
        if (!cancelled) saveWeek(owner, { week, tasks: result?.tasks ?? t.tasks, photos: [null, null, null] });
      });

    return () => {
      cancelled = true;
    };
  }, [lang, owner, profession, t]);

  async function add(index: number, file?: File) {
    if (!file || !data) return;
    setFailed(false);
    try {
      const photo = await shrink(file);
      saveWeek(owner, { ...data, photos: data.photos.map((p, i) => (i === index ? photo : p)) });
    } catch {
      setFailed(true);
    }
  }

  if (!data) return null;

  return (
    <section id="fotos" className="flex scroll-mt-4 flex-col gap-3 border-t pt-5">
      <h2 className="font-heading text-xl font-black text-foreground">{t.title}</h2>
      <p className="text-muted-foreground">{t.tip}</p>
      {data.tasks.map((task, index) => {
        const photo = data.photos[index];
        return (
          <label key={task} className="flex cursor-pointer items-center gap-3 rounded-2xl border bg-card p-3 focus-within:ring-3 focus-within:ring-ring/50">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
            ) : (
              <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <Camera aria-hidden className="size-7 text-accent" />
              </span>
            )}
            <span className="flex-1">
              <span className="block text-lg">{task}</span>
              <span className="block text-sm font-semibold text-foreground">{photo ? t.redo : t.take}</span>
            </span>
            {photo && <Check aria-hidden className="size-6 text-foreground" />}
            <input type="file" accept="image/*" capture={/selfi/i.test(task) ? "user" : "environment"} className="sr-only" onChange={(event) => add(index, event.target.files?.[0])} />
          </label>
        );
      })}
      {failed && (
        <p role="alert" className="text-destructive">
          {t.full}
        </p>
      )}
    </section>
  );
}
