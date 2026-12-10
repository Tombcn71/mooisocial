import { Check, Plus } from "lucide-react";
import { isLight, MAX_COLORS, PALETTE } from "@/lib/brand";
import { cn } from "@/lib/utils";

type Props = { value: string[]; onChange: (colors: string[]) => void; ownLabel: string };

export function ColorPicker({ value, onChange, ownLabel }: Props) {
  const own = value.filter((color) => !PALETTE.includes(color));

  function toggle(color: string) {
    if (value.includes(color)) return onChange(value.filter((c) => c !== color));
    // Bij een vierde keuze valt de oudste weg.
    onChange([...value, color].slice(-MAX_COLORS));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-5 gap-3">
        {[...PALETTE, ...own].map((color) => (
          <button
            key={color}
            type="button"
            aria-label={color}
            aria-pressed={value.includes(color)}
            onClick={() => toggle(color)}
            className="relative aspect-square rounded-full focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
          >
            <svg aria-hidden viewBox="0 0 10 10" className="size-full">
              <circle cx="5" cy="5" r="4.8" fill={color} stroke="#00000022" strokeWidth="0.3" />
            </svg>
            {value.includes(color) && (
              <Check className={cn("absolute inset-0 m-auto size-7", isLight([color]) ? "text-neutral-900" : "text-white")} />
            )}
          </button>
        ))}
      </div>
      <label className="flex h-14 cursor-pointer items-center justify-center gap-2 rounded-full border bg-card text-lg">
        <Plus aria-hidden className="size-5" />
        {ownLabel}
        <input
          type="color"
          className="sr-only"
          // Pas bij het sluiten van de kiezer toevoegen, niet tijdens het slepen.
          onBlur={(event) => {
            const color = event.target.value;
            if (color !== "#000000" && !value.includes(color)) toggle(color);
          }}
        />
      </label>
    </div>
  );
}
