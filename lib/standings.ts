// Championnats affichés sur la page Classement (identifiants API-Sports).
export const CHAMPIONSHIPS = [
  { slug: "top14", id: "16", name: "Top 14" },
  { slug: "prod2", id: "17", name: "Pro D2" },
] as const;

export const parseChampionship = (slug: string | undefined) =>
  CHAMPIONSHIPS.find((c) => c.slug === slug) ?? CHAMPIONSHIPS[0];

export type Zone = "qualified" | "playoff" | "relegation";

export const ZONES: Record<Zone, { label: string; bar: string; dot: string }> = {
  qualified: { label: "Qualifiés", bar: "border-l-pitch", dot: "bg-pitch" },
  playoff: { label: "Barrage", bar: "border-l-try", dot: "bg-try" },
  relegation: { label: "Relégation", bar: "border-l-relegation", dot: "bg-relegation" },
};

// Même règle en Top 14 et en Pro D2 : 1er–2e qualifiés pour les demi-finales, 3e–6e en barrages,
// avant-dernier en match d'accession (barrage), dernier relégué.
export function zoneOf(position: number, total: number): Zone | null {
  if (position <= 2) return "qualified";
  if (position <= 6) return "playoff";
  if (position === total) return "relegation";
  if (position === total - 1) return "playoff";
  return null;
}

// Nom API-Sports → nom court affiché
const SHORT_NAMES: Record<string, string> = {
  // Top 14
  "Stade Toulousain": "Toulouse",
  "Stade Francais Paris": "Stade Français",
  "Bordeaux Begles": "Bordeaux Bègles",
  "RC Toulonnais": "Toulon",
  "Stade Rochelais": "La Rochelle",
  "Racing 92": "Racing 92",
  "Castres Olympique": "Castres",
  Clermont: "Clermont",
  "Section Paloise": "Pau",
  "USA Perpignan": "Perpignan",
  Lyon: "Lyon",
  "Aviron Bayonnais": "Bayonne",
  Montpellier: "Montpellier",
  "US Oyonnax": "Oyonnax",
  // Pro D2
  "Provence Rugby": "Provence",
  Vannes: "Vannes",
  Beziers: "Béziers",
  "Grenoble FC": "Grenoble",
  "US Dax": "Dax",
  "CA Brive": "Brive",
  Nevers: "Nevers",
  "Mont-de-Marsan": "Mont-de-Marsan",
  Aurillac: "Aurillac",
  Colomiers: "Colomiers",
  Angouleme: "Angoulême",
  "Valence Romans": "Valence Romans",
  Agen: "Agen",
  "Biarritz Olympique": "Biarritz",
  Montauban: "Montauban",
  "Rouen Normandie": "Rouen",
};

export const clubName = (apiName: string) => SHORT_NAMES[apiName] ?? apiName;
