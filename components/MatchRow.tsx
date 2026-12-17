import Image from "next/image";
import Link from "next/link";
import { logoImage } from "@/lib/club-logos";
import type { MatchSummary, TeamScore } from "@/lib/types";

const LABEL = { pre: "À venir", in: "En cours", post: "Terminé" } as const;

function Logo({ team }: { team: TeamScore }) {
  if (team.logo) {
    // alt vide : le nom de l'équipe est écrit juste à côté
    const { fit, ...image } = logoImage(team.logo, 48);
    return <Image {...image} alt="" className={`size-10 shrink-0 sm:size-12 ${fit}`} />;
  }
  // secours : pastille avec les initiales
  return (
    <span aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy/10 font-display text-sm font-bold text-navy/60 sm:size-12">
      {team.name.slice(0, 3).toUpperCase()}
    </span>
  );
}

function Team({ team, side }: { team: TeamScore; side: "home" | "away" }) {
  const isHome = side === "home";
  return (
    <div className={`flex min-w-0 flex-col items-center gap-2 text-center sm:gap-4 ${isHome ? "sm:flex-row-reverse sm:text-right" : "sm:flex-row sm:text-left"}`}>
      <Logo team={team} />
      <p className={`font-display text-base leading-tight uppercase sm:text-2xl ${team.winner ? "font-bold" : "font-semibold text-navy/70"}`}>
        {team.name}
      </p>
    </div>
  );
}

export default function MatchRow({ m, leagueId }: { m: MatchSummary; leagueId: string }) {
  const started = m.home.score !== null && m.away.score !== null;
  const kickoff = new Date(m.date).toLocaleTimeString("fr-FR", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris",
  });

  return (
    <li className="relative border border-navy/10 bg-white p-4 focus-within:outline-2 focus-within:outline-pitch hover:border-navy/30">
      <p className="mb-3 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase">
        <span className={m.state === "in" ? "text-try" : "text-navy/50"}>{LABEL[m.state]}</span>
        {m.round ? (
          <span className="text-navy/50">{m.round}</span>
        ) : (
          m.state !== "pre" && m.detail && <span className="text-navy/50">{m.detail}</span>
        )}
      </p>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-6">
        <Team team={m.home} side="home" />
        <p className="min-w-16 text-center font-display text-2xl font-bold sm:min-w-20 sm:text-4xl"
           aria-label={started ? `${m.home.score} à ${m.away.score}` : `Coup d'envoi à ${kickoff}`}>
          {started ? <>{m.home.score} <span className="text-navy/30">–</span> {m.away.score}</> : kickoff}
        </p>
        <Team team={m.away} side="away" />
      </div>

      <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-navy/50">
        {m.venue && <span>{m.venue}</span>}
        {/* lien étendu : toute la carte est cliquable */}
        <Link href={`/scores/${leagueId}/${m.id}`} className="font-bold text-pitch after:absolute after:inset-0 focus:outline-none">
          Voir le match ›<span className="sr-only"> : {m.home.name} contre {m.away.name}</span>
        </Link>
      </p>
    </li>
  );
}
