import { useMemo, useSyncExternalStore } from "react";
import { parseTeam, type MyTeam, type XvPlayer } from "@/lib/my-team";

const KEY = "rugbyhub.monxv.v1";
const listeners = new Set<() => void>();
let memory: string | null = null; // secours si le stockage est bloqué (navigation privée…)

function subscribe(onChange: () => void) {
  const onStorage = () => { memory = null; onChange(); }; // modifié dans un autre onglet
  listeners.add(onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function read(): string | null {
  if (memory !== null) return memory;
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function save(team: MyTeam) {
  memory = JSON.stringify(team);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // stockage indisponible : l'équipe reste en mémoire jusqu'au rechargement
  }
  listeners.forEach((notify) => notify());
}

// L'équipe enregistrée. Au rendu serveur (et à l'hydratation), c'est la composition de départ.
export function useMyTeam(players: XvPlayer[]) {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const team = useMemo(() => parseTeam(raw, players), [raw, players]);
  return [team, save] as const;
}
