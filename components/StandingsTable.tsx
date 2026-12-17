import TeamLogo from "@/components/match/TeamLogo";
import { ZONES, clubName, zoneOf } from "@/lib/standings";
import type { StandingRow } from "@/lib/types";

const head = "px-2 py-5 text-[11px] font-bold tracking-[0.1em] text-navy/55 uppercase";
const cell = "px-2 py-4 text-center tabular-nums";
const wideOnly = "hidden sm:table-cell"; // V, N, D : masqués sur mobile
// Image très large avec des marges vides : on la recadre, sinon le blason est minuscule.
const PADDED_LOGOS = new Set(["Aviron Bayonnais"]);

export default function StandingsTable({ rows, caption }: { rows: StandingRow[]; caption: string }) {
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-navy/5">
        <tr className="border-l-4 border-l-transparent">
          <th scope="col" className={`${head} w-12 sm:w-24`}>Rang</th>
          <th scope="col" className={`${head} text-left`}>Équipe</th>
          <th scope="col" className={head}><abbr title="Matchs joués" className="no-underline">J</abbr></th>
          <th scope="col" className={`${head} ${wideOnly}`}><abbr title="Victoires" className="no-underline">V</abbr></th>
          <th scope="col" className={`${head} ${wideOnly}`}><abbr title="Nuls" className="no-underline">N</abbr></th>
          <th scope="col" className={`${head} ${wideOnly}`}><abbr title="Défaites" className="no-underline">D</abbr></th>
          <th scope="col" className={head}><abbr title="Différence de points" className="no-underline">+/-</abbr></th>
          <th scope="col" className={`${head} pr-4 sm:pr-8`}>Pts</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const name = clubName(r.team);
          const zone = zoneOf(r.position, rows.length);
          return (
            <tr key={r.team} className="border-t border-navy/10">
              <td className={`${cell} border-l-4 font-bold ${zone ? ZONES[zone].bar : "border-l-transparent"}`}>
                {r.position}
                {zone && <span className="sr-only">, {ZONES[zone].label}</span>}
              </td>
              <th scope="row" className="px-2 py-4 text-left">
                <span className="flex items-center gap-3 sm:gap-5">
                  <TeamLogo team={{ name, logo: r.logo }} className={PADDED_LOGOS.has(r.team) ? "size-9 object-cover!" : "size-9"} />
                  <span className="font-display text-base font-bold uppercase sm:text-xl">{name}</span>
                </span>
              </th>
              <td className={cell}>{r.played}</td>
              <td className={`${cell} ${wideOnly}`}>{r.won}</td>
              <td className={`${cell} ${wideOnly}`}>{r.drawn}</td>
              <td className={`${cell} ${wideOnly}`}>{r.lost}</td>
              <td className={cell}>{r.diff > 0 ? `+${r.diff}` : r.diff}</td>
              <td className={`${cell} pr-4 font-bold sm:pr-8`}>{r.points}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
