"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, Mic, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDictation } from "@/components/today/use-dictation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// De volgorde waarin Martina door de app loopt.
const steps = ["", "/empezar", "/hoy"];

function Arrow({ href, label, icon: Icon }: { href?: string; label: string; icon: typeof ChevronLeft }) {
  const style = "flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] text-white shadow-2xl ring-2 ring-white hover:bg-[#1765cc]";
  if (!href) return <span aria-hidden className="size-12 shrink-0" />;
  return (
    <Link href={href} aria-label={label} className={cn("pointer-events-auto", style)}>
      <Icon aria-hidden className="size-7" />
    </Link>
  );
}

const categories = [["function", "Function"], ["design", "Design"], ["text", "Text"]] as const;


// Zwevende knop: Martina geeft per pagina aan wat ze anders wil.
export function Review() {
  const pathname = usePathname();
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const here = steps.indexOf((english ? pathname.slice(3) : pathname).replace(/\/$/, ""));
  const link = (index: number) => (index >= 0 && index < steps.length ? `${english ? "/en" : ""}${steps[index]}` || "/" : undefined);
  const previous = here >= 0 ? link(here - 1) : undefined;
  const next = here >= 0 ? link(here + 1) : undefined;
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
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex items-center justify-center gap-2 motion-safe:animate-float">
        <Arrow href={previous} label="Previous page" icon={ChevronLeft} />
        <button
          type="button"
          onClick={open}
          className="pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-[#1a73e8] px-4 text-base font-bold whitespace-nowrap text-white shadow-2xl ring-2 ring-white hover:bg-[#1765cc]"
        >
          <MessageSquare aria-hidden className="size-6" />
          Feedback Martina
        </button>
        <Arrow href={next} label="Next page" icon={ChevronRight} />
      </div>

      <dialog
        ref={dialog}
        aria-label="Feedback Martina"
        // Een klik naast het venster (op de donkere achtergrond) sluit het.
        onClick={(event) => event.target === dialog.current && close()}
        className="m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-[#202124] shadow-2xl backdrop:bg-black/40"
      >
        <div className="flex items-center justify-between gap-3 bg-[#1a73e8] py-2 pr-2 pl-5 text-white">
          <h2 className="flex items-center gap-2 font-heading text-lg font-black">
            <MessageSquare aria-hidden className="size-6 shrink-0" />
            {status === "sent" ? "Thank you!" : "Your feedback of this page, please"}
          </h2>
          <Button variant="ghost" aria-label="Close" className="size-10 text-white hover:bg-white/20 hover:text-white" onClick={close}>
            <X aria-hidden />
          </Button>
        </div>

        {status !== "sent" && (
          <div className="flex flex-col gap-4 p-5">
            <p className="text-[#5f6368]">Fill in one, two or all three.</p>
            {categories.map(([id, label]) => (
              <div key={id} className="flex flex-col gap-2">
                <label htmlFor={`review-${id}`} className="text-lg font-semibold text-[#202124]">
                  {label}
                </label>
                <textarea
                  id={`review-${id}`}
                  rows={3}
                  maxLength={2000}
                  value={value(id)}
                  readOnly={dictation.listening && active === id}
                  onChange={(event) => setMessages({ ...messages, [id]: event.target.value })}
                  className="w-full rounded-2xl border border-[#dadce0] bg-white p-3 text-base text-[#202124] focus-visible:border-[#1a73e8] focus-visible:ring-3 focus-visible:ring-[#1a73e8]/30 focus-visible:outline-none"
                />
                <Button
                  type="button"
                  variant="ghost"
                  className={cn(
                    "h-10 self-start rounded-full px-3 text-sm text-[#1a73e8] hover:bg-[#e8f0fe] hover:text-[#1a73e8]",
                    dictation.listening && active === id && "bg-[#1a73e8] text-white hover:bg-[#1765cc] hover:text-white",
                  )}
                  onClick={() => toggleMic(id)}
                >
                  <Mic aria-hidden />
                  {dictation.listening && active === id ? "Stop" : "Speak"}
                </Button>
              </div>
            ))}
            {dictation.error && <p className="text-sm text-[#d93025]">The microphone isn&apos;t available. Please type.</p>}
            {status === "failed" && <p role="alert" className="text-[#d93025]">It couldn&apos;t be sent. Please try again.</p>}
            <Button className="h-12 rounded-full bg-[#1a73e8] text-base text-white hover:bg-[#1765cc]" disabled={!ready || status === "busy"} onClick={send}>
              Send
            </Button>
          </div>
        )}
      </dialog>
    </>
  );
}
