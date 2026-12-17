import type { Metadata } from "next";
import Link from "next/link";
import XvBuilder from "@/components/xv/XvBuilder";
import players from "@/lib/data/players-top14.json";

export const metadata: Metadata = {
  title: "Mon XV | Rugby Hub",
  description: "Composez votre XV avec les joueurs du Top 14 2023-2024.",
};

export default function MonXvPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 lg:py-16">
      <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">Top 14 · Saison 2023–2024</p>
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Mon XV</h1>
      <p className="mt-3 text-navy/65 sm:text-lg">Composez votre équipe : cliquez sur un maillot pour choisir le joueur.</p>

      <XvBuilder players={players} />

      <div className="mt-12 border-t border-navy/15 pt-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-navy px-5 text-sm font-bold text-white hover:bg-navy-800">
          <span aria-hidden="true">←</span> Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
