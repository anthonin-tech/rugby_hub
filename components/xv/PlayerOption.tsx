import Jersey from "@/components/match/Jersey";
import { clubColors } from "@/lib/club-colors";
import type { XvPlayer } from "@/lib/my-team";

// Une ligne de joueur cliquable (résultats de recherche et panneau d'un poste).
export default function PlayerOption({
  player, number, note, disabled = false, selected = false, onSelect,
}: {
  player: XvPlayer;
  number: number;
  note?: string;
  disabled?: boolean;
  selected?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={selected}
      className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-pitch/10 disabled:cursor-default disabled:hover:bg-transparent aria-pressed:bg-pitch/10"
    >
      <span aria-hidden="true">
        <Jersey number={number} colors={clubColors(player.club, null)} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">{player.name}</span>
        <span className="block text-xs text-navy/60">
          {player.club} · {player.matches} matchs
          {note && <strong className="text-pitch"> · {note}</strong>}
        </span>
      </span>
      <span className="font-display text-xl font-bold tabular-nums">
        {player.score}
        <span className="ml-1 text-xs font-semibold text-navy/50">pts</span>
      </span>
    </button>
  );
}
