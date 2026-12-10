export type Profile = {
  name: string;
  profession: string;
  audience: string;
  questions: string[];
  colors?: string[];
};

// Tot er accounts zijn, blijft het profiel op de telefoon zelf staan.
export const PROFILE_KEY = "mooisocial-profile";

export function parseProfile(value: string | null): Profile | null {
  try {
    const data = JSON.parse(value ?? "null");
    const valid =
      typeof data?.name === "string" &&
      typeof data.profession === "string" &&
      Array.isArray(data.questions) &&
      data.questions.length > 0;
    return valid ? (data as Profile) : null;
  } catch {
    return null;
  }
}
