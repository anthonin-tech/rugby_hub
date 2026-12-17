import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LastMeetings from "@/components/match/LastMeetings";
import MatchHeader from "@/components/match/MatchHeader";
import MatchLineups from "@/components/match/MatchLineups";
import MatchStats from "@/components/match/MatchStats";
import MatchTimeline from "@/components/match/MatchTimeline";
import { LEAGUES } from "@/lib/leagues";
import { getLeagueMatchDetail, hasHeadToHead } from "@/lib/matches";

export const metadata: Metadata = {
  title: "Détail du match | Rugby Hub",
  description: "Temps forts, compositions et statistiques d'équipe.",
};

const TABS = [
  { id: "temps-forts", label: "Temps forts" },
  { id: "compositions", label: "Compositions" },
  { id: "stats", label: "Stats d’équipe" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function MatchContent({
  params,
  searchParams,
}: {
  params: PageProps<"/scores/[league]/[match]">["params"];
  searchParams: PageProps<"/scores/[league]/[match]">["searchParams"];
}) {
  const { league: leagueId, match: matchId } = await params;
  const sp = await searchParams;

  // l'identifiant finit dans l'URL d'une API : on n'accepte que nos compétitions et des chiffres
  const league = LEAGUES.find((l) => l.id === leagueId);
  if (!league || !/^\d+$/.test(matchId)) notFound();

  let match = null;
  let failed = false;
  try {
    match = await getLeagueMatchDetail(league, matchId);
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <div className="mx-auto max-w-[1080px] px-4 py-10">
        <h1 className="sr-only">Détail du match</h1>
        <p role="alert" className="text-navy/70">Impossible de charger ce match pour le moment. Réessayez plus tard.</p>
      </div>
    );
  }
  if (!match) notFound();

  const requested = first(sp.onglet);
  const tab: TabId = TABS.find((t) => t.id === requested)?.id ?? "temps-forts";
  const backDay = match.date.slice(0, 10);

  return (
    <>
      <MatchHeader match={match} leagueName={league.name} />

      {match.hasDetails ? (
        <>
          <nav aria-label="Sections du match" className="border-b border-navy/10 bg-white">
            <ul className="mx-auto flex max-w-[1080px] gap-2 overflow-x-auto px-4 sm:gap-8">
              {TABS.map((t) => {
                const active = t.id === tab;
                return (
                  <li key={t.id}>
                    <Link
                      href={`/scores/${league.id}/${match.id}?onglet=${t.id}`}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center border-b-2 px-2 text-sm font-semibold whitespace-nowrap ${
                        active ? "border-pitch text-pitch" : "border-transparent text-navy/60 hover:text-navy"
                      }`}
                    >
                      {t.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="bg-white">
            <div className="mx-auto max-w-[1080px] px-4 py-10 lg:py-14">
              {tab === "temps-forts" && <MatchTimeline match={match} />}
              {tab === "compositions" && <MatchLineups match={match} leagueName={league.name} />}
              {tab === "stats" && <MatchStats match={match} />}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white">
          <p className="mx-auto max-w-[1080px] px-4 py-10 text-center text-navy/60 lg:py-14">
            Les temps forts, les compositions et les statistiques ne sont pas disponibles pour {league.name}.
          </p>
        </div>
      )}

      {hasHeadToHead(league) && (
        <Suspense fallback={<p className="mx-auto max-w-[1080px] px-4 pt-10 text-navy/60">Chargement de l’historique…</p>}>
          <LastMeetings league={league} match={match} />
        </Suspense>
      )}

      <div className="mx-auto max-w-[1080px] px-4 py-8">
        <Link
          href={`/scores?league=${league.id}&day=${backDay}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-navy px-5 text-sm font-bold text-white hover:bg-navy-800"
        >
          <span aria-hidden="true">←</span> Retour aux scores
        </Link>
      </div>
    </>
  );
}

export default function MatchPage({ params, searchParams }: PageProps<"/scores/[league]/[match]">) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-[1080px] px-4 py-10 text-navy/60">Chargement du match…</p>}>
      <MatchContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
