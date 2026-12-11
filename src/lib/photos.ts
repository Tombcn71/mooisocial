import { useMemo, useSyncExternalStore } from "react";
import { saveRemote } from "@/lib/sync";

// Foto's en opdrachten blijven op de telefoon, per profiel.
export type PhotoWeek = { week: number; tasks: string[]; photos: (string | null)[] };

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const currentWeek = () => Math.floor((Date.now() / 86_400_000 + 3) / 7);
const key = (owner: string) => `mooisocial-photos:${owner}`;

function read(owner: string) {
  try {
    return localStorage.getItem(key(owner));
  } catch {
    return null;
  }
}

export function readWeek(owner: string, raw = read(owner)): PhotoWeek | null {
  try {
    const data = JSON.parse(raw ?? "null");
    return Array.isArray(data?.tasks) && Array.isArray(data?.photos) ? data : null;
  } catch {
    return null;
  }
}

export function saveWeek(owner: string, data: PhotoWeek) {
  storeWeek(owner, JSON.stringify(data));
  void saveRemote("photos", JSON.stringify(data));
}

// Alleen de kopie op de telefoon bijwerken.
export function storeWeek(owner: string, raw: string | undefined) {
  try {
    if (raw) localStorage.setItem(key(owner), raw);
    else localStorage.removeItem(key(owner));
  } catch {
    // Opslag vol of geblokkeerd.
  }
  listeners.forEach((listener) => listener());
}

export function usePhotoWeek(owner: string) {
  const raw = useSyncExternalStore(subscribe, () => read(owner), () => null);
  return useMemo(() => readWeek(owner, raw), [owner, raw]);
}

// Verkleinen, anders is de opslag na een paar foto's vol.
export async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.75);
}
