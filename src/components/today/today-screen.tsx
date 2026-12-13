"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Keyboard, Mic, RefreshCw } from "lucide-react";
import { PhotoHomework } from "@/components/today/photo-homework";
import { Results } from "@/components/today/results";
import { useDictation } from "@/components/today/use-dictation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cleanColors } from "@/lib/brand";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { parseProfile, PROFILE_KEY, type Profile } from "@/lib/profile";
import { photoText } from "@/lib/photo-text";
import { storeWeek, usePhotoWeek } from "@/lib/photos";
import { loadRemote, saveRemote } from "@/lib/sync";
import type { TodayText } from "@/lib/today-i18n";
import { cn } from "@/lib/utils";

const big = "h-14 w-full rounded-full text-lg";
const small = "h-12 rounded-full px-4 text-base";
// Gesproken afsluiters die het opnemen beëindigen.
const donePhrase = /[\s,.]*\b(he terminado|ya he terminado|ya está|i am done|i'm done|i’m done)[\s.!]*$/i;

function tidy(value: string) {
  const clean = value.replace(donePhrase, "").trim();
  if (!clean) return "";
  const start = clean.charAt(0).toUpperCase() + clean.slice(1);
  return /[.!?…]$/.test(start) ? start : `${start}.`;
}

const week = [true, true, false, false, false];

type Props = { lang: Locale; text: TodayText; post: Dictionary["demo"] };

const noSubscribe = () => () => {};
const currentDay = () => Math.floor(Date.now() / 86_400_000);

function readProfile() {
  try {
    return localStorage.getItem(PROFILE_KEY);
  } catch {
    return null;
  }
}

// Haalt haar gegevens op en vult dit toestel aan. Wat al op dit toestel staat, wordt nooit gewist:
// is de server leeg, dan sturen we juist onze eigen gegevens erheen.
async function sync() {
  const data = await loadRemote();
  if (!data) return;
  try {
    if (data.profile) localStorage.setItem(PROFILE_KEY, data.profile);
    else {
      const local = localStorage.getItem(PROFILE_KEY);
      if (local) void saveRemote("profile", local);
    }
  } catch {
    return;
  }
  const name = parseProfile(localStorage.getItem(PROFILE_KEY))?.name ?? "demo";
  if (data.photos) storeWeek(name, data.photos);
}

export function TodayScreen(props: Props) {
  // Eerst ophalen: anders zouden nieuwe foto-opdrachten de bewaarde overschrijven.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    sync().finally(() => setLoaded(true));
  }, []);

  const stored = useSyncExternalStore(noSubscribe, readProfile, () => null);
  if (!loaded) return <p className="py-16 text-center text-2xl motion-safe:animate-pulse">✨</p>;
  return <Today key={stored ?? "demo"} {...props} profile={parseProfile(stored)} />;
}

