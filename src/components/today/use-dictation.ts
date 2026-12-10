import { useEffect, useRef, useState } from "react";

// Spraakherkenning van de browser (niet in alle browsers beschikbaar).
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  abort: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};

type SpeechWindow = {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

export type DictationError = "unsupported" | "blocked";

const join = (a: string, b: string) => `${a} ${b}`.replace(/\s+/g, " ").trim();

export function useDictation(lang: string) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<DictationError>();
  const active = useRef<Recognition | null>(null);
  const heard = useRef("");

  function stop() {
    const recognition = active.current;
    active.current = null;
    recognition?.abort();
    setListening(false);
    return heard.current;
  }

  useEffect(
    () => () => {
      const recognition = active.current;
      active.current = null;
      recognition?.abort();
    },
    [],
  );

  function start() {
    const speech = window as unknown as SpeechWindow;
    const Engine = speech.SpeechRecognition ?? speech.webkitSpeechRecognition;
    if (!Engine) return setError("unsupported");

    const recognition = new Engine();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = true;

    // De browser stopt soms na een stilte; "earlier" bewaart wat er al stond.
    let earlier = "";
    recognition.onresult = (event) => {
      if (active.current !== recognition) return;
      const session = Array.from(event.results, (result) => result[0].transcript).join(" ");
      heard.current = join(earlier, session);
      setTranscript(heard.current);
    };
    recognition.onerror = (event) => {
      if (event.error === "no-speech" || event.error === "aborted") return;
      stop();
      setError("blocked");
    };
    recognition.onend = () => {
      if (active.current !== recognition) return;
      earlier = heard.current;
      try {
        recognition.start();
      } catch {
        stop();
      }
    };

    heard.current = "";
    setTranscript("");
    setError(undefined);
    try {
      recognition.start();
      active.current = recognition;
      setListening(true);
    } catch {
      setError("blocked");
    }
  }

  return { listening, transcript, error, start, stop };
}
