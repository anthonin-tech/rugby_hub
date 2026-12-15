import { addApiSportsRounds, getApiSportsDays, getApiSportsDetail, getApiSportsMatches, getApiSportsRound } from "./apisports";
import { getMatchDays, getMatchDetail, getMatchesByDay } from "./espn";
import { toEspnDay, type League } from "./leagues";
import type { MatchDetail, MatchSummary } from "./types";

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

export async function getLeagueMatchDetail(league: League, matchId: string): Promise<MatchDetail | null> {
  if (league.source === "apisports") return getApiSportsDetail(league.id, matchId);

  const detail = await getMatchDetail(league.id, matchId);
  if (!detail || !league.roundsFrom) return detail;
  try {
    const round = await getApiSportsRound(league.roundsFrom, detail.date, detail.home.score, detail.away.score);
    return { ...detail, round };
  } catch {
    return detail;
  }
}
