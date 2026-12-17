// « Mon XV » : postes, joueurs et équipe enregistrée dans le navigateur.

export type XvPlayer = {
  id: string;
  name: string;
  club: string; // nom ESPN
  numbers: number[]; // numéros portés en tant que titulaire (1 à 15) : ils donnent les postes possibles
  matches: number;
  score: number; // score de saison (barème Rugby Hub, non officiel)
};

export type MyTeam = {
  name: string;
  slots: (string | null)[]; // id du joueur au poste n° index + 1
};

// Placement sur le terrain : grille de 20 colonnes, une rangée par ligne de la maquette.
export type Slot = { number: number; label: string; accepts: number[]; row: number; start: number; span: number };

export const SLOTS: Slot[] = [
  { number: 1, label: "Pilier", accepts: [1, 3], row: 1, start: 4, span: 4 },
  { number: 2, label: "Talonneur", accepts: [2], row: 1, start: 9, span: 4 },
  { number: 3, label: "Pilier", accepts: [1, 3], row: 1, start: 14, span: 4 },
  { number: 4, label: "2e ligne", accepts: [4, 5], row: 2, start: 5, span: 6 },
  { number: 5, label: "2e ligne", accepts: [4, 5], row: 2, start: 11, span: 6 },
  { number: 6, label: "3e ligne", accepts: [6, 7], row: 3, start: 2, span: 6 },
  { number: 7, label: "3e ligne", accepts: [6, 7], row: 3, start: 14, span: 6 },
  { number: 8, label: "N°8", accepts: [8], row: 3, start: 8, span: 6 },
  { number: 9, label: "Mêlée", accepts: [9], row: 4, start: 5, span: 6 },
  { number: 10, label: "Ouverture", accepts: [10], row: 4, start: 11, span: 6 },
  { number: 11, label: "Ailier", accepts: [11, 14], row: 5, start: 1, span: 5 },
  { number: 12, label: "Centre", accepts: [12, 13], row: 5, start: 6, span: 5 },
  { number: 13, label: "Centre", accepts: [12, 13], row: 5, start: 11, span: 5 },
  { number: 14, label: "Ailier", accepts: [11, 14], row: 5, start: 16, span: 5 },
  { number: 15, label: "Arrière", accepts: [15], row: 6, start: 8, span: 6 },
];

export const canPlay = (player: XvPlayer, slot: Slot) => player.numbers.some((n) => slot.accepts.includes(n));

export const lastName = (name: string) => name.split(" ").slice(1).join(" ") || name;

// Pour la recherche : sans accents ni majuscules
export const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

// Composition de départ : celle de la maquette
const DEFAULT_NAMES = [
  "Cyril Baille", "Julien Marchand", "Uini Atonio", "Thibaud Flament", "Emmanuel Meafou",
  "Francois Cros", "Charles Ollivon", "Gregory Alldritt", "Antoine Dupont", "Romain Ntamack",
  "Louis Bielle-Biarrey", "Gael Fickou", "Nicolas Depoortere", "Damian Penaud", "Thomas Ramos",
];

export function defaultTeam(players: XvPlayer[]): MyTeam {
  return { name: "Mon équipe", slots: DEFAULT_NAMES.map((n) => players.find((p) => p.name === n)?.id ?? null) };
}

// Relit l'équipe enregistrée en vérifiant tout : le stockage du navigateur peut contenir n'importe quoi.
export function parseTeam(raw: string | null, players: XvPlayer[]): MyTeam {
  if (raw === null) return defaultTeam(players);
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return defaultTeam(players);
    const { name, slots } = data as { name?: unknown; slots?: unknown };
    if (typeof name !== "string" || !Array.isArray(slots)) return defaultTeam(players);
    const byId = new Map(players.map((p) => [p.id, p]));
    const used = new Set<string>();
    return {
      name: name.slice(0, 30),
      slots: SLOTS.map((slot, i) => {
        const id: unknown = slots[i];
        const player = typeof id === "string" ? byId.get(id) : undefined;
        if (!player || used.has(player.id) || !canPlay(player, slot)) return null;
        used.add(player.id);
        return player.id;
      }),
    };
  } catch {
    return defaultTeam(players);
  }
}
