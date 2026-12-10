import { useId } from "react";

// SVG-attributen in plaats van inline CSS, zodat elke eigen kleur kan.
export function BrandBackground({ colors }: { colors: string[] }) {
  const id = useId();
  const stops = colors.length === 1 ? [colors[0], colors[0]] : colors;

  return (
    <svg aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="none">
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        {stops.map((color, index) => (
          <stop key={index} offset={index / (stops.length - 1)} stopColor={color} />
        ))}
      </linearGradient>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
