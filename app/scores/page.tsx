import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import DaySelect from "@/components/DaySelect";
import MatchRow from "@/components/MatchRow";
import { LEAGUES, parseDay, parseLeague } from "@/lib/leagues";
import { getLeagueDays, getLeagueMatches } from "@/lib/matches";
import type { MatchSummary } from "@/lib/types";

export const metadata: Metadata = {
  title: "Scores | Rugby Hub",
  description: "Les résultats des matchs, par compétition et par jour de match.",
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const href = (league: string, day?: string) => `/scores?league=${league}${day ? `&day=${day}` : ""}`;
const fmt = (day: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("fr-FR", { ...opts, timeZone: "UTC" });

const chip = "inline-flex min-h-11 items-center rounded-sm border px-4 text-xs font-bold";
const chipIdle = "border-navy/15 bg-white text-navy/70 hover:border-navy/40";

async function ScoresContent({ searchParams }: { searchParams: PageProps<"/scores">["searchParams"] }) {
  const sp = await searchParams;
  const league = parseLeague(first(sp.league));

  const leagueNav = () => (
    <nav aria-label="Compétitions" className="mt-6 flex flex-wrap gap-2">
      {LEAGUES.map((l) => (
        <Link key={l.id} href={href(l.id)} aria-current={l.id === league.id ? "page" : undefined}
          className={`${chip} ${l.id === league.id ? "border-navy bg-navy text-white" : chipIdle}`}>
          {l.name}
        </Link>
      ))}
    </nav>
  );

  // 1. Les jours où il y a des matchs (seuls jours sélectionnables)
  let days: string[] = [];
  try {
    days = await getLeagueDays(league);
  } catch {
    return (
      <>
        {leagueNav()}
        <p role="alert" className="mt-8 text-navy/70">Impossible de charger le calendrier pour le moment. Réessayez plus tard.</p>
      </>
    );
  }
  if (days.length === 0) {
    return (
      <>
        {leagueNav()}
        <p className="mt-8 text-navy/60">Aucun match trouvé pour cette compétition sur la saison 2023–2024.</p>
      </>
    );
  }

  // 2. Le jour demandé, s'il a des matchs ; sinon le jour par défaut de la compétition
  const requested = parseDay(first(sp.day));
  const day =
    requested && days.includes(requested)
      ? requested
      : days.includes(league.defaultDay)
        ? league.defaultDay
        : days[days.length - 1];
  const idx = days.indexOf(day);
  const prev = days[idx - 1];
  const next = days[idx + 1];

  // regroupement des jours par mois pour le menu déroulant
  const byMonth = days.reduce<Record<string, string[]>>((acc, d) => {
    (acc[d.slice(0, 7)] ??= []).push(d);
    return acc;
  }, {});

  const groups = Object.entries(byMonth).map(([month, list]) => ({
    label: fmt(`${month}-01`, { month: "long", year: "numeric" }),
    days: list.map((d) => ({ value: d, label: fmt(d, { weekday: "short", day: "numeric", month: "long" }) })),
  }));

  // 3. Les matchs du jour
  let matches: MatchSummary[] | null = null;
  try {
    matches = await getLeagueMatches(league, day);
  } catch {
    matches = null;
  }

  return (
    <>
      {leagueNav()}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {prev ? (
          <Link href={href(league.id, prev)} className={`${chip} ${chipIdle}`}>← Match précédent</Link>
        ) : (
          <span aria-disabled="true" className={`${chip} border-navy/10 bg-white/50 text-navy/30`}>← Match précédent</span>
        )}

        {/* key : le menu repart du bon jour quand on change de compétition ou de jour (boutons précédent/suivant) */}
        <DaySelect key={`${league.id}-${day}`} leagueId={league.id} day={day} groups={groups} />

        {next ? (
          <Link href={href(league.id, next)} className={`${chip} ${chipIdle}`}>Match suivant →</Link>
        ) : (
          <span aria-disabled="true" className={`${chip} border-navy/10 bg-white/50 text-navy/30`}>Match suivant →</span>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-sm font-bold tracking-wide text-navy/70 capitalize">
        {league.name} · {fmt(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </h2>

      {matches === null ? (
        <p role="alert" className="text-navy/70">Impossible de charger les scores pour le moment. Réessayez plus tard.</p>
      ) : matches.length === 0 ? (
        <p className="text-navy/60">Aucun match ce jour-là.</p>
      ) : (
        <ul className="space-y-3">{matches.map((m) => <MatchRow key={m.id} m={m} leagueId={league.id} />)}</ul>
      )}
    </>
  );
}

export default function ScoresPage({ searchParams }: PageProps<"/scores">) {
  return (
    <div className="mx-auto max-w-[1080px] px-4 py-10 lg:py-16">
      <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Résultats · Saison 2023–2024</p>
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Scores</h1>

      <Suspense fallback={<p className="mt-8 text-navy/60">Chargement des scores…</p>}>
        <ScoresContent searchParams={searchParams} />
      </Suspense>

      <div className="mt-12 border-t border-navy/15 pt-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-navy px-5 text-sm font-bold text-white hover:bg-navy-800">
          <span aria-hidden="true">←</span> Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
