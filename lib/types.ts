export type TeamScore = {
  name: string;
  logo: string | null; // URL du logo ESPN, null s'il n'y en a pas
  score: number | null; // null tant que le match n'a pas commencé
  winner: boolean;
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
