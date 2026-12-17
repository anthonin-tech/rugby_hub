import Image from "next/image";
import { logoImage } from "@/lib/club-logos";
import type { MatchDetail, MatchTeam } from "@/lib/types";

const STATE_LABEL = { pre: "À venir", in: "En cours", post: "Terminé" } as const;

function HeaderTeam({ team, role }: { team: MatchTeam; role: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 text-center sm:gap-3">
      <span className="flex size-14 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white sm:size-20">
        {team.logo ? (
          <Image src={team.logo} alt="" width={logoImage(team.logo, 96).width} height={logoImage(team.logo, 96).height} className={`size-full p-1 ${logoImage(team.logo, 96).fit}`} />
        ) : (
          <span aria-hidden="true" className="font-display text-lg font-bold text-navy/60">{team.name.slice(0, 3).toUpperCase()}</span>
        )}
      </span>
      <h2 className="font-display text-xl leading-tight font-bold uppercase sm:text-4xl">{team.name}</h2>
      <p className="text-[10px] tracking-widest text-white/60 uppercase">{role}</p>
    </div>
  );
}

export default function MatchHeader({ match, leagueName }: { match: MatchDetail; leagueName: string }) {
  const started = match.home.score !== null && match.away.score !== null;
  const when = new Date(match.date);
  const day = when.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
  const time = when.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* grand cercle décoratif du terrain */}
      <div aria-hidden="true" className="absolute -top-80 left-1/2 size-[36rem] -translate-x-1/2 rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-[1080px] px-4 py-8 sm:py-10">
        <h1 className="sr-only">{match.home.name} contre {match.away.name}</h1>
        <p className="text-center text-[11px] font-bold tracking-[0.2em] text-pitch-light uppercase">
          {leagueName} · {match.round ?? "Saison 2023–2024"}
        </p>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:gap-8">
          <HeaderTeam team={match.home} role="Domicile" />

          <div className="text-center">
            <p className="font-display text-6xl leading-none font-bold sm:text-8xl"
               aria-label={started ? `${match.home.score} à ${match.away.score}` : "Match à venir"}>
              {started ? (
                <>{match.home.score}<span className="mx-2 text-white/30 sm:mx-4">–</span>{match.away.score}</>
              ) : (
                time
              )}
            </p>
            <p className="mt-3 inline-block rounded-sm border border-pitch-light px-2.5 py-1 text-[10px] font-bold tracking-widest text-pitch-light uppercase">
              {STATE_LABEL[match.state]}
            </p>
            {match.halfTime && (
              <p className="mt-2 text-xs text-white/60">MT : {match.halfTime.home} — {match.halfTime.away}</p>
            )}
          </div>

          <HeaderTeam team={match.away} role="Extérieur" />
        </div>

        <p className="mt-6 text-center text-xs text-white/60">
          {day} · {time}{match.venue ? ` · ${match.venue}` : ""}
        </p>
      </div>
    </section>
  );
}
