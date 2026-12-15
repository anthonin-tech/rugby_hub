import { addApiSportsRounds, getApiSportsDays, getApiSportsMatches } from "./apisports";
import { getMatchDays, getMatchesByDay } from "./espn";
import { toEspnDay, type League } from "./leagues";
import type { MatchSummary } from "./types";

// Point d'entrée unique : choisit la source (ESPN ou API-Sports) selon la compétition.

export function getLeagueDays(league: League): Promise<string[]> {
  return league.source === "apisports" ? getApiSportsDays(league.id) : getMatchDays(league.id);
}

// day : "AAAA-MM-JJ"
export async function getLeagueMatches(league: League, day: string): Promise<MatchSummary[]> {
  if (league.source === "apisports") return getApiSportsMatches(league.id, day);

  const matches = await getMatchesByDay(league.id, toEspnDay(day));
  if (!league.roundsFrom) return matches;
  try {
    return await addApiSportsRounds(league.roundsFrom, matches); // ajoute « Journée N »
  } catch {
    return matches; // API-Sports indisponible : on garde les scores, sans la journée
  }
}
