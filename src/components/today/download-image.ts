import { isLight } from "@/lib/brand";

// Tekent de citaatafbeelding als PNG, zodat die bij Instagram geüpload kan worden.
function quoteImage(quote: string, author: string, colors: string[], height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return;

  const gradient = context.createLinearGradient(0, 0, 1080, height);
  const stops = colors.length === 1 ? [colors[0], colors[0]] : colors;
  stops.forEach((color, index) => gradient.addColorStop(index / (stops.length - 1), color));
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1080, height);

  const family = getComputedStyle(document.body).fontFamily;
  context.fillStyle = isLight(colors) ? "#171717" : "#ffffff";
  context.font = `bold 72px ${family}`;

  const lines: string[] = [""];
  for (const word of quote.split(/\s+/)) {
    const line = `${lines[lines.length - 1]} ${word}`.trim();
    if (context.measureText(line).width > 900 && lines[lines.length - 1]) lines.push(word);
    else lines[lines.length - 1] = line;
  }
  const top = height / 2 - ((lines.length - 1) * 92) / 2;
  lines.forEach((line, index) => context.fillText(line, 90, top + index * 92));
  context.font = `36px ${family}`;
  context.fillText(author, 90, height - 90);

  return canvas.toDataURL("image/png");
}

function toFile(dataUrl: string) {
  const [head, body] = dataUrl.split(",");
  const type = head.slice(5, head.indexOf(";"));
  const bytes = Uint8Array.from(atob(body), (c) => c.charCodeAt(0));
  return new File([bytes], `mooi.social.${type === "image/png" ? "png" : "jpg"}`, { type });
}

type Share = {
  text: string;
  url: string;
  photo?: string;
  quote: string;
  author: string;
  colors: string[];
  height: number;
};

// Eén tik: tekst kopiëren en het deelmenu openen met de afbeelding.
export async function sharePost({ text, url, photo, quote, author, colors, height }: Share) {
  const image = photo ?? quoteImage(quote, author, colors, height);
  const copied = navigator.clipboard.writeText(text).then(() => true, () => false);
  const files = image ? [toFile(image)] : [];

  // Het deelmenu van een computer kent LinkedIn en Instagram niet, daarom alleen op telefoon en tablet.
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && files.length && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files });
    } catch {
      // Zij sloot het deelmenu zelf.
    }
  } else {
    // Op de computer: afbeelding downloaden en het kanaal openen.
    if (image) {
      const link = document.createElement("a");
      link.href = image;
      link.download = files[0].name;
      link.click();
    }
    window.open(url, "_blank", "noopener");
  }
  return copied;
}
