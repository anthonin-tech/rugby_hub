"use client";
import { useEffect, useRef, useState } from "react";
import { canPlay, normalize, type Slot, type XvPlayer } from "@/lib/my-team";
import PlayerOption from "./PlayerOption";

// Panneau latéral : les joueurs qui ont été titulaires à ce poste.
export default function PositionDialog({
  slot, players, slots, club, clubs, onClubChange, onPick, onRemove, onClose,
}: {
  slot: Slot | null;
  players: XvPlayer[];
  slots: (string | null)[];
  club: string;
  clubs: string[];
  onClubChange: (club: string) => void;
  onPick: (player: XvPlayer) => void;
  onRemove: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (slot && !d.open) d.showModal();
    if (!slot && d.open) d.close();
  }, [slot]);

  const close = () => { setQuery(""); onClose(); };
  const current = slot ? slots[slot.number - 1] : null;
  const list = slot
    ? players.filter((p) => canPlay(p, slot) && (!club || p.club === club) && normalize(p.name).includes(normalize(query)))
    : [];

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      aria-labelledby="position-title"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100vw,27rem)] max-w-none overflow-y-auto bg-paper p-0 text-navy backdrop:bg-navy/60"
    >
      {slot && (
        <>
          <header className="sticky top-0 space-y-3 border-b border-navy/10 bg-white px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <h2 id="position-title" className="font-display text-3xl font-bold uppercase">
                N°{slot.number} · {slot.label}
              </h2>
              <button type="button" onClick={close} aria-label="Fermer"
                className="flex size-11 items-center justify-center text-xl text-navy/60 hover:text-navy">
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Rechercher un joueur à ce poste"
              placeholder="Rechercher un joueur…"
              className="h-11 w-full rounded-md border border-navy/15 bg-white px-3 text-sm"
            />
            <select value={club} onChange={(e) => onClubChange(e.target.value)} aria-label="Club"
              className="h-11 w-full rounded-md border border-navy/15 bg-white px-3 text-sm font-medium">
              <option value="">Top 14 (tous les clubs)</option>
              {clubs.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {current && (
              <button type="button" onClick={onRemove}
                className="min-h-11 w-full rounded-md border border-try-dark/40 text-sm font-bold text-try-dark hover:bg-try/10">
                Retirer le joueur de ce poste
              </button>
            )}
          </header>

          {list.length === 0 ? (
            <p className="px-4 py-6 text-sm text-navy/60">Aucun joueur ne correspond.</p>
          ) : (
            <ul className="divide-y divide-navy/10 bg-white">
              {list.map((p) => {
                const at = slots.indexOf(p.id) + 1;
                return (
                  <li key={p.id}>
                    <PlayerOption
                      player={p}
                      number={slot.number}
                      selected={p.id === current}
                      note={p.id === current ? "choisi" : at ? `au n°${at}, le déplacer` : undefined}
                      onSelect={() => { setQuery(""); onPick(p); }}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </dialog>
  );
}
