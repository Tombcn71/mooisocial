export const DEFAULT_COLORS = ["#ee8071", "#f1dde5"];
export const MAX_COLORS = 3;

export const PALETTE = [
  "#ee8071", "#f1dde5", "#dbf466", "#ffd84a", "#f4f1e8",
  "#909c70", "#153f50", "#1f7a8c", "#e17d36", "#111111",
];

export function cleanColors(value: unknown): string[] {
  const colors = Array.isArray(value)
    ? value.filter((c): c is string => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c))
    : [];
  return colors.length ? colors.slice(0, MAX_COLORS) : DEFAULT_COLORS;
}

// Donkere tekst op lichte kleuren, lichte tekst op donkere.
export function isLight(colors: string[]) {
  const brightness = colors.map((color) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b;
  });
  return brightness.reduce((a, b) => a + b, 0) / brightness.length > 150;
}
