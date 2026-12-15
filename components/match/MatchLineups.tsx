import type { Lineup, MatchDetail, MatchTeam, Player } from "@/lib/types";
import TeamLogo from "./TeamLogo";

const POSITIONS: Record<string, string> = {
  FB: "Arrière", W: "Ailier", C: "Centre", FH: "Ouvreur", SH: "Demi de mêlée",
  P: "Pilier", H: "Talonneur", L: "Deuxième ligne", FL: "Troisième ligne aile", N8: "Numéro 8",
};

function PlayerRow({ p }: { p: Player }) {
  const position = POSITIONS[p.position] ?? ""; // « R » (remplaçant) : pas de poste précis
  return (
    <li className="flex items-center gap-3 border-b border-navy/10 py-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-white">
        {p.jersey}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">
          {p.name}
          {p.captain && <abbr title="Capitaine" className="ml-1.5 text-xs font-bold text-pitch no-underline">(C)</abbr>}
        </span>
        {position && <span className="block text-xs text-navy/50">{position}</span>}
      </span>
      {p.off && <span className="text-xs text-try" title="Sorti">↓ {p.off}</span>}
      {p.on && <span className="text-xs text-pitch" title="Entré">↑ {p.on}</span>}
    </li>
  );
}

function TeamLineup({ team, lineup }: { team: MatchTeam; lineup: Lineup }) {
  return (
    <section aria-label={`Composition ${team.name}`}>
      <div className="flex items-center gap-3">
        <TeamLogo team={team} className="size-10" />
        <h3 className="font-display text-2xl font-bold uppercase">{team.name}</h3>
      </div>

      <h4 className="mt-5 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Titulaires</h4>
      <ol className="mt-1 border-t border-navy/10">{lineup.starters.map((p) => <PlayerRow key={p.jersey} p={p} />)}</ol>

      <h4 className="mt-6 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Remplaçants</h4>
      <ol className="mt-1 border-t border-navy/10">{lineup.bench.map((p) => <PlayerRow key={p.jersey} p={p} />)}</ol>
    </section>
  );
}

export default function MatchLineups({ match }: { match: MatchDetail }) {
  const { home, away } = match.lineups;
  if (home.starters.length === 0 && away.starters.length === 0) {
    return <p className="text-navy/60">Les compositions ne sont pas disponibles pour ce match.</p>;
  }
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-12">
      <TeamLineup team={match.home} lineup={home} />
      <TeamLineup team={match.away} lineup={away} />
    </div>
  );
}
