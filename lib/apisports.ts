import { cacheLife } from "next/cache";
import type { MatchDetail, MatchSummary, PastMatch, StandingRow } from "./types";

// API-Sports (rugby) : sert la Pro D2, absente d'ESPN. Plan gratuit : 100 requêtes par jour,
// donc on récupère la saison entière en UNE requête et on la met en cache.
// La clé reste côté serveur (APISPORT_KEY dans .env.local, jamais exposée au navigateur).
const BASE = "https://v1.rugby.api-sports.io";
const SEASON = 2023; // saison 2023-2024 chez API-Sports

type ApiGame = {
  id: number;
  date: string;
  week: string | null;
  status: { short: string };
  teams: { home: { id: number; name: string; logo: string }; away: { id: number; name: string; logo: string } };
  scores: { home: number | null; away: number | null };
  periods: { first: { home: number | null; away: number | null } };
};

type Game = {
  summary: MatchSummary;
  halfTime: { home: number; away: number } | null;
  teamIds: { home: string; away: string };
};

type ApiStanding = {
  position: number;
  team: { name: string };
  games: { played: number; win: { total: number }; draw: { total: number }; lose: { total: number } };
  goals: { for: number; against: number };
  points: number;
};

const ROUNDS: Record<string, string> = {
  // en Top 14 comme en Pro D2, ce sont les barrages (3e–6e / 4e–5e)
  "Quarter-finals": "Barrages",
  "Semi-finals": "Demi-finales",
  Final: "Finale",
};

const roundLabel = (week: string | null) =>
  !week ? null : /^\d+$/.test(week) ? `Journée ${week}` : (ROUNDS[week] ?? week);

function stateOf(short: string): MatchSummary["state"] {
  if (["NS", "PST", "CANC", "ABD", "SUSP"].includes(short)) return "pre"; // pas (ou plus) joué
  if (["FT", "AET", "AWD", "WO"].includes(short)) return "post";
  return "in"; // 1H, HT, 2H, ET…
}

function toGame(g: ApiGame): Game {
  const hs = g.scores.home;
  const as = g.scores.away;
  const state = stateOf(g.status.short);
  const played = state !== "pre" && hs !== null && as !== null;
  const first = g.periods.first;

  return {
    summary: {
      id: String(g.id),
      date: g.date,
      state,
      detail: g.status.short,
      venue: "", // non fourni par cette API
      round: roundLabel(g.week),
      home: { name: g.teams.home.name, logo: g.teams.home.logo || null, score: played ? hs : null, winner: played && hs > as },
      away: { name: g.teams.away.name, logo: g.teams.away.logo || null, score: played ? as : null, winner: played && as > hs },
    },
    halfTime: first.home !== null && first.away !== null ? { home: first.home, away: first.away } : null,
    teamIds: { home: String(g.teams.home.id), away: String(g.teams.away.id) },
  };
}

async function apiGet<T>(path: string): Promise<T[]> {
  const key = process.env.APISPORT_KEY;
  if (!key) throw new Error("APISPORT_KEY manquante dans .env.local (voir .env.example)");

  const res = await fetch(`${BASE}${path}`, {
    headers: { "x-apisports-key": key },
  });
  if (!res.ok) throw new Error(`API-Sports ${res.status}`);

  // L'API répond 200 même en cas d'erreur (quota, clé…) : le détail est dans `errors`.
  const data = (await res.json()) as { errors?: unknown; response?: T[] };
  const errors = data.errors;
  const hasErrors = Array.isArray(errors) ? errors.length > 0 : !!errors && Object.keys(errors).length > 0;
  if (hasErrors) throw new Error(`API-Sports : ${JSON.stringify(errors)}`);

  return data.response ?? [];
}

// Tous les matchs de la saison : une seule requête, mise en cache.
async function getSeasonGames(leagueId: string): Promise<Game[]> {
  "use cache";
  cacheLife("days");
  const games = await apiGet<ApiGame>(`/games?league=${leagueId}&season=${SEASON}`);
  return games.map(toGame);
}

// Classement de la saison régulière, mis en cache.
export async function getStandings(leagueId: string): Promise<StandingRow[]> {
  "use cache";
  cacheLife("days");
  // la réponse est un tableau de groupes ; les championnats français n'en ont qu'un
  const [rows = []] = await apiGet<ApiStanding[]>(`/standings?league=${leagueId}&season=${SEASON}`);
  // Logos pris dans les matchs : ceux du classement sont parfois cassés (La Rochelle → 0.png).
  const logos = new Map(
    (await getSeasonGames(leagueId)).flatMap(({ summary: { home, away } }) => [
      [home.name, home.logo] as const,
      [away.name, away.logo] as const,
    ]),
  );
  return rows.map((r) => ({
    position: r.position,
    team: r.team.name,
    logo: logos.get(r.team.name) ?? null,
    played: r.games.played,
    won: r.games.win.total,
    drawn: r.games.draw.total,
    lost: r.games.lose.total,
    diff: r.goals.for - r.goals.against,
    points: r.points,
  }));
}

