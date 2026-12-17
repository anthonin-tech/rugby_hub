// ESPN envoie le drapeau des États-Unis pour Perpignan (confusion avec « USA Perpignan »)
// et aucun logo pour Bayonne : pour ces deux clubs, on prend ceux d'API-Sports.
const FIXED: Record<string, string> = {
  Perpignan: "https://media.api-sports.io/rugby/teams/120.png",
  Bayonne: "https://media.api-sports.io/rugby/teams/95.png",
};

export const clubLogo = (name: string, espnLogo: string | undefined) => FIXED[name] ?? espnLogo ?? null;

// Le logo de Bayonne est une image très large avec des marges vides : on la recadre (sinon le
// blason est minuscule) et on la demande trois fois plus grande (sinon le recadrage la rend floue).
export function logoImage(src: string, size: number) {
  const padded = src.endsWith("/rugby/teams/95.png");
  const side = padded ? size * 3 : size;
  return { src, width: side, height: side, fit: padded ? "object-cover" : "object-contain" };
}
