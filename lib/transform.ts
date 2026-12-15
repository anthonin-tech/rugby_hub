import type { MatchSummary, TeamScore } from "./types";

type EspnCompetitor = {
  homeAway?: "home" | "away";
  score?: string;
  winner?: boolean;
  team: { displayName: string; logo?: string };
};

type EspnEvent = {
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
    logo: c.team.logo || null,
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