// --- Journée d'un match venu d'une autre source (ex. Top 14 côté ESPN) -----------------------
// Les noms de clubs diffèrent entre les deux API (« Pau » / « Section Paloise »), donc on
// rapproche par la DATE : un jour de match appartient à une seule journée. Vérifié sur la saison
// 2023-2024 du Top 14 : 184 matchs sur 185 ont une journée unique ce jour-là. Si deux journées
// tombent le même jour (barrages + match d'accession), on départage avec le score.
function roundFor(games: Game[], date: string, home: number | null, away: number | null): string | null {
  const day = date.slice(0, 10);
  const sameDay = games.filter((g) => g.summary.date.slice(0, 10) === day);
  const rounds = new Set(sameDay.map((g) => g.summary.round));
  if (rounds.size === 1) return [...rounds][0];

  if (rounds.size > 1 && home !== null && away !== null) {
    const same = new Set(
      sameDay.filter((g) => g.summary.home.score === home && g.summary.away.score === away).map((g) => g.summary.round),
    );
    if (same.size === 1) return [...same][0];
  }
  return null; // incertain : mieux vaut ne rien afficher qu'une mauvaise journée
}

export async function addApiSportsRounds(leagueId: string, matches: MatchSummary[]): Promise<MatchSummary[]> {
  const games = await getSeasonGames(leagueId);
  return matches.map((m) => ({ ...m, round: roundFor(games, m.date, m.home.score, m.away.score) }));
}

export async function getApiSportsRound(
  leagueId: string, date: string, home: number | null, away: number | null,
): Promise<string | null> {
  return roundFor(await getSeasonGames(leagueId), date, home, away);
}

export async function getApiSportsDays(leagueId: string): Promise<string[]> {
  const games = await getSeasonGames(leagueId);
  return [...new Set(games.map((g) => g.summary.date.slice(0, 10)))].sort();
}

export async function getApiSportsMatches(leagueId: string, day: string): Promise<MatchSummary[]> {
  const games = await getSeasonGames(leagueId);
  return games
    .filter((g) => g.summary.date.slice(0, 10) === day)
    .map((g) => g.summary)
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Pas de temps forts, compositions ni stats dans cette API : seulement l'en-tête du match.
export async function getApiSportsDetail(leagueId: string, matchId: string): Promise<MatchDetail | null> {
  const games = await getSeasonGames(leagueId);
  const g = games.find((x) => x.summary.id === matchId);
  if (!g) return null;
  const s = g.summary;
  const empty = { starters: [], bench: [] };

  return {
    id: s.id,
    date: s.date,
    state: s.state,
    venue: s.venue,
    round: s.round,
    hasDetails: false,
    home: { id: g.teamIds.home, name: s.home.name, logo: s.home.logo, color: null, score: s.home.score },
    away: { id: g.teamIds.away, name: s.away.name, logo: s.away.logo, color: null, score: s.away.score },
    halfTime: s.state === "pre" ? null : g.halfTime,
    events: [],
    lineups: { home: empty, away: empty },
    stats: [],
  };
}

// --- Historique des confrontations (endpoint « games/h2h ») ---------------------------------

// Toutes les rencontres entre deux clubs, toutes saisons confondues.
async function getHeadToHeadGames(firstId: string, secondId: string): Promise<Game[]> {
  "use cache";
  cacheLife("days");
  const games = await apiGet<ApiGame>(`/games/h2h?h2h=${firstId}-${secondId}`);
  return games.map(toGame);
}

// Identifiants API-Sports des clubs d'un match venu d'ESPN : même jour et même score.
// null si aucun match, ou plusieurs, correspondent.
export async function getApiSportsTeamIds(
  leagueId: string, date: string, home: number | null, away: number | null,
): Promise<Game["teamIds"] | null> {
  if (home === null || away === null) return null;
  const day = date.slice(0, 10);
  const found = (await getSeasonGames(leagueId)).filter(
    ({ summary: s }) => s.date.slice(0, 10) === day && s.home.score === home && s.away.score === away,
  );
  return found.length === 1 ? found[0].teamIds : null;
}

// Les 5 derniers matchs joués avant la date donnée. Les noms affichés sont ceux de la page du match.
export async function getLastMeetings(
  ids: Game["teamIds"], date: string, names: { home: string; away: string },
): Promise<PastMatch[]> {
  const [first, second] = [ids.home, ids.away].sort(); // même entrée de cache dans les deux sens
  const games = await getHeadToHeadGames(first, second);
  const day = date.slice(0, 10);
  const nameOf = (teamId: string) => (teamId === ids.home ? names.home : names.away);

  return games
    .flatMap(({ summary: { id, date: played, state, home, away }, teamIds }) =>
      state === "post" && played.slice(0, 10) < day && home.score !== null && away.score !== null
        ? [{
            id,
            date: played,
            home: { name: nameOf(teamIds.home), score: home.score, winner: home.winner },
            away: { name: nameOf(teamIds.away), score: away.score, winner: away.winner },
          }]
        : [],
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
}
