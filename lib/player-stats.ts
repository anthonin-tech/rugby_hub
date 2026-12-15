type Def = { key: string; label: string; unit?: string; percent?: boolean };

// Les 10 stats toujours affichées en tête du panneau (zéro compris), comme sur la maquette.
export const CORE_STATS: Def[] = [
  { key: "points", label: "Points" },
  { key: "tries", label: "Essais" },
  { key: "metres", label: "Mètres parcourus", unit: " m" },
  { key: "runs", label: "Courses" },
  { key: "tackles", label: "Plaquages" },
  { key: "missedTackles", label: "Plaquages manqués" },
  { key: "passes", label: "Passes" },
  { key: "cleanBreaks", label: "Franchissements" },
  { key: "offload", label: "Offloads" },
  { key: "penaltiesConceded", label: "Pénalités concédées" },
];

// Autres stats ESPN, affichées seulement si elles ne sont pas nulles.
const EXTRA_STATS: Def[] = [
  { key: "tryAssists", label: "Passes décisives" },
  { key: "defendersBeaten", label: "Défenseurs battus" },
  { key: "lineoutsWon", label: "Touches gagnées" },
  { key: "totalLineouts", label: "Touches jouées" },
  { key: "maulsWon", label: "Mauls gagnés" },
  { key: "rucksWon", label: "Rucks gagnés" },
  { key: "conversionGoals", label: "Transformations" },
  { key: "penaltyGoals", label: "Pénalités réussies" },
  { key: "dropGoalsConverted", label: "Drops" },
  { key: "kicksFromHand", label: "Coups de pied de volée" },
  { key: "kickPercentSuccess", label: "Réussite au pied", percent: true },
  { key: "totalFreeKicksConceded", label: "Coups francs concédés" },
  { key: "turnoversConceded", label: "Turnovers concédés" },
  { key: "turnoverKnockOn", label: "En-avants" },
  { key: "yellowCards", label: "Cartons jaunes" },
  { key: "redCards", label: "Cartons rouges" },
];

export type StatItem = { key: string; label: string; value: string };

const format = (d: Def, v: number) => (d.percent ? `${Math.round(v * 100)} %` : `${Math.round(v)}${d.unit ?? ""}`);

export const coreStatItems = (stats: Record<string, number>): StatItem[] =>
  CORE_STATS.map((d) => ({ key: d.key, label: d.label, value: format(d, stats[d.key] ?? 0) }));

export const extraStatItems = (stats: Record<string, number>): StatItem[] =>
  EXTRA_STATS.filter((d) => stats[d.key]).map((d) => ({ key: d.key, label: d.label, value: format(d, stats[d.key]) }));

// Initiales pour la pastille : « Nolann Le Garrec » -> « NLG » (3 lettres maximum)
export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase();

// ---------------------------------------------------------------------------
// Indice de performance (0 à 10)
// ESPN ne fournit PAS de note : celle-ci est calculée par Rugby Hub, de façon simple et indicative.
// On part de 5, on ajoute les actions utiles (essais, franchissements, plaquages…) et on retire les
// fautes (pénalités, en-avants, cartons). Les poids sont des choix éditoriaux, faciles à ajuster ici.
// ---------------------------------------------------------------------------
const WEIGHTS: Record<string, number> = {
  tries: 0.9,
  tryAssists: 0.5,
  cleanBreaks: 0.3,
  defendersBeaten: 0.15,
  offload: 0.15,
  tackles: 0.08,
  lineoutsWon: 0.15,
  maulsWon: 0.1,
  rucksWon: 0.03,
  conversionGoals: 0.2,
  penaltyGoals: 0.4,
  dropGoalsConverted: 0.6,
  metres: 0.005, // par mètre
  missedTackles: -0.25,
  penaltiesConceded: -0.35,
  turnoverKnockOn: -0.25,
  turnoversConceded: -0.1,
  yellowCards: -1.2,
  redCards: -3,
};

// null si le joueur a trop peu joué pour que la note ait un sens.
export function playerRating(stats: Record<string, number>): number | null {
  const activity = (stats.tackles ?? 0) + (stats.runs ?? 0) + (stats.passes ?? 0) + (stats.rucksWon ?? 0);
  if (activity < 3) return null;
  const sum = Object.entries(WEIGHTS).reduce((acc, [k, w]) => acc + (stats[k] ?? 0) * w, 0);
  return Math.round(Math.min(10, Math.max(0, 5 + sum)) * 10) / 10;
}

// Entrées et sorties d'un joueur, dans l'ordre chronologique (un joueur peut sortir puis revenir, ou entrer puis ressortir).
export function playerMoves(p: { on?: string; off?: string }): { kind: "on" | "off"; minute: string }[] {
  const moves: { kind: "on" | "off"; minute: string }[] = [];
  if (p.on) moves.push({ kind: "on", minute: p.on });
  if (p.off) moves.push({ kind: "off", minute: p.off });
  return moves.sort((a, b) => parseInt(a.minute) - parseInt(b.minute));
}
