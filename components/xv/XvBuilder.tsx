"use client";
import { useMemo, useState, type FormEvent } from "react";
import Jersey from "@/components/match/Jersey";
import { clubColors, type ClubColors } from "@/lib/club-colors";
import { SLOTS, canPlay, lastName, normalize, type Slot, type XvPlayer } from "@/lib/my-team";
import PlayerOption from "./PlayerOption";
import PositionDialog from "./PositionDialog";
import { useMyTeam } from "./useMyTeam";

const EMPTY_JERSEY: ClubColors = { main: "#FFFFFF", trim: "#0B7A4B" };

// Poste où placer un joueur choisi par la recherche : le premier libre, sinon le premier possible.
const targetSlot = (player: XvPlayer, slots: (string | null)[]) => {
  const possible = SLOTS.filter((s) => canPlay(player, s));
  return possible.find((s) => !slots[s.number - 1]) ?? possible[0];
};

export default function XvBuilder({ players }: { players: XvPlayer[] }) {
  const [team, save] = useMyTeam(players);
  const [club, setClub] = useState(""); // "" = tout le Top 14
  const [query, setQuery] = useState("");
  const [openSlot, setOpenSlot] = useState<Slot | null>(null);
  const [message, setMessage] = useState("");

  const byId = useMemo(() => new Map(players.map((p) => [p.id, p])), [players]);
  const clubs = useMemo(() => [...new Set(players.map((p) => p.club))].sort((a, b) => a.localeCompare(b, "fr")), [players]);

  const chosen = team.slots.map((id) => (id ? byId.get(id) : undefined));
  const total = chosen.reduce((sum, p) => sum + (p?.score ?? 0), 0);
  const count = chosen.filter(Boolean).length;

  const results = query.trim()
    ? players.filter((p) => (!club || p.club === club) && normalize(p.name).includes(normalize(query.trim()))).slice(0, 8)
    : [];

  // Place un joueur à un poste ; s'il était déjà ailleurs, il est déplacé (jamais deux fois).
  const place = (player: XvPlayer, slot: Slot) => {
    const slots = team.slots.map((id) => (id === player.id ? null : id));
    slots[slot.number - 1] = player.id;
    save({ ...team, slots });
    setMessage(`${player.name} placé au numéro ${slot.number}, ${slot.label}.`);
  };

  const addFromSearch = (player: XvPlayer) => {
    if (team.slots.includes(player.id)) return;
    place(player, targetSlot(player, team.slots));
    setQuery("");
  };

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    const first = results.find((p) => !team.slots.includes(p.id));
    if (first) addFromSearch(first);
  };

  return (
    <>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <label className="block w-full sm:w-80">
          <span className="mb-1 block text-[11px] font-bold tracking-[0.15em] text-navy/60 uppercase">Nom de l’équipe</span>
          <input
            value={team.name}
            maxLength={30}
            onChange={(e) => save({ ...team, name: e.target.value })}
            className="h-11 w-full rounded-md border border-navy/15 bg-white px-3 font-display text-xl font-bold uppercase"
          />
        </label>
        <button
          type="button"
          disabled={count === 0}
          onClick={() => { save({ ...team, slots: SLOTS.map(() => null) }); setMessage("Composition effacée."); }}
          className="min-h-11 rounded-md border border-navy/15 bg-white px-4 text-xs font-bold text-navy/70 hover:border-navy/40 disabled:opacity-40"
        >
          Tout effacer
        </button>
      </div>

      {/* Recherche, compétition, score total */}
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_15rem_auto]">
        <div className="relative">
          <form role="search" onSubmit={submitSearch}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }}
              aria-label="Rechercher un joueur dans tout le Top 14"
              placeholder="Rechercher un joueur…"
              className="h-16 w-full rounded-md border border-navy/10 bg-white px-4 text-sm"
            />
          </form>
          {query.trim() !== "" && (
            <ul className="absolute inset-x-0 top-full z-10 mt-1 max-h-96 divide-y divide-navy/10 overflow-y-auto rounded-md border border-navy/15 bg-white shadow-lg">
              {results.length === 0 && <li className="px-4 py-3 text-sm text-navy/60">Aucun joueur trouvé.</li>}
              {results.map((p) => {
                const at = team.slots.indexOf(p.id) + 1;
                const target = targetSlot(p, team.slots);
                return (
                  <li key={p.id}>
                    <PlayerOption
                      player={p}
                      number={at || target.number}
                      disabled={at > 0}
                      note={at ? `déjà au n°${at}` : `au n°${target.number}`}
                      onSelect={() => addFromSearch(p)}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <select
          value={club}
          onChange={(e) => setClub(e.target.value)}
          aria-label="Piocher dans"
          className="h-16 rounded-md border border-navy/10 bg-white px-4 text-sm font-medium"
        >
          <option value="">Top 14</option>
          {clubs.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <p className="flex h-16 min-w-44 flex-col items-center justify-center rounded-md bg-navy px-5 text-white">
          <span className="text-[10px] font-bold tracking-[0.15em] text-pitch-light uppercase">Score total</span>
          <span className="font-display text-3xl leading-none font-bold tabular-nums">
            {total.toLocaleString("fr-FR")} <span className="text-xs font-semibold text-white/60">pts</span>
          </span>
        </p>
      </div>

      <p role="status" className="sr-only">{message}</p>

      {/* Terrain */}
      <div className="mt-8 border-4 border-[#0f6843] bg-[#17744f] p-1 sm:border-[14px] sm:p-0">
        <div className="relative overflow-hidden bg-[repeating-linear-gradient(90deg,transparent_0_9.9%,rgb(255_255_255/0.04)_9.9%_10%)] py-6 lg:py-16">
          {/* lignes du terrain (décor) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-x-[8%] top-0 h-[16%] border-2 border-t-0 border-white/20" />
            <div className="absolute inset-x-0 top-[43%] border-t-2 border-white/20" />
            <div className="absolute top-[43%] left-1/2 aspect-square w-[18%] max-w-44 -translate-1/2 rounded-full border-2 border-white/20" />
            <div className="absolute inset-x-[8%] bottom-0 h-[16%] border-2 border-b-0 border-white/20" />
          </div>

          <ol aria-label={`Composition de ${team.name || "mon équipe"}`}
            className="relative grid gap-y-6 sm:gap-y-10 lg:gap-y-16"
            style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}>
            {SLOTS.map((slot) => {
              const player = chosen[slot.number - 1];
              return (
                <li key={slot.number} className="flex justify-center"
                  style={{ gridRow: slot.row, gridColumn: `${slot.start} / span ${slot.span}` }}>
                  <button
                    type="button"
                    onClick={() => setOpenSlot(slot)}
                    aria-haspopup="dialog"
                    aria-label={`Poste ${slot.number}, ${slot.label} : ${player ? `${player.name}, ${player.club}` : "vide"}`}
                    className="group flex w-full min-w-0 flex-col items-center rounded-md text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span aria-hidden="true" className="drop-shadow-md transition-transform group-hover:scale-110 motion-reduce:transition-none">
                      <Jersey
                        number={slot.number}
                        colors={player ? clubColors(player.club, null) : EMPTY_JERSEY}
                        className="size-12 sm:size-16 lg:size-20"
                      />
                    </span>
                    <span className="mt-1 max-w-full text-center font-display text-xs leading-tight font-bold break-words uppercase sm:text-base lg:text-xl">
                      {player ? lastName(player.name) : "Choisir"}
                    </span>
                    <span className="text-[10px] text-white/75 sm:text-xs">{slot.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <p className="mt-3 text-xs text-navy/60">
        {count}/15 joueurs. Score de saison (barème Rugby Hub, non officiel) : points marqués + plaquages
        + 1 par 10 m parcourus + 5 par franchissement. Données ESPN, Top 14 2023–2024.
      </p>

      <PositionDialog
        slot={openSlot}
        players={players}
        slots={team.slots}
        club={club}
        clubs={clubs}
        onClubChange={setClub}
        onClose={() => setOpenSlot(null)}
        onPick={(p) => { if (openSlot) place(p, openSlot); setOpenSlot(null); }}
        onRemove={() => {
          if (!openSlot) return;
          save({ ...team, slots: team.slots.map((id, i) => (i === openSlot.number - 1 ? null : id)) });
          setMessage(`Numéro ${openSlot.number} libéré.`);
          setOpenSlot(null);
        }}
      />
    </>
  );
}
