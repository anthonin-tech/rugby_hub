// source : "espn" (scores + temps forts, compositions, stats) ou "apisports" (scores seulement).
// roundsFrom : identifiant API-Sports de la même compétition, pour récupérer la journée (ESPN ne la fournit pas).
// defaultDay : un jour de match vérifié dans l'archive 2023-2024, affiché quand on change de compétition.
export const LEAGUES = [
  { id: "180659", name: "Six Nations", source: "espn", roundsFrom: null, defaultDay: "2024-03-16" },
  { id: "270559", name: "Top 14", source: "espn", roundsFrom: "16", defaultDay: "2024-06-28" },
  { id: "17", name: "Pro D2", source: "apisports", roundsFrom: null, defaultDay: "2024-06-08" },
  { id: "271937", name: "Champions Cup", source: "espn", roundsFrom: null, defaultDay: "2024-05-25" },
  { id: "164205", name: "Coupe du monde", source: "espn", roundsFrom: null, defaultDay: "2023-10-28" },
] as const;

export type League = (typeof LEAGUES)[number];

export const DEFAULT_LEAGUE: League = LEAGUES[0];

// Saison d'archive affichée sur le site : 2023-2024.
export const SEASON_START = "2023-08-01";
export const SEASON_END = "2024-07-31";
// Mois interrogés (AAAAMM) : l'API ESPN ne sait pas lister une plage de dates.
export const SEASON_MONTHS = [
  "202308", "202309", "202310", "202311", "202312", "202401",
  "202402", "202403", "202404", "202405", "202406", "202407",
] as const;

// Liste blanche : l'identifiant finit dans l'URL d'une API, on n'accepte que les nôtres.
export function parseLeague(value?: string): League {
  return LEAGUES.find((l) => l.id === value) ?? DEFAULT_LEAGUE;
}

// Renvoie le jour s'il a un format valide, sinon undefined.
// Savoir s'il y a des matchs ce jour-là se vérifie ensuite avec la liste des jours.
export function parseDay(value?: string): string | undefined {
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(`${value}T00:00:00Z`);
    if (!Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value) return value;
  }
  return undefined;
}

export const toEspnDay = (day: string) => day.replaceAll("-", ""); // AAAAMMJJ
