import type { MatchDetail, StatRow } from "@/lib/types";
import TeamLogo from "./TeamLogo";

const show = (v: number, percent: boolean) => (percent ? `${Math.round(v * 100)} %` : String(Math.round(v)));

function Row({ s }: { s: StatRow }) {
  const total = s.home + s.away;
  const homeShare = total > 0 ? (s.home / total) * 100 : 50;
  return (
    <li className="py-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="w-16 text-lg font-bold tabular-nums">{show(s.home, s.percent)}</span>
        <span className="text-center text-xs tracking-wider text-navy/60 uppercase">{s.label}</span>
        <span className="w-16 text-right text-lg font-bold tabular-nums">{show(s.away, s.percent)}</span>
      </div>
      {/* barre de répartition domicile / extérieur */}
      <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-navy/10" aria-hidden="true">
        {total > 0 && (
          <>
            <div className="bg-pitch" style={{ width: `${homeShare}%` }} />
            <div className="bg-try" style={{ width: `${100 - homeShare}%` }} />
          </>
        )}
      </div>
    </li>
  );
}

export default function MatchStats({ match }: { match: MatchDetail }) {
  if (match.stats.length === 0) {
    return <p className="text-navy/60">Les statistiques ne sont pas disponibles pour ce match.</p>;
  }
  return (
    <div className="mx-auto max-w-[650px]">
      <h2 className="sr-only">Statistiques d’équipe</h2>
      <div className="flex items-center justify-between border-b border-navy/10 pb-3">
        <div className="flex items-center gap-3">
          <TeamLogo team={match.home} className="size-9" />
          <span className="font-display text-xl font-bold uppercase">{match.home.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-bold uppercase">{match.away.name}</span>
          <TeamLogo team={match.away} className="size-9" />
        </div>
      </div>
      <ul className="divide-y divide-navy/10">
        {match.stats.map((s) => <Row key={s.key} s={s} />)}
      </ul>
    </div>
  );
}
