import { cacheLife } from "next/cache";
import { SEASON_END, SEASON_MONTHS, SEASON_START } from "./leagues";
import { toMatchSummary } from "./transform";
import type { MatchSummary } from "./types";

const BASE = "https://site.api.espn.com/apis/site/v2/sports/rugby";

export async function getMatchesByDay(leagueId: string, day: string): Promise<MatchSummary[]> {
  "use cache";
  cacheLife("days");
  const res = await fetch(`${BASE}/${leagueId}/scoreboard?dates=${day}`);
  if (!res.ok) throw new Error(`ESPN ${res.status}`);
  const data = (await res.json()) as { events?: any[] };
  return (data.events ?? []).map(toMatchSummary);
}

// Jours (AAAA-MM-JJ) où la compétition a au moins un match, sur la saison d'archive.
// On interroge mois par mois (en parallèle) : une requête sur l'année pèse ~7 Mo.
export async function getMatchDays(leagueId: string): Promise<string[]> {
  "use cache";
  cacheLife("days");
  const perMonth = await Promise.all(
    SEASON_MONTHS.map(async (month) => {
      const res = await fetch(`${BASE}/${leagueId}/scoreboard?dates=${month}&limit=1000`);
      if (!res.ok) throw new Error(`ESPN ${res.status}`);
      const data = (await res.json()) as { events?: { date: string }[] };
      return (data.events ?? []).map((e) => e.date.slice(0, 10));
    }),
  );
  return [...new Set(perMonth.flat())].filter((d) => d >= SEASON_START && d <= SEASON_END).sort();
}
