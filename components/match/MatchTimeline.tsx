import type { EventKind, MatchDetail, TimelineEvent } from "@/lib/types";

const KIND_LABEL: Record<EventKind, string> = {
  try: "Essai",
  conversion: "Transformation",
  penalty: "Pénalité",
  drop: "Drop",
  yellow: "Carton jaune",
  red: "Carton rouge",
};

const PERIOD_LABEL = (p: number) => (p === 1 ? "1re mi-temps" : p === 2 ? "2e mi-temps" : "Prolongation");

function Dot({ kind }: { kind: EventKind }) {
  if (kind === "yellow") return <span className="relative size-2.5 bg-yellow-400" aria-hidden="true" />;
  if (kind === "red") return <span className="relative size-2.5 bg-red-600" aria-hidden="true" />;
  return <span className="relative size-2.5 rounded-full bg-white ring-2 ring-pitch" aria-hidden="true" />;
}

function Row({ e }: { e: TimelineEvent }) {
  return (
    <li className="grid grid-cols-[3rem_1.5rem_1fr_auto] items-center gap-x-2 border-b border-navy/10 sm:grid-cols-[4rem_2rem_1fr_auto]">
      <span className="py-3 font-display text-lg font-bold">{e.minute}</span>
      <span className="relative flex items-center justify-center self-stretch">
        <span aria-hidden="true" className="absolute inset-y-0 w-px bg-navy/15" />
        <Dot kind={e.kind} />
      </span>
      <div className="py-3">
        <p className="text-[10px] tracking-wider text-navy/60 uppercase">
          {KIND_LABEL[e.kind]} · {e.teamName}
        </p>
        <p className="text-sm font-bold">{e.player || "—"}</p>
      </div>
      <span className="py-3 pl-2 text-sm font-bold tabular-nums">{e.homeScore}—{e.awayScore}</span>
    </li>
  );
}

export default function MatchTimeline({ match }: { match: MatchDetail }) {
  if (match.events.length === 0) {
    return <p className="text-navy/60">Aucun temps fort disponible pour ce match.</p>;
  }

  const periods = [...new Set(match.events.map((e) => e.period))].sort((a, b) => a - b);

  return (
    <div className="mx-auto max-w-[650px]">
      <h2 className="font-display text-3xl font-bold uppercase">Fil du match</h2>
      {periods.map((p) => (
        <section key={p} aria-label={PERIOD_LABEL(p)} className="mt-4">
          <h3 className="text-right text-xs tracking-wider text-navy/50 uppercase">{PERIOD_LABEL(p)}</h3>
          <ol className="mt-2 border-t border-navy/10">
            {match.events.filter((e) => e.period === p).map((e, i) => <Row key={i} e={e} />)}
          </ol>
        </section>
      ))}
    </div>
  );
}
