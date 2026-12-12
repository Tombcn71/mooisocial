"use client";

import { useRef, useState } from "react";
import { MessageSquare, Mic, X } from "lucide-react";
import { useDictation } from "@/components/today/use-dictation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [["design", "Design"], ["text", "Text"], ["function", "Function"]] as const;


// Zwevende knop: Martina geeft per pagina aan wat ze anders wil.
export function Review() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [messages, setMessages] = useState<Record<string, string>>({});
  const [active, setActive] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const dictation = useDictation("en-US");

  // Terwijl ze inspreekt, staat de gesproken tekst achter wat er al stond.
  const value = (id: string) =>
    dictation.listening && active === id ? [messages[id], dictation.transcript].filter(Boolean).join(" ") : (messages[id] ?? "");

  function open() {
    setMessages({});
    setStatus("idle");
    dialog.current?.showModal();
  }

  function close() {
    if (dictation.listening) dictation.stop();
    dialog.current?.close();
  }

  function toggleMic(id: string) {
    if (dictation.listening) {
      const heard = dictation.stop();
      setMessages({ ...messages, [active]: [messages[active], heard].filter(Boolean).join(" ") });
      if (active === id) return;
    }
    setActive(id);
    dictation.start();
  }

  async function send() {
    const final = { ...messages };
    if (dictation.listening) final[active] = [final[active], dictation.stop()].filter(Boolean).join(" ");
    setStatus("busy");
    try {
      // Elk ingevuld vak komt als eigen opmerking binnen.
      for (const [id] of categories) {
        const message = final[id]?.trim();
        if (!message || message.length < 2) continue;
        const response = await fetch("/api/review", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: window.location.pathname, selector: "", snippet: "", width: window.innerWidth, category: id, importance: "better", message }),
        });
        if (!response.ok) throw new Error(`${response.status}`);
      }
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const ready = categories.some(([id]) => value(id).trim().length >= 2);

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="fixed inset-x-0 bottom-4 z-50 mx-auto flex h-14 w-fit items-center gap-2 rounded-full bg-black px-6 text-lg font-bold text-white shadow-2xl ring-2 ring-white motion-safe:animate-float"
      >
        <MessageSquare aria-hidden className="size-6" />
        Comments Martina
      </button>

      <dialog
        ref={dialog}
        aria-label="Comments Martina"
        className="m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-card p-5 text-foreground shadow-2xl backdrop:bg-black/40"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-primary">
            {status === "sent" ? "Thank you!" : "What do you want different on this page?"}
          </h2>
          <Button variant="ghost" aria-label="Close" className="size-10" onClick={close}>
            <X aria-hidden />
          </Button>
        </div>

        {status !== "sent" && (
          <div className="mt-4 flex flex-col gap-4">
            <p className="text-muted-foreground">Fill in one, two or all three.</p>
            {categories.map(([id, label]) => (
              <div key={id} className="flex flex-col gap-2">
                <label htmlFor={`review-${id}`} className="text-lg font-semibold">
                  {label}
                </label>
                <textarea
                  id={`review-${id}`}
                  rows={3}
                  maxLength={2000}
                  value={value(id)}
                  readOnly={dictation.listening && active === id}
                  onChange={(event) => setMessages({ ...messages, [id]: event.target.value })}
                  className="w-full rounded-2xl border bg-background p-3 text-base focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                />
                <Button
                  type="button"
                  variant="ghost"
                  className={cn("h-10 self-start rounded-full px-3 text-sm", dictation.listening && active === id && "bg-accent text-accent-foreground")}
                  onClick={() => toggleMic(id)}
                >
                  <Mic aria-hidden />
                  {dictation.listening && active === id ? "Stop" : "Speak"}
                </Button>
              </div>
            ))}
            {dictation.error && <p className="text-sm text-destructive">The microphone isn&apos;t available. Please type.</p>}
            {status === "failed" && <p role="alert" className="text-destructive">It couldn&apos;t be sent. Please try again.</p>}
            <Button className="h-12 rounded-full text-base" disabled={!ready || status === "busy"} onClick={send}>
              Send
            </Button>
          </div>
        )}
      </dialog>
    </>
  );
}
