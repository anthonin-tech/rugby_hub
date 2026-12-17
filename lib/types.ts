export type TeamScore = {
  name: string;
  logo: string | null; // URL du logo ESPN, null s'il n'y en a pas
  score: number | null; // null tant que le match n'a pas commencé
  winner: boolean;
};

export type EventKind = "try" | "conversion" | "penalty" | "drop" | "yellow" | "red";

export type TimelineEvent = {
  period: number; // 1 = 1re mi-temps, 2 = 2e mi-temps
  minute: string; // ex. "12'"
  kind: EventKind;
  side: "home" | "away";
  teamName: string;
  player: string;
  homeScore: number; // score après l'action
  awayScore: number;
};

export type Player = {
  id: string;
  jersey: number;
  name: string;
  position: string; // abréviation ESPN : FB, W, C, FH, SH, P, H, L, FL, N8, R
  captain: boolean;
  on?: string; // minute d'entrée (remplaçants)
  off?: string; // minute de sortie
  stats: Record<string, number>; // stats du match, seulement les valeurs non nulles (clés ESPN)
};

export type Lineup = { starters: Player[]; bench: Player[] };

export type StatRow = {
  key: string;
  label: string;
  home: number;
  away: number;
  percent: boolean; // true : la valeur est une part (0 à 1) à afficher en %
};

export type MatchTeam = {
  id: string;
  name: string;
  logo: string | null;
  color: string | null; // couleur du club en hexadécimal (#RRGGBB), si la source la fournit
  score: number | null;
};

export type MatchDetail = {
  id: string;
  date: string;
  state: "pre" | "in" | "post";
  venue: string;
  round: string | null; // ex. "Journée 25", "Finale" (si la source le fournit)
  hasDetails: boolean; // false : seulement le score (pas de temps forts, compositions, stats)
  home: MatchTeam;
  away: MatchTeam;
  halfTime: { home: number; away: number } | null;
  events: TimelineEvent[];
  lineups: { home: Lineup; away: Lineup };
  stats: StatRow[];
};

export type MatchSummary = {
  id: string;
  date: string; // ISO UTC, ex. "2024-03-16T20:00Z"
  state: "pre" | "in" | "post";
  detail: string; // ex. "FT"
  venue: string;
  round: string | null; // ex. "Journée 25", "Finale" (si la source le fournit)
  home: TeamScore;
  away: TeamScore;
};

type PastTeam = { name: string; score: number; winner: boolean };

// Match déjà joué entre les deux clubs (historique des confrontations).
export type PastMatch = { id: string; date: string; home: PastTeam; away: PastTeam };

export type StandingRow = {
  position: number;
  team: string; // nom API-Sports
  logo: string | null;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  diff: number; // points marqués − points encaissés
  points: number;
};
