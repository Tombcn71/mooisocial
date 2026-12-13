import {
  CircleCheck,
  Ellipsis,
  Globe,
  Heart,
  MessageCircle,
  Quote,
  RotateCcw,
  Share2,
  ThumbsUp,
} from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { Button } from "@/components/ui/button";
import { DEFAULT_COLORS, isLight } from "@/lib/brand";
import type { Channel } from "@/lib/channels";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PostPreviewProps = {
  text: Pick<
    Dictionary["demo"],
    "done" | "replay" | "example" | "author" | "role" | "time" | "post" | "tags" | "quote" | "actions"
  >;
  onReplay: () => void;
  channel?: Channel;
  colors?: string[];
  photo?: string;
};

export function PostPreview({ text, onReplay, channel = "linkedin", colors = DEFAULT_COLORS, photo }: PostPreviewProps) {
  const instagram = channel === "instagram";
  const icons = [instagram ? Heart : ThumbsUp, MessageCircle, Share2];

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="flex items-center gap-2 font-semibold text-foreground" role="status">
          <CircleCheck aria-hidden className="size-5 text-accent" />
          {text.done}
        </p>
        <Button variant="ghost" className="h-11 px-3" onClick={onReplay}>
          <RotateCcw aria-hidden />
          {text.replay}
        </Button>
      </div>

      <article
        aria-label={text.example}
        className="flex flex-col overflow-hidden rounded-xl border bg-white text-neutral-900 shadow-2xl motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-8"
      >
        <header className="flex items-center gap-3 p-4">
          <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
            {text.author.split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("")}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-semibold">{text.author}</p>
            {!instagram && channel !== "facebook" && (
              <p className="truncate text-xs text-neutral-500">{text.role}</p>
            )}
            <p className="flex items-center gap-1 text-xs text-neutral-500">
              {text.time} · <Globe aria-hidden className="size-3" />
            </p>
          </div>
          <Ellipsis aria-hidden className="size-5 self-start text-neutral-500" />
        </header>

        <p className={cn("px-4 pb-3 text-sm leading-relaxed whitespace-pre-line", instagram && "order-3 pt-1")}>{text.post}</p>
        {text.tags && <p className={cn("px-4 pb-3 text-sm font-medium text-sky-700", instagram && "order-4")}>{text.tags}</p>}

        <div
          className={cn(
            "relative flex flex-col justify-between p-8",
            isLight(colors) ? "text-neutral-900" : "text-white",
            instagram ? "order-1 aspect-4/5" : channel === "facebook" ? "aspect-square" : "aspect-4/3",
          )}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <>
          <BrandBackground colors={colors} />
          <Quote aria-hidden className="relative size-10 opacity-60" />
          <p className="relative font-heading text-3xl leading-tight font-black text-balance">{text.quote}</p>
          <p className="relative text-sm font-medium opacity-80">{text.author}</p>
            </>
          )}
        </div>

        <footer
          className={cn(
            "p-1 text-sm font-medium text-neutral-600",
            instagram ? "order-2 flex px-2" : "grid grid-cols-3",
          )}
        >
          {text.actions.map((action, index) => {
            const Icon = icons[index];
            return (
              <span key={action} className="flex items-center justify-center gap-1.5 px-2 py-3">
                <Icon aria-hidden className={instagram ? "size-6" : "size-4"} />
                <span className={instagram ? "sr-only" : undefined}>{action}</span>
              </span>
            );
          })}
        </footer>
      </article>
    </div>
  );
}
