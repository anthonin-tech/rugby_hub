import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import StandingsTable from "@/components/StandingsTable";
import { getStandings } from "@/lib/apisports";
import { CHAMPIONSHIPS, ZONES, parseChampionship } from "@/lib/standings";
import type { StandingRow } from "@/lib/types";

export const metadata: Metadata = {
  title: "Classement | Rugby Hub",
  description: "Le classement final du Top 14 et de la Pro D2, saison 2023-2024.",
};

async function Standings({ searchParams }: { searchParams: PageProps<"/classement">["searchParams"] }) {
  const { championnat } = await searchParams;
  const current = parseChampionship(Array.isArray(championnat) ? championnat[0] : championnat);

  let rows: StandingRow[] = [];
  try {
    rows = await getStandings(current.id);
  } catch {
    rows = [];
  }

  return (
    <>
      <nav aria-label="Championnats" className="mt-10 grid w-full max-w-[490px] grid-cols-2 rounded-lg bg-navy/5 p-1.5">
        {CHAMPIONSHIPS.map((c) => (
          <Link
            key={c.slug}
            href={`/classement?championnat=${c.slug}`}
            aria-current={c.slug === current.slug ? "page" : undefined}
            className={`flex min-h-12 items-center justify-center rounded-md text-sm font-bold ${
              c.slug === current.slug ? "bg-white text-pitch shadow-sm" : "text-navy/65 hover:text-navy"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p role="alert" className="mt-8 text-navy/70">Impossible de charger le classement pour le moment. Réessayez plus tard.</p>
      ) : (
        <section aria-labelledby="titre-classement" className="mt-10 overflow-hidden rounded-lg border border-navy/10 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-10 sm:py-10">
            <div>
              <h2 id="titre-classement" className="font-display text-3xl font-bold uppercase sm:text-4xl">Classement général</h2>
              <p className="mt-1 text-sm text-navy/60">Après {Math.max(...rows.map((r) => r.played))} journées</p>
            </div>
            <ul className="flex flex-wrap gap-5 text-xs text-navy/60">
              {Object.values(ZONES).map((z) => (
                <li key={z.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className={`size-2.5 rounded-full ${z.dot}`} />
                  {z.label}
                </li>
              ))}
            </ul>
          </div>
          <StandingsTable rows={rows} caption={`Classement du ${current.name}, saison 2023–2024`} />
        </section>
      )}
    </>
  );
}

export default function ClassementPage({ searchParams }: PageProps<"/classement">) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 lg:py-16">
      <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Championnats français</p>
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Classement</h1>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-navy/65 sm:text-lg">Le classement final, les zones de qualification et de maintien.</p>
        <p className="flex items-center gap-2 rounded-full border border-navy/15 px-4 py-2 text-[11px] font-bold tracking-wide text-navy/70 uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-pitch" />
          Archive 2023–2024
        </p>
      </div>

      <Suspense fallback={<p className="mt-10 text-navy/60">Chargement du classement…</p>}>
        <Standings searchParams={searchParams} />
      </Suspense>

      <div className="mt-12 border-t border-navy/15 pt-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-navy px-5 text-sm font-bold text-white hover:bg-navy-800">
          <span aria-hidden="true">←</span> Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
