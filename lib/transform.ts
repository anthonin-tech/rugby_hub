import type {
  EventKind, Lineup, MatchDetail, MatchSummary, MatchTeam, Player, StatRow, TeamScore, TimelineEvent,
} from "./types";
import { clubLogo } from "./club-logos";

type EspnCompetitor = {
  homeAway?: "home" | "away";
  score?: string;
  winner?: boolean;
  team: { displayName: string; logo?: string };
};

export type EspnEvent = {
  id: string;
  date: string;
  status: { type: { state: "pre" | "in" | "post"; shortDetail?: string } };
  competitions: { venue?: { fullName?: string }; competitors: EspnCompetitor[] }[];
};

export function toMatchSummary(event: EspnEvent): MatchSummary {
  const comp = event.competitions[0];
  const state = event.status.type.state;
  const home = comp.competitors.find((c) => c.homeAway === "home") ?? comp.competitors[0];
  const away = comp.competitors.find((c) => c.homeAway === "away") ?? comp.competitors[1];

  const toTeam = (c: EspnCompetitor): TeamScore => ({
    name: c.team.displayName,
    logo: clubLogo(c.team.displayName, c.team.logo || undefined),
    score: state === "pre" || c.score === undefined || c.score === "" ? null : Number(c.score),
    winner: c.winner === true,
  });

  return {
    id: event.id,
    date: event.date,
    state,
    detail: event.status.type.shortDetail ?? "",
    venue: comp.venue?.fullName ?? "",
    round: null, // ESPN ne fournit pas la journée
    home: toTeam(home),
    away: toTeam(away),
  };
}

// ---------------------------------------------------------------------------
// Détail d'un match (endpoint ESPN « summary »)
// ---------------------------------------------------------------------------

type EspnDetail = {
  type: { text: string };
  period: { number: number };
  clock: { displayValue: string };
  team: { id: string; displayName: string };
  homeScore: number;
  awayScore: number;
  participants?: { athlete: { displayName: string } }[];
};

export type EspnSummary = {
  header: {
    competitions: {
      date: string;
      status: { type: { state: "pre" | "in" | "post" } };
      competitors: {
        homeAway: "home" | "away";
        score?: string;
        team: { id: string; displayName: string; color?: string; logos?: { href: string }[] };
      }[];
      details?: EspnDetail[];
    }[];
  };
  gameInfo?: { venue?: { fullName?: string; address?: { city?: string } } };
  rosters?: {
    homeAway: "home" | "away";
    roster: {
      jersey?: string;
      captain?: boolean;
      athlete: { id: string; displayName: string };
      position?: { abbreviation?: string };
      stats?: { name: string; value: number }[];
    }[];
  }[];
  boxscore?: {
    teams?: { homeAway: "home" | "away"; statistics?: { stats: { name: string; value: number }[] }[] }[];
  };
};

const STAT_DEFS: { key: string; label: string; percent?: boolean }[] = [
  { key: "possession", label: "Possession", percent: true },
  { key: "territory", label: "Territoire", percent: true },
  { key: "tries", label: "Essais" },
  { key: "conversionGoals", label: "Transformations" },
  { key: "penaltyGoals", label: "Pénalités" },
  { key: "metres", label: "Mètres parcourus" },
  { key: "cleanBreaks", label: "Franchissements" },
  { key: "defendersBeaten", label: "Défenseurs battus" },
  { key: "passes", label: "Passes" },
  { key: "offload", label: "Offloads" },
  { key: "tackles", label: "Plaquages" },
  { key: "missedTackles", label: "Plaquages manqués" },
  { key: "scrumsWon", label: "Mêlées gagnées" },
  { key: "lineoutsWon", label: "Touches gagnées" },
  { key: "turnoversConceded", label: "Turnovers concédés" },
  { key: "penaltiesConceded", label: "Pénalités concédées" },
  { key: "yellowCards", label: "Cartons jaunes" },
  { key: "redCards", label: "Cartons rouges" },
];

function kindOf(text: string): EventKind | null {
  const t = text.toLowerCase();
  if (t === "try" || t === "penalty try") return "try";
  if (t === "conversion") return "conversion";
  if (t === "penalty goal") return "penalty";
  if (t.includes("drop")) return "drop";
  if (t === "yellow card") return "yellow";
  if (t === "red card") return "red";
  return null; // remplacements, etc. : pas dans le fil du match
}

