"use client";

import { useEffect, useState } from "react";
import { Mic, Sparkles } from "lucide-react";
import { channelNames, channels } from "@/lib/channels";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Een nagespeelde telefoon: dezelfde stappen als in de echte app.
const POST = 3;

export function DemoChat({ text }: { text: Dictionary["demo"] }) {
  const answer = `${text.a1} ${text.a2}`;
  // stage: 0 vraag, 1 praten, 2 magie, 3 t/m 5 de drie kanalen
  const [{ stage, typed }, setState] = useState({ stage: 0, typed: 0 });

  useEffect(() => {
    const typing = stage === 1 && typed < answer.length;
    const delay = typing ? 35 : [2500, 900, 2200, 3500, 3500, 5000][stage];

    const timer = setTimeout(() => {
      if (!typing) return setState({ stage: (stage + 1) % 6, typed: 0 });
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setState({ stage, typed: still ? answer.length : typed + 1 });
    }, delay);

    return () => clearTimeout(timer);
  }, [stage, typed, answer.length]);

  const talking = stage === 1;
  const channel = channels[stage - POST];
  // In het voorbeeld laten we elk kanaal in een eigen frisse kleur zien.
  const fresh = {
    linkedin: "from-[#ee8071] to-[#f1dde5]",
    instagram: "from-[#dbf466] to-[#f6f3eb]",
    facebook: "from-[#f1dde5] to-[#ffd84a]",
  };
  const image = channel && (
    <div className={cn("flex min-h-0 flex-1 items-center bg-linear-to-br p-4", fresh[channel])}>
      <p className="font-heading text-lg leading-tight font-black text-[#202020]">{text.quote}</p>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-xs rounded-[2.5rem] border-8 border-foreground bg-background shadow-2xl">
      <div className="flex h-[32rem] flex-col gap-3 overflow-hidden rounded-[2rem] p-3">
        <p className="text-center font-heading text-lg font-black text-foreground">mooi.social</p>

        {stage < 2 && (
          <>
            <p className="rounded-2xl border bg-card p-3 font-heading text-base leading-snug font-semibold">
              {text.q1}
            </p>
            <button
              type="button"
              aria-label={text.replay}
              onClick={() => setState({ stage: 1, typed: 0 })}
              className="relative mx-auto my-2 flex size-24 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground ring-8 ring-accent/25"
            >
              {talking && (
                <span aria-hidden className="absolute inset-0 rounded-full bg-accent opacity-40 motion-safe:animate-ping" />
              )}
              <Mic aria-hidden className="relative size-10" />
            </button>
            <p className="h-6 text-center font-semibold">{talking && text.listening}</p>
            {talking && (
              <p className="rounded-2xl border bg-card p-3 text-sm leading-relaxed">
                {answer.slice(0, typed)}
              </p>
            )}
          </>
        )}

        {stage === 2 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 rounded-3xl bg-white p-4 text-foreground">
            <div className="relative flex size-28 items-center justify-center" aria-hidden>
              <span className="absolute inset-0 rounded-full border-4 border-secondary border-t-accent motion-safe:animate-spin" />
              <Sparkles className="size-12 motion-safe:animate-pulse" />
            </div>
            <p className="text-center font-heading text-lg font-semibold">{text.writing}</p>
          </div>
        )}

        {channel && (
          <>
            <div className="grid grid-cols-3 rounded-full bg-secondary p-1 text-center text-xs font-semibold">
              {channels.map((c) => (
                <span key={c} className={cn("rounded-full py-2", c === channel && "bg-primary text-primary-foreground")}>
                  {channelNames[c]}
                </span>
              ))}
            </div>
            <article
              key={channel}
              className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-white text-neutral-900 motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:slide-in-from-bottom-4"
            >
              <p className="p-3 pb-2 text-sm font-semibold">{text.author}</p>
              {channel === "instagram" && image}
              <p className={cn("px-3 py-2 text-xs leading-relaxed whitespace-pre-line", channel === "instagram" && "line-clamp-3 shrink-0")}>
                {text.post}
              </p>
              {channel !== "instagram" && image}
            </article>
          </>
        )}
      </div>
    </div>
  );
}
