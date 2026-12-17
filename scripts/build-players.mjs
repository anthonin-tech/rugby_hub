// Génère lib/data/players-top14.json à partir des compositions ESPN de la saison 2023-2024.
// La saison est terminée : on le lance une fois (node scripts/build-players.mjs), pas à chaque visite.
import { writeFileSync } from "node:fs";

const BASE = "https://site.api.espn.com/apis/site/v2/sports/rugby/270559";
const MONTHS = [
  "202308", "202309", "202310", "202311", "202312", "202401",
  "202402", "202403", "202404", "202405", "202406", "202407",
];

async function json(url, tries = 3) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`ESPN ${res.status} ${url}`);
    return await res.json();
  } catch (error) {
    if (tries <= 1) throw error;
    return json(url, tries - 1);
  }
}

const ids = new Set();
for (const month of MONTHS) {
  const data = await json(`${BASE}/scoreboard?dates=${month}&limit=1000`);
  for (const event of data.events ?? []) ids.add(event.id);
}

const players = new Map();
const queue = [...ids];
let withLineups = 0;

async function worker() {
  for (let id = queue.pop(); id; id = queue.pop()) {
    const data = await json(`${BASE}/summary?event=${id}`);
    if (data.rosters?.some((r) => r.roster?.length)) withLineups++;
    for (const side of data.rosters ?? []) {
      for (const entry of side.roster ?? []) {
        const playerId = entry.athlete?.id;
        if (!playerId) continue;
        const p = players.get(playerId) ?? { id: playerId, name: entry.athlete.displayName, clubs: {}, numbers: {}, matches: 0, raw: 0 };
        const stats = Object.fromEntries((entry.stats ?? []).map((s) => [s.name, s.value]));
        const number = Number(entry.jersey);
        p.clubs[side.team.displayName] = (p.clubs[side.team.displayName] ?? 0) + 1;
        if (number >= 1 && number <= 15) p.numbers[number] = (p.numbers[number] ?? 0) + 1; // titulaire à ce numéro
        p.matches++;
        // Barème Rugby Hub (non officiel) : points + plaquages + 1 par 10 m + 5 par franchissement
        p.raw += (stats.points ?? 0) + (stats.tackles ?? 0) + (stats.metres ?? 0) / 10 + 5 * (stats.cleanBreaks ?? 0);
        players.set(playerId, p);
      }
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const result = [...players.values()]
  .filter((p) => Object.keys(p.numbers).length > 0) // au moins une titularisation : on connaît son poste
  .map((p) => ({
    id: p.id,
    name: p.name,
    club: Object.entries(p.clubs).sort((a, b) => b[1] - a[1])[0][0],
    numbers: Object.keys(p.numbers).map(Number).sort((a, b) => a - b),
    matches: p.matches,
    score: Math.round(p.raw),
  }))
  .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "fr"));

writeFileSync(new URL("../lib/data/players-top14.json", import.meta.url), `${JSON.stringify(result)}\n`);
console.log(`${ids.size} matchs, ${withLineups} avec compositions, ${result.length} joueurs, ${new Set(result.map((p) => p.club)).size} clubs`);
