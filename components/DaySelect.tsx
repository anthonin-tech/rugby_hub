"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Group = { label: string; days: { value: string; label: string }[] };

// Menu des jours de match : choisir un jour charge directement ses résultats (pas de bouton).
// Sans JavaScript, le formulaire GET + le bouton du <noscript> font le même travail.
export default function DaySelect({ leagueId, day, groups }: { leagueId: string; day: string; groups: Group[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selected, setSelected] = useState(day);

  return (
    <form action="/scores" className="flex items-center gap-2" aria-busy={pending}>
      <input type="hidden" name="league" value={leagueId} />
      <label className="sr-only" htmlFor="day">Jour de match</label>
      <select
        id="day"
        name="day"
        value={selected}
        onChange={(e) => {
          const value = e.target.value;
          setSelected(value);
          startTransition(() => router.push(`/scores?league=${leagueId}&day=${value}`));
        }}
        className={`min-h-11 rounded-sm border border-navy/15 bg-white px-3 text-sm capitalize ${pending ? "opacity-60" : ""}`}
      >
        {groups.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.days.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
      <noscript>
        <button type="submit" className="inline-flex min-h-11 items-center rounded-sm border border-navy bg-navy px-4 text-xs font-bold text-white">
          Afficher
        </button>
      </noscript>
      {pending && <span role="status" className="text-xs text-navy/60">Chargement…</span>}
    </form>
  );
}
