"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mic,
} from "lucide-react";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Message, MessageContent, MessageHeader } from "@/components/ui/message";
import { PostPreview } from "@/components/post-preview";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const waves = [
  "h-3",
  "h-6 [animation-delay:150ms]",
  "h-10 [animation-delay:300ms]",
  "h-5 [animation-delay:450ms]",
  "h-3 [animation-delay:600ms]",
];

export function DemoChat({ text }: { text: Dictionary["demo"] }) {
  const script = [
    { mine: false, content: text.q1 },
    { mine: true, content: text.a1 },
    { mine: false, content: text.q2 },
    { mine: true, content: text.a2 },
    { mine: false, content: text.thanks },
  ];
  // step = het bericht dat nu aan de beurt is, typed = aantal getypte tekens
  const [{ step, typed }, setProgress] = useState({ step: 0, typed: 0 });
  const [paused, setPaused] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  // Na het gesprek volgt één stap "schrijven" en daarna de post.
  const writing = step === script.length;
  const done = step > script.length;
  const current = script[step];
  const listening = !paused && current?.mine === true;
  const length = current?.content.length ?? 0;
  const mine = current?.mine ?? false;

  useEffect(() => {
    if (paused || done) return;

    if (writing) {
      const timer = setTimeout(() => setProgress({ step: step + 1, typed: 0 }), 2200);
      return () => clearTimeout(timer);
    }

    const finished = typed >= length;
    // mooisocial's berichten verschijnen in één keer, jouw antwoorden letter voor letter.
    const delay = finished ? 900 : mine ? (typed === 0 ? 700 : 35) : 1100;

    const timer = setTimeout(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setProgress(
        finished
          ? { step: step + 1, typed: 0 }
          : { step, typed: mine && !still ? typed + 1 : length },
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [paused, done, writing, step, typed, length, mine]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [step, typed]);

  function toggle() {
    if (done) {
      setProgress({ step: 0, typed: 0 });
      setPaused(false);
    } else {
      setPaused(!paused);
    }
  }

  const status = paused ? text.resume : writing ? text.writing : listening ? text.listening : text.thinking;
  const buttonLabel = paused ? text.resume : text.pause;

  if (done) return <PostPreview text={text} onReplay={toggle} />;

  return (
    <Card className="w-full min-w-0 pt-0">
      <div className="flex flex-col items-center gap-3 bg-primary px-4 py-8 text-primary-foreground">
        <div className="flex items-center gap-5">
          <Waves active={listening} />
          <div className="relative">
            {(listening || !paused) && (
              <span
                aria-hidden
                className={cn(
                  "absolute inset-0 rounded-full bg-accent motion-safe:animate-ping",
                  !listening && "opacity-30",
                )}
              />
            )}
            <Button
              aria-label={buttonLabel}
              onClick={toggle}
              className={cn(
                "relative rounded-full bg-accent text-accent-foreground ring-8 ring-accent/35 hover:scale-105 hover:bg-accent",
                "size-28",
              )}
            >
              <Mic className="size-12" />
            </Button>
          </div>
          <Waves active={listening} />
        </div>
        <p className="min-h-7 text-center font-heading text-xl font-semibold" aria-live="polite">
          {status}
        </p>
      </div>

      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">{text.label}</p>

        <div ref={scroller} className="flex h-80 flex-col gap-4 overflow-y-auto">
          {script.slice(0, step + 1).map((line, index) => {
            const content = index < step ? line.content : line.content.slice(0, typed);
            if (!content) return null;
            const align = line.mine ? "end" : "start";

            return (
              <Message key={line.content} align={align}>
                <MessageContent>
                  <MessageHeader>{line.mine ? text.you : "mooisocial"}</MessageHeader>
                  <Bubble variant={line.mine ? "default" : "secondary"} align={align}>
                    <BubbleContent className="text-base">{content}</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function Waves({ active }: { active: boolean }) {
  return (
    <div className="flex h-10 w-12 items-center justify-center gap-1" aria-hidden>
      {waves.map((wave) => (
        <span
          key={wave}
          className={cn(
            "w-1.5 rounded-full bg-primary-foreground",
            active ? cn("motion-safe:animate-pulse", wave) : "h-1.5 opacity-40",
          )}
        />
      ))}
    </div>
  );
}
