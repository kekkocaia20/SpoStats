import type { DailySnapshot, IndexData } from "../types/spotify";

const BASE_RAW_URL =
  "https://raw.githubusercontent.com/kekkocaia20/SpoStats/main/data";

function withCacheBust(url: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}t=${Date.now()}`;
}

export async function fetchAvailableDates(): Promise<string[]> {
  const res = await fetch(withCacheBust(`${BASE_RAW_URL}/index.json`));
  if (!res.ok) {
    throw new Error("Impossibile caricare index.json dal repository");
  }
  const data: IndexData = await res.json();
  return data.dates ?? [];
}

export async function fetchSnapshotByDate(date?: string): Promise<DailySnapshot> {
  const targetUrl = date
    ? `${BASE_RAW_URL}/${date}.json`
    : `${BASE_RAW_URL}/latest.json`;
  const res = await fetch(withCacheBust(targetUrl));
  if (!res.ok) {
    throw new Error(`Impossibile caricare i dati per ${date ?? "latest"}`);
  }
  return res.json();
}

export async function fetchSnapshotsRange(
  dates: string[],
  limit = 14
): Promise<DailySnapshot[]> {
  const selected = dates.slice(0, limit);
  const results = await Promise.allSettled(
    selected.map((d) => fetchSnapshotByDate(d))
  );
  return results
    .filter(
      (r): r is PromiseFulfilledResult<DailySnapshot> => r.status === "fulfilled"
    )
    .map((r) => r.value)
    .sort((a, b) => a.date.localeCompare(b.date));
}