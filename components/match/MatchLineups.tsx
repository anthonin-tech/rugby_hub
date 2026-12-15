"use client";
import { useState } from "react";
import { clubColors, type ClubColors } from "@/lib/club-colors";
import { playerMoves } from "@/lib/player-stats";
import type { Lineup, MatchDetail, MatchTeam, Player } from "@/lib/types";
import Jersey from "./Jersey";
import PlayerStatsDialog, { type SelectedPlayer } from "./PlayerStatsDialog";
import TeamLogo from "./TeamLogo";

const POSITIONS: Record<string, string> = {
  FB: "Arrière", W: "Ailier", C: "Centre", FH: "Ouvreur", SH: "Demi de mêlée",
  P: "Pilier", H: "Talonneur", L: "Deuxième ligne", FL: "Troisième ligne aile", N8: "Troisième ligne centre",
};

function PlayerRow({ p, colors, onSelect }: { p: Player; colors: ClubColors; onSelect: () => void }) {
  const position = POSITIONS[p.position] ?? ""; // « R » (remplaçant) : pas de poste précis
  return (
    <li className="border-b border-navy/10">
      <button
        type="button"
        onClick={onSelect}
        aria-haspopup="dialog"
        className="flex w-full items-center gap-3 px-1 py-1.5 text-left hover:bg-paper focus-visible:outline-2 focus-visible:outline-pitch"
      >
        <Jersey number={p.jersey} colors={colors} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">
            {p.name}
            {p.captain && <abbr title="Capitaine" className="ml-1.5 text-xs font-bold text-pitch no-underline">(C)</abbr>}
          </span>
          {position && <span className="block text-xs text-navy/50">{position}</span>}
        </span>
        {playerMoves(p).map((m) => (
          <span key={m.kind} className={`text-xs ${m.kind === "on" ? "text-pitch" : "text-try"}`} title={m.kind === "on" ? "Entré" : "Sorti"}>
            {m.kind === "on" ? "↑" : "↓"} {m.minute}
          </span>
        ))}
        <span aria-hidden="true" className="text-navy/30">›</span>
        <span className="sr-only">Voir les statistiques</span>
      </button>
    </li>
  );
}

function TeamLineup({ team, lineup, onSelect }: { team: MatchTeam; lineup: Lineup; onSelect: (s: SelectedPlayer) => void }) {
  const colors = clubColors(team.name, team.color);
  const select = (player: Player) => onSelect({ player, team, colors, position: POSITIONS[player.position] ?? "" });

  return (
    <section aria-label={`Composition ${team.name}`}>
      <div className="flex items-center gap-3">
        <TeamLogo team={team} className="size-10" />
        <h3 className="font-display text-2xl font-bold uppercase">{team.name}</h3>
      </div>

      <h4 className="mt-5 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Titulaires</h4>
      <ol className="mt-1 border-t border-navy/10">
        {lineup.starters.map((p) => <PlayerRow key={p.jersey} p={p} colors={colors} onSelect={() => select(p)} />)}
      </ol>

      <h4 className="mt-6 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Remplaçants</h4>
      <ol className="mt-1 border-t border-navy/10">
        {lineup.bench.map((p) => <PlayerRow key={p.jersey} p={p} colors={colors} onSelect={() => select(p)} />)}
      </ol>
    </section>
  );
}

export default function MatchLineups({ match, leagueName }: { match: MatchDetail; leagueName: string }) {
  const [selected, setSelected] = useState<SelectedPlayer | null>(null);
  const { home, away } = match.lineups;

  if (home.starters.length === 0 && away.starters.length === 0) {
    return <p className="text-navy/60">Les compositions ne sont pas disponibles pour ce match.</p>;
  }
  return (
    <>
      <p className="mb-6 text-sm text-navy/60">Cliquez sur un joueur pour voir ses statistiques du match.</p>
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        <TeamLineup team={match.home} lineup={home} onSelect={setSelected} />
        <TeamLineup team={match.away} lineup={away} onSelect={setSelected} />
      </div>
      <PlayerStatsDialog
        selected={selected}
        source={`${leagueName} · ${match.round ?? "Saison 2023–2024"}`}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
