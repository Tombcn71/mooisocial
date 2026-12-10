import { Sparkles } from "lucide-react";

const sparkles = [
  "left-0 top-2 size-8",
  "right-1 top-0 size-6 [animation-delay:300ms]",
  "bottom-1 left-3 size-5 [animation-delay:600ms]",
  "bottom-3 right-0 size-9 [animation-delay:900ms]",
];

export function Magic({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-primary/95 p-6 text-primary-foreground motion-safe:animate-in motion-safe:fade-in"
    >
      <div className="relative flex size-56 items-center justify-center" aria-hidden>
        <span className="absolute inset-6 rounded-full border-8 border-primary-foreground/20 border-t-accent motion-safe:animate-spin" />
        <Sparkles className="size-20 motion-safe:animate-pulse" />
        {sparkles.map((position) => (
          <Sparkles
            key={position}
            className={`absolute text-secondary motion-safe:animate-ping ${position}`}
          />
        ))}
      </div>
      <p className="text-center font-heading text-2xl font-semibold">{label}</p>
    </div>
  );
}
