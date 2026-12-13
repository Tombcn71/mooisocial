"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Note = {
  id: number; path: string; selector: string; snippet: string; width: number;
  category: string; importance: string; message: string; english: string; done: boolean; created_at: string;
};

const pages: Record<string, string> = {
  "": "Homepage",
  "/hoy": "Daily question (app)",
  "/empezar": "Onboarding",
  "/inloggen": "Log in",
  "/aanmelden": "Sign up",
  "/review": "This list",
};

// Van adres naar een gewone naam, met de taal erbij.
function pageName(path: string) {
  const english = path === "/en" || path.startsWith("/en/");
  const rest = english ? path.slice(3).replace(/\/$/, "") : path.replace(/\/$/, "");
  return `${pages[rest] ?? rest} (${english ? "English" : "Spanish"})`;
}

const importance: Record<string, string> = { nice: "Nice to have", better: "Should be better", must: "Must change" };

// Alleen voor ingelogde gebruikers: alle ideeën van Martina, in het Engels.
export default function Page() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [failed, setFailed] = useState("");

  // De lijst ververst zichzelf: elke 5 seconden en zodra je terugkomt op dit tabblad.
  useEffect(() => {
    const load = () =>
      fetch("/api/review")
        .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
        .then((data) => {
          setNotes(data);
          setFailed("");
        })
        .catch((status) => setFailed(`Could not load the list (${status ?? "no connection"}).`));

    load();
    const timer = setInterval(load, 5000);
    const onVisible = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Meteen weg, zonder extra vraag.
  async function remove(note: Note) {
    setNotes((current) => current?.filter((n) => n.id !== note.id) ?? null);
    await fetch("/api/review", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: note.id }),
    });
  }

  async function toggle(note: Note) {
    setNotes((current) => current?.map((n) => (n.id === note.id ? { ...n, done: !n.done } : n)) ?? null);
    await fetch("/api/review", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: note.id, done: !note.done }),
    });
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-4">
      <h1 className="font-heading text-2xl font-black text-foreground">To do</h1>
      {failed && <p role="alert" className="text-destructive">{failed}</p>}
      {notes?.length === 0 && <p>Nothing yet.</p>}
      {notes?.map((note) => (
        <article key={note.id} className={cn("flex flex-col gap-2 rounded-2xl border bg-card p-4", note.done && "opacity-50")}>
          <p className="text-sm font-semibold text-foreground">
            {note.category} · {importance[note.importance] ?? note.importance}
          </p>
          <p className="text-lg font-semibold">{note.message}</p>
          <p className="text-sm">
            <strong>{pageName(note.path)}</strong> · {note.width < 640 ? "Phone" : "Computer"} ·{" "}
            {new Date(note.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" className="h-11 rounded-full px-4" onClick={() => toggle(note)}>
              {note.done ? "Mark as to do" : "Mark as done"}
            </Button>
            <Button variant="outline" className="h-11 rounded-full px-4 text-[#d93025]" onClick={() => remove(note)}>
              Delete
            </Button>
          </div>
        </article>
      ))}
    </main>
  );
}
