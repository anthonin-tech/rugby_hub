export type ClubColors = { main: string; trim: string };

// La couleur fournie par ESPN est souvent fausse pour un maillot (UBB en bleu, Toulouse en noir…).
// Ces clubs sont corrigés ici, par nom ESPN ; pour les autres on garde la couleur ESPN.
const OVERRIDES: Record<string, { main: string; trim?: string }> = {
  "Stade Toulousain": { main: "#C8102E", trim: "#111111" }, // rouge et noir
  "Bordeaux Begles": { main: "#7B1E3A", trim: "#FFFFFF" }, // UBB : rouge bordeaux
  "Stade Francais Paris": { main: "#E88DB8", trim: "#14213D" }, // rose
  Toulon: { main: "#C92F37", trim: "#111111" },
  "La Rochelle": { main: "#F0C229", trim: "#111111" }, // jaune et noir
  "Racing 92": { main: "#8FCBE6", trim: "#FFFFFF" }, // ciel et blanc
  "Castres Olympique": { main: "#0A5AA6", trim: "#FFFFFF" },
  "Clermont Auvergne": { main: "#FFD100", trim: "#0B2A5B" }, // jaune et bleu
  Pau: { main: "#00703C", trim: "#FFFFFF" }, // vert
  Perpignan: { main: "#C8102E", trim: "#F5B800" }, // sang et or
  Lyon: { main: "#B1121F", trim: "#111111" },
  Bayonne: { main: "#5BB4E5", trim: "#FFFFFF" }, // ciel et blanc
  "Montpellier Herault": { main: "#0B2A5B", trim: "#FFFFFF" },
  Oyonnax: { main: "#A3141B", trim: "#111111" },
  England: { main: "#FFFFFF", trim: "#C8102E" }, // maillot blanc
};

const FALLBACK = "#0E1B2C";

const toRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};

// Éclaircit (amount > 0, vers le blanc) ou assombrit (amount < 0, vers le noir) une couleur.
export function shade(hex: string, amount: number): string {
  const target = amount < 0 ? 0 : 255;
  const k = Math.abs(amount);
  const [r, g, b] = toRgb(hex).map((c) => Math.round(c + (target - c) * k));
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

// Luminance perçue (0 = noir, 1 = blanc)
function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

// Couleur du numéro lisible sur le maillot
export const numberColor = (main: string) => (luminance(main) > 0.6 ? "#0E1B2C" : "#FFFFFF");

export function clubColors(teamName: string, espnColor: string | null): ClubColors {
  const o = OVERRIDES[teamName];
  const main = o?.main ?? (espnColor && /^#[0-9a-f]{6}$/i.test(espnColor) ? espnColor : FALLBACK);
  // sans liseré défini : même teinte, un peu plus sombre (ou plus claire si la couleur est très sombre)
  const trim = o?.trim ?? (luminance(main) < 0.15 ? shade(main, 0.35) : shade(main, -0.3));
  return { main, trim };
}