export function toMatchDetail(data: EspnSummary, eventId: string): MatchDetail {
  const comp = data.header.competitions[0];
  const state = comp.status.type.state;
  const homeC = comp.competitors.find((c) => c.homeAway === "home") ?? comp.competitors[0];
  const awayC = comp.competitors.find((c) => c.homeAway === "away") ?? comp.competitors[1];

  const toTeam = (c: typeof homeC): MatchTeam => ({
    id: c.team.id,
    name: c.team.displayName,
    logo: clubLogo(c.team.displayName, c.team.logos?.[0]?.href),
    color: c.team.color ? `#${c.team.color}` : null,
    score: state === "pre" || c.score === undefined || c.score === "" ? null : Number(c.score),
  });
  const home = toTeam(homeC);
  const away = toTeam(awayC);

  const details = comp.details ?? [];

  // Fil du match : essais, transformations, pénalités, drops, cartons
  const events: TimelineEvent[] = [];
  for (const d of details) {
    const kind = kindOf(d.type.text);
    if (!kind) continue;
    events.push({
      period: d.period.number,
      minute: d.clock.displayValue,
      kind,
      side: d.team.id === home.id ? "home" : "away",
      teamName: d.team.displayName,
      player: d.participants?.[0]?.athlete.displayName ?? "",
      homeScore: d.homeScore,
      awayScore: d.awayScore,
    });
  }

  // Score à la mi-temps : dernier événement de la 1re période
  const firstHalf = details.filter((d) => d.period.number === 1);
  const last = firstHalf[firstHalf.length - 1];
  const halfTime =
    state === "pre" ? null : { home: last?.homeScore ?? 0, away: last?.awayScore ?? 0 };

  // Remplacements : minute d'entrée / de sortie de chaque joueur
  const subs = new Map<string, { on?: string; off?: string }>();
  for (const d of details) {
    const name = d.participants?.[0]?.athlete.displayName;
    if (!name) continue;
    const text = d.type.text.toLowerCase();
    if (text === "substitute on") subs.set(name, { ...subs.get(name), on: d.clock.displayValue });
    if (text === "player substituted") subs.set(name, { ...subs.get(name), off: d.clock.displayValue });
  }

  // Compositions : l'indicateur « titulaire » d'ESPN est vide, on se fie aux numéros (1-15 / 16-23)
  const toLineup = (side: "home" | "away"): Lineup => {
    const roster = data.rosters?.find((r) => r.homeAway === side)?.roster ?? [];
    const players: Player[] = roster
      .map((p) => ({
        id: p.athlete.id,
        stats: Object.fromEntries((p.stats ?? []).filter((s) => s.value).map((s) => [s.name, s.value])),
        jersey: Number(p.jersey),
        name: p.athlete.displayName,
        position: p.position?.abbreviation ?? "",
        captain: p.captain === true,
        ...subs.get(p.athlete.displayName),
      }))
      .filter((p) => Number.isFinite(p.jersey))
      .sort((a, b) => a.jersey - b.jersey);
    return { starters: players.filter((p) => p.jersey <= 15), bench: players.filter((p) => p.jersey > 15) };
  };

  // Stats d'équipe
  const statsOf = (side: "home" | "away") => {
    const list = data.boxscore?.teams?.find((t) => t.homeAway === side)?.statistics?.[0]?.stats ?? [];
    return new Map(list.map((s) => [s.name, s.value]));
  };
  const hs = statsOf("home");
  const as = statsOf("away");
  const stats: StatRow[] = STAT_DEFS.filter((d) => hs.has(d.key) && as.has(d.key)).map((d) => ({
    key: d.key,
    label: d.label,
    home: hs.get(d.key)!,
    away: as.get(d.key)!,
    percent: d.percent === true,
  }));

  return {
    id: eventId,
    date: comp.date,
    state,
    venue: [data.gameInfo?.venue?.fullName, data.gameInfo?.venue?.address?.city].filter(Boolean).join(", "),
    round: null,
    hasDetails: true,
    home,
    away,
    halfTime,
    events,
    lineups: { home: toLineup("home"), away: toLineup("away") },
    stats,
  };
}
