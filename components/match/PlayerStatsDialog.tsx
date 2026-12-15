"use client";
import { useEffect, useRef } from "react";
import { shade, numberColor, type ClubColors } from "@/lib/club-colors";
import { coreStatItems, extraStatItems, initials, playerMoves, playerRating, type StatItem } from "@/lib/player-stats";
import type { MatchTeam, Player } from "@/lib/types";

export type SelectedPlayer = { player: Player; team: MatchTeam; colors: ClubColors; position: string };

function StatGrid({ items }: { items: StatItem[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px border border-navy/10 bg-navy/10">
      {items.map((s) => (
        <div key={s.key} className="flex items-center justify-between gap-2 bg-white px-3.5 py-3.5">
          <dt className="text-xs text-navy/60">{s.label}</dt>
          <dd className="font-display text-xl font-bold">{s.value}</dd>
        </div>
      ))}
      {items.length % 2 === 1 && <div className="bg-white" aria-hidden="true" />}
    </dl>
  );
}

// Panneau latéral (élément <dialog> natif : Échap pour fermer, focus géré par le navigateur).
// source : mention affichée en pied de panneau (ex. « Top 14 · Journée 25 »).
export default function PlayerStatsDialog({
  selected, source, onClose,
}: { selected: SelectedPlayer | null; source: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  const p = selected?.player;
  const rating = p ? playerRating(p.stats) : null;
  const extras = p ? extraStatItems(p.stats) : [];
  const moves = p ? playerMoves(p) : [];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // un clic sur le fond (le <dialog> lui-même, pas son contenu) ferme le panneau
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-labelledby="player-dialog-title"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100vw,27rem)] max-w-none overflow-y-auto bg-paper p-0 text-navy backdrop:bg-navy/60"
    >
      {selected && p && (
        <div className="flex min-h-full flex-col">
          {/* En-tête : pastille d'initiales, club, nom, poste */}
          <header className="relative flex items-center gap-4 bg-white px-6 py-7">
            <span
              aria-hidden="true"
              className="flex size-20 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold"
              style={{
                background: `linear-gradient(135deg, ${shade(selected.colors.main, 0.4)}, ${selected.colors.main})`,
                color: numberColor(selected.colors.main),
              }}
            >
              {initials(p.name)}
            </span>
            <div className="min-w-0 flex-1 pr-8">
              <p className="text-[11px] font-bold tracking-[0.15em] text-pitch uppercase">{selected.team.name}</p>
              <h2 id="player-dialog-title" className="font-display text-[1.7rem] leading-none font-bold uppercase">
                {p.name}
              </h2>
              <p className="mt-1.5 text-sm text-navy/60">
                {selected.position && `${selected.position} · `}N°{p.jersey}
                {p.captain && " · Capitaine"}
              </p>
              <p className="mt-1 flex flex-wrap gap-x-3 text-xs font-bold">
                <span className="text-navy/50">{p.jersey <= 15 ? "Titulaire" : "Remplaçant"}</span>
                {moves.map((m) => (
                  <span key={m.kind} className={m.kind === "on" ? "text-pitch" : "text-try"}>
                    {m.kind === "on" ? "↑ Entré" : "↓ Sorti"} à la {m.minute}
                  </span>
                ))}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-2 right-2 flex size-11 items-center justify-center text-xl text-navy/60 hover:text-navy"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </header>

          <div className="flex-1 space-y-8 px-6 py-6">
            {/* Indice de performance (calculé, non officiel) */}
            {rating !== null && (
              <section aria-label="Performance" className="bg-pitch p-5 text-white">
                <div className="flex items-end justify-between">
                  <p className="text-[11px] font-bold tracking-[0.15em] uppercase">Performance</p>
                  <p className="font-display text-5xl leading-none font-bold">
                    {rating.toFixed(1)}<span className="text-xl font-semibold text-white/60"> / 10</span>
                  </p>
                </div>
                <div className="mt-4 h-1 bg-white/25" role="presentation">
                  <div className="h-full bg-white" style={{ width: `${rating * 10}%` }} />
                </div>
                <p className="mt-3 text-[10px] text-white/70">
                  Indice calculé par Rugby Hub à partir des stats du match (non officiel).
                </p>
              </section>
            )}

            <section aria-label="Statistiques du match">
              <h3 className="mb-3 font-display text-2xl font-bold uppercase">Statistiques du match</h3>
              <StatGrid items={coreStatItems(p.stats)} />
            </section>

            {extras.length > 0 && (
              <section aria-label="Autres statistiques">
                <h3 className="mb-3 font-display text-2xl font-bold uppercase">Autres statistiques</h3>
                <StatGrid items={extras} />
              </section>
            )}
          </div>

          <footer className="flex items-start gap-3 px-6 pb-6 text-xs text-navy/60">
            <span aria-hidden="true" className="text-pitch">✓</span>
            <p>
              Données ESPN
              <br />
              <strong className="font-semibold text-navy/80">{source}</strong>
            </p>
          </footer>
        </div>
      )}
    </dialog>
  );
}
