"use client";
import { useState } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "@/lib/articles";

export default function Hero() {
  const [i, setI] = useState(0);
  const slide = HERO_SLIDES[i];
  const n = HERO_SLIDES.length;
  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <section className="relative isolate flex min-h-[28rem] items-center overflow-hidden bg-navy text-white lg:min-h-[37rem]">
      <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-right" />
      {/* dégradé pour garder le texte lisible */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-transparent md:via-navy/60" />

      <div className="px-4 py-16 md:px-12 lg:pl-[8%]">
        <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-pitch-light uppercase">
          <span className="h-px w-8 bg-pitch-light" aria-hidden="true" />
          {slide.kicker}
        </p>

        <h1 className="max-w-[11ch] font-display text-5xl leading-[0.92] font-bold uppercase sm:text-7xl lg:text-[5.5rem]">
          {slide.title}
        </h1>

        <p className="mt-6 max-w-md text-base text-white/80">{slide.text}</p>

        <a href="#actualite"
          className="mt-8 inline-flex min-h-12 items-center gap-6 rounded-sm bg-try px-5 text-sm font-bold hover:bg-try-dark">
          {slide.cta} <span aria-hidden="true">›</span>
        </a>
      </div>

      <div className="absolute right-4 bottom-6 flex items-center gap-3 md:right-12 lg:right-[5%]">
        <button type="button" aria-label="Slide précédente" onClick={() => setI((i - 1 + n) % n)}
          className="flex size-11 items-center justify-center text-white/70 hover:text-white">‹</button>
        <p aria-live="polite" className="font-display text-2xl font-bold">
          {pad(i + 1)} <span className="font-sans text-xs font-normal text-white/60">/ {pad(n)}</span>
        </p>
        <button type="button" aria-label="Slide suivante" onClick={() => setI((i + 1) % n)}
          className="flex size-11 items-center justify-center text-white/70 hover:text-white">›</button>
      </div>
    </section>
  );
}
