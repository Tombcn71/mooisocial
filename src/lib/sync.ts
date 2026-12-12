// De database is leidend; de telefoon houdt een kopie voor snelheid.
export async function saveRemote(key: "profile" | "photos" | "coach", value: string) {
  try {
    const response = await fetch("/api/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    return response.ok;
  } catch {
    // Zonder verbinding blijft de kopie op de telefoon staan.
    return false;
  }
}

export async function loadRemote(): Promise<{ profile?: string; photos?: string; coach?: string } | null> {
  try {
    const response = await fetch("/api/data");
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}