function Today({ lang, text, post, profile }: Props & { profile: Profile | null }) {
  const questions = profile?.questions ?? text.questions;
  // Zonder profiel tonen we geen verzonnen naam, maar vragen we er een.
  const greeting = profile ? text.greeting.replace("Carmen", () => profile.name) : text.greetingNoName;
  const author = profile
    ? { ...post, author: profile.name, role: profile.profession }
    : { ...post, author: text.yourName, role: "" };
  // Elke dag begint bij de volgende vraag.
  const today = useSyncExternalStore(noSubscribe, currentDay, () => 0);
  const [skipped, setSkipped] = useState(0);
  const [typing, setTyping] = useState(false);
  const [answer, setAnswer] = useState("");
  const [story, setStory] = useState("");
  const [silent, setSilent] = useState(false);
  const [phase, setPhase] = useState<"answer" | "result">("answer");
  const owner = profile?.name ?? "demo";
  const profession = profile?.profession ?? post.role;
  const photoWeek = usePhotoWeek(owner);
  const pending = photoWeek?.photos.filter((photo) => !photo).length ?? 0;
  const dictation = useDictation(lang === "es" ? "es-ES" : "en-US");
  const recording = dictation.listening;
  const question = questions[(today + skipped) % questions.length];

  function create(value: string) {
    const result = tidy(value);
    setSilent(!result);
    if (!result) return;
    setStory(result);
    setPhase("result");
    window.scrollTo({ top: 0 });
  }

  const finish = () => create(dictation.stop());
  const saidDone = recording && donePhrase.test(dictation.transcript);

  // Even wachten, zodat het laatste woord zichtbaar is.
  useEffect(() => {
    if (!saidDone) return;
    const timer = setTimeout(finish, 800);
    return () => clearTimeout(timer);
  });

  if (phase === "result") {
    return (
      <Results
        lang={lang}
        text={text}
        author={author}
        story={story}
        question={question}
        profession={profession}
        photos={photoWeek?.photos.filter((photo): photo is string => Boolean(photo)) ?? []}
        colors={cleanColors(profile?.colors)}
        onRestart={() => {
          setAnswer("");
          setPhase("answer");
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {!recording && (
        <>
          <h1 className="font-heading text-3xl font-black text-foreground">{greeting}</h1>
          {!profile && (
            <Link href={href(lang, "/empezar")} className="-mt-3 text-lg font-semibold text-foreground underline">
              {text.startHere}
            </Link>
          )}
        </>
      )}

      {!recording && pending > 0 && (
        <a href="#fotos" className="rounded-2xl bg-secondary p-4 text-lg font-semibold">
          {photoText[lang].pending} {pending}
        </a>
      )}

      <Card>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-foreground">{text.label}</p>
          <p className="font-heading text-2xl leading-snug font-semibold">
            {question}
          </p>
          <div className={cn("flex flex-wrap gap-2", recording && "hidden")}>
            <Button
              variant="ghost"
              className={small}
              disabled={recording}
              onClick={() => setSkipped(skipped + 1)}
            >
              <RefreshCw aria-hidden />
              {text.another}
            </Button>
          </div>
        </CardContent>
      </Card>

      {typing ? (
        <div className="flex flex-col gap-3">
          <textarea
            aria-label={text.placeholder}
            placeholder={text.placeholder}
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            rows={5}
            className="w-full rounded-2xl border bg-card p-4 text-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          />
          <Button className={big} disabled={!answer.trim()} onClick={() => create(answer)}>
            {text.create}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute inset-0 rounded-full bg-accent opacity-30",
                recording && "motion-safe:animate-ping",
              )}
            />
            <Button
              aria-label={recording ? text.done : text.tap}
              onClick={() => {
                if (recording) return finish();
                setSilent(false);
                dictation.start();
              }}
              className={cn(
                "relative rounded-full bg-accent text-accent-foreground ring-8 ring-accent/25 hover:bg-accent",
                recording ? "size-24" : "size-40",
              )}
            >
              <Mic className="size-14" />
            </Button>
          </div>
          <p className="text-center font-heading text-xl font-semibold" aria-live="polite">
            {recording ? text.recording : text.tap}
          </p>

          {recording && (
            <>
              <p className="min-h-28 w-full rounded-2xl border bg-card p-4 text-xl leading-relaxed">
                {dictation.transcript}
                <span aria-hidden className="ml-1 inline-block h-5 w-0.5 bg-accent motion-safe:animate-pulse" />
              </p>
              <Button className={big} onClick={finish}>
                <Check aria-hidden className="size-5" />
                {text.done}
              </Button>
              <p className="text-center text-sm text-muted-foreground">{text.hint}</p>
            </>
          )}

          {(dictation.error || silent) && (
            <p role="alert" className="text-center text-destructive">
              {dictation.error === "unsupported" ? text.unsupported : dictation.error ? text.noMic : text.empty}
            </p>
          )}
          {!recording && <p className="text-center text-sm text-muted-foreground">{text.privacy}</p>}
        </div>
      )}

      {!recording && (
        <Button variant="ghost" className={cn(small, "self-center")} onClick={() => setTyping(!typing)}>
          {typing ? <Mic aria-hidden /> : <Keyboard aria-hidden />}
          {typing ? text.speak : text.write}
        </Button>
      )}

      {!recording && <PhotoHomework lang={lang} owner={owner} profession={profession} />}

      <section className="flex flex-col items-center gap-3 border-t pt-5">
        <h2 className="font-semibold">{text.week}</h2>
        <div className="flex gap-3" aria-hidden>
          {week.map((ready, index) => (
            <span key={index} className={cn("size-4 rounded-full", ready ? "bg-accent" : "bg-border")} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{text.weekCount}</p>
      </section>
    </div>
  );
}
