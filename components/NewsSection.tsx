"use client";
import { useState } from "react";
import Link from "next/link";
import { ARTICLES, SOURCES, type Source } from "@/lib/articles";

export default function NewsSection() {
  const [filter, setFilter] = useState<Source | "Tous">("Tous");
  const shown = filter === "Tous" ? ARTICLES : ARTICLES.filter((a) => a.source === filter);

  return (
    <section id="actualite" className="mx-auto max-w-[1080px] px-4 py-16 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-pitch uppercase">La sélection</p>
          <h2 className="font-display text-4xl font-bold uppercase">Toute l’actualité</h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-pitch/40 px-3 py-1.5 text-[10px] font-bold tracking-wider text-pitch uppercase">
          <span className="size-1.5 rounded-full bg-pitch" aria-hidden="true" />
          Archive 2023–2024
        </span>
      </div>

      <div role="group" aria-label="Filtrer par source" className="mt-6 flex flex-wrap gap-2">
        {(["Tous", ...SOURCES] as const).map((s) => (
          <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}
            className={`min-h-11 rounded-sm border px-4 text-xs font-bold ${
              filter === s ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy/70 hover:border-navy/40"
            }`}>
            {s}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((a) => (
          <li key={a.id}>
            <article className="relative h-full overflow-hidden border border-navy/10 bg-white focus-within:outline-2 focus-within:outline-pitch hover:border-navy/30">
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${a.gradient}`}>
                <span aria-hidden="true"
                  className="absolute -right-1 -bottom-4 font-display text-[7rem] leading-none font-bold text-white/15">
                  {String(a.id).padStart(2, "0")}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-[10px] font-bold tracking-wider uppercase">
                  <span className="text-pitch">{a.label}</span>
                  <span className="font-medium text-navy/50">{a.date}</span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-tight font-bold uppercase">
                  {/* lien étendu : toute la carte est cliquable */}
                  <Link href={`/actualite/${a.slug}`} className="after:absolute after:inset-0 focus:outline-none">
                    {a.title}
                  </Link>
                </h3>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
