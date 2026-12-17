import { getLeagueLastMeetings } from "@/lib/matches";
import type { League } from "@/lib/leagues";
import type { MatchDetail, PastMatch } from "@/lib/types";

const fmt = (date: string) =>
  new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Paris" });

// Le vainqueur est en gras (et annoncé aux lecteurs d'écran) : la couleur n'est pas le seul repère.
function TeamName({ team, className }: { team: PastMatch["home"]; className: string }) {
  return (
    <span className={`min-w-0 break-words ${team.winner ? "font-bold" : "text-navy/70"} ${className}`}>
      {team.name}
      {team.winner && <span className="sr-only"> (vainqueur)</span>}
    </span>
  );
}

export default async function LastMeetings({ league, match }: { league: League; match: MatchDetail }) {
  let meetings: PastMatch[] = [];
  let failed = false;
  try {
    meetings = await getLeagueLastMeetings(league, match);
  } catch {
    failed = true;
  }

  const wins = (name: string) =>
    meetings.filter((m) => (m.home.winner && m.home.name === name) || (m.away.winner && m.away.name === name)).length;
  const draws = meetings.filter((m) => !m.home.winner && !m.away.winner).length;

  return (
    <section aria-labelledby="titre-confrontations" className="mx-auto max-w-[1080px] px-4 pt-10">
      <h2 id="titre-confrontations" className="font-display text-2xl font-bold uppercase sm:text-3xl">
        Dernières confrontations
      </h2>

      {failed ? (
        <p role="alert" className="mt-4 text-navy/70">Impossible de charger l’historique pour le moment. Réessayez plus tard.</p>
      ) : meetings.length === 0 ? (
        <p className="mt-4 text-navy/70">Aucune confrontation antérieure trouvée entre ces deux clubs.</p>
      ) : (
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_16rem] lg:items-start">
          <ol className="space-y-3 sm:space-y-0 sm:divide-y sm:divide-navy/10 sm:border sm:border-navy/10 sm:bg-white">
            {meetings.map((m) => (
              <li key={m.id} className="border border-navy/10 bg-white p-4 sm:flex sm:items-center sm:gap-4 sm:border-0">
                <time dateTime={m.date} className="block text-center text-xs text-navy/60 sm:w-28 sm:shrink-0 sm:text-left">
                  {fmt(m.date)}
                </time>
                <p className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm sm:mt-0 sm:flex-1">
                  <TeamName team={m.home} className="text-right" />
                  <span className="font-display text-xl font-bold whitespace-nowrap">
                    {m.home.score} – {m.away.score}
                  </span>
                  <TeamName team={m.away} className="text-left" />
                </p>
              </li>
            ))}
          </ol>

          {/* bilan : grand écran seulement, à côté de la liste */}
          <aside aria-label="Bilan des confrontations" className="hidden bg-navy p-5 text-white lg:block">
            <p className="text-[11px] font-bold tracking-[0.15em] text-pitch-light uppercase">
              Bilan sur {meetings.length} match{meetings.length > 1 ? "s" : ""}
            </p>
            <dl className="mt-3 space-y-2 text-sm">
              {[
                [`Victoires ${match.home.name}`, wins(match.home.name)],
                [`Victoires ${match.away.name}`, wins(match.away.name)],
                ["Nuls", draws],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-white/70">{label}</dt>
                  <dd className="font-display text-2xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      )}
    </section>
  );
}
