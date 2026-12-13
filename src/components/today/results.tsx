"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, FileText, Pencil, Share2 } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { PostPreview } from "@/components/post-preview";
import { sharePost } from "@/components/today/download-image";
import { Magic } from "@/components/today/magic";
import { Button } from "@/components/ui/button";
import { isLight } from "@/lib/brand";
import {
  channelNames,
  channels,
  channelText,
  channelUrls,
  type Channel,
  type Format,
} from "@/lib/channels";
import type { Dictionary, Locale } from "@/lib/i18n";
import { photoText } from "@/lib/photo-text";
import type { TodayText } from "@/lib/today-i18n";
import { cn } from "@/lib/utils";

const big = "h-14 w-full rounded-full text-lg";
const field =
  "w-full rounded-2xl border bg-card p-4 text-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

type Written = { post: string; quote: string; tags: string; byAi: boolean };

type Props = {
  lang: Locale;
  text: TodayText;
  author: Dictionary["demo"];
  story: string;
  question: string;
  profession: string;
  colors: string[];
  photos: string[];
  onRestart: () => void;
};

export function Results({ lang, text, author, story, question, profession, colors, photos, onRestart }: Props) {
  const t = channelText[lang];
  const [view, setView] = useState<Format | "followUp">("linkedin");
  const [drafts, setDrafts] = useState<Partial<Record<Format, Written>>>({});
  const [followUps, setFollowUps] = useState(["", ""]);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [feedback, setFeedback] = useState("");
  // Standaard haar eerste foto; -1 is het citaatbeeld.
  const [picked, setPicked] = useState(0);
  const photo = photos[picked];

  function show(next: Format | "followUp") {
    setView(next);
    setEditing(false);
    setFeedback("");
    setFailed(false);
    window.scrollTo({ top: 0 });
  }

  async function write(format: Format): Promise<Written | undefined> {
    try {
      const response = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          format,
          story,
          question,
          profession,
          followUps: format === "article" ? followUps : [],
        }),
      });
      if (response.ok) return { ...(await response.json()), byAi: true };
    } catch {
      // De aanroeper vangt dit op.
    }
  }

  // Zonder AI tonen we een post met haar eigen woorden.
  function ownWords(): Written {
    const first = story.match(/^.*?[.!?…](\s|$)/)?.[0].trim() ?? story;
    return {
      post: `${story}\n\n${text.closing}`,
      quote: first.length > 90 ? `${first.slice(0, 87)}…` : first,
      tags: "",
      byAi: false,
    };
  }

  // Alle drie de posts worden meteen tegelijk geschreven.
  useEffect(() => {
    if (drafts.linkedin) return;
    let cancelled = false;
    const pause = new Promise((resolve) => setTimeout(resolve, 1500));
    Promise.all([Promise.all(channels.map(write)), pause]).then(([results]) => {
      if (cancelled) return;
      setDrafts(Object.fromEntries(channels.map((c, i) => [c, results[i] ?? ownWords()])));
      setBusy(false);
    });
    return () => {
      cancelled = true;
    };
    // Alleen bij het openen: het verhaal verandert hierna niet meer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function retry(format: Channel) {
    setBusy(true);
    const result = await write(format);
    if (result) setDrafts((current) => ({ ...current, [format]: result }));
    setBusy(false);
  }

  async function writeArticle() {
    if (drafts.article) return show("article");
    setBusy(true);
    setFailed(false);
    const result = await write("article");
    setBusy(false);
    if (!result) return setFailed(true);
    setDrafts((current) => ({ ...current, article: result }));
    show("article");
  }

  const magic = busy && <Magic label={text.magic} />;

  if (view === "followUp") {
    return (
      <div className="flex flex-col gap-4">
        {magic}
        <h1 className="font-heading text-2xl font-black text-foreground">{t.followTitle}</h1>
        {t.follow.map((label, index) => (
          <label key={label} className="flex flex-col gap-2 text-lg font-semibold">
            {label}
            <textarea
              rows={4}
              maxLength={1500}
              value={followUps[index]}
              onChange={(event) => {
                setFollowUps(followUps.map((v, i) => (i === index ? event.target.value : v)));
                setDrafts((current) => ({ ...current, article: undefined }));
              }}
              className={cn(field, "font-normal")}
            />
          </label>
        ))}
        {failed && (
          <p role="alert" className="text-center text-destructive">
            {t.failed}
          </p>
        )}
        <Button className={big} disabled={followUps.some((v) => !v.trim())} onClick={writeArticle}>
          {t.writeArticle}
        </Button>
        <Button variant="ghost" className="h-12 self-center px-4 text-base" onClick={() => show("linkedin")}>
          <ArrowLeft aria-hidden />
          {t.back}
        </Button>
      </div>
    );
  }

  const draft = drafts[view];
  if (!draft) return <>{magic}</>;
  const channel: Channel = view === "article" ? "linkedin" : view;
  const fullText = draft.tags ? `${draft.post}\n\n${draft.tags}` : draft.post;

  async function share() {
    if (!draft) return;
    const copied = await sharePost({
      text: fullText.replace(/^## /gm, ""),
      url: channelUrls[channel],
      photo: view === "article" ? undefined : photo,
      quote: draft.quote,
      author: author.author,
      colors,
      height: view === "instagram" ? 1350 : view === "article" ? 608 : 1080,
    });
    setFeedback(copied ? t.copied : t.copyFailed);
  }

  const [title, ...body] = draft.post.split("\n").filter((line) => line.trim());

  return (
    <div className="flex flex-col gap-4">
      {magic}
      {view === "article" ? (
        <Button variant="ghost" className="h-11 self-start px-3 text-base" onClick={() => show("linkedin")}>
          <ArrowLeft aria-hidden />
          {t.back}
        </Button>
      ) : (
        <nav className="grid grid-cols-3 gap-1 rounded-full bg-secondary p-1">
          {channels.map((c) => (
            <Button
              key={c}
              variant={c === view ? "default" : "ghost"}
              aria-pressed={c === view}
              className="h-12 min-w-0 rounded-full px-1 text-sm sm:text-base"
              onClick={() => show(c)}
            >
              {channelNames[c]}
            </Button>
          ))}
        </nav>
      )}
      {!draft.byAi && <p className="rounded-2xl bg-secondary px-3 py-2 text-center text-sm">{text.preview}</p>}
      {!draft.byAi && (
        <Button variant="outline" className="h-12 rounded-full text-base" onClick={() => retry(channel)}>
          {t.retry}
        </Button>
      )}

      {editing ? (
        <textarea
          aria-label={t.edit}
          rows={14}
          value={draft.post}
          onChange={(event) => setDrafts({ ...drafts, [view]: { ...draft, post: event.target.value } })}
          className={field}
        />
      ) : view === "article" ? (
        <article className="overflow-hidden rounded-xl border bg-white text-neutral-900 shadow-2xl">
          <div className={cn("relative flex aspect-video items-end p-6 font-heading text-2xl font-black", isLight(colors) ? "text-neutral-900" : "text-white")}>
            <BrandBackground colors={colors} />
            <span className="relative">{draft.quote}</span>
          </div>
          <div className="flex flex-col gap-3 p-5 leading-relaxed">
            <h2 className="font-heading text-2xl font-black">{title?.replace(/^#+\s*/, "")}</h2>
            <p className="text-sm text-neutral-500">{author.author}</p>
            {body.map((line, index) =>
              line.startsWith("## ") ? (
                <h3 key={index} className="font-heading text-xl font-semibold">
                  {line.slice(3)}
                </h3>
              ) : (
                <p key={index}>{line}</p>
              ),
            )}
            <p className="text-sm font-medium text-sky-700">{draft.tags}</p>
          </div>
        </article>
      ) : (
        <PostPreview
          channel={channel}
          colors={colors}
          photo={photo}
          text={{ ...author, replay: text.again, post: draft.post, quote: draft.quote, tags: draft.tags }}
          onReplay={onRestart}
        />
      )}

      {view !== "article" && !editing && photos.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="font-semibold">{photoText[lang].choose}</p>
          <div className="flex gap-2 overflow-x-auto p-1">
            {[...photos, null].map((src, index) => {
              const value = src ? index : -1;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={picked === value}
                  onClick={() => setPicked(value)}
                  className={cn("flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-card font-semibold", picked === value && "ring-4 ring-accent")}
                >
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={`${index + 1}`} className="size-full object-cover" />
                  ) : (
                    photoText[lang].quote
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Button className={cn(big, "gap-2")} onClick={share}>
        <Share2 aria-hidden className="size-5" />
        {t.share} {channelNames[channel]}
      </Button>
      <p className="min-h-6 text-center" aria-live="polite">
        {feedback}
      </p>
      <Button variant="outline" className={big} onClick={() => setEditing(!editing)}>
        <Pencil aria-hidden className="size-5" />
        {editing ? t.save : t.edit}
      </Button>

      {view !== "article" && (
        <Button variant="secondary" className={big} onClick={() => show("followUp")}>
          <FileText aria-hidden className="size-5" />
          {t.article}
        </Button>
      )}
    </div>
  );
}
