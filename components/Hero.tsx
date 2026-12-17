import Image from "next/image";
import { BANNER, LICENSE_URLS } from "@/lib/articles";

// Bannière d'accueil. Petit écran : format de la photo (3/2), rien n'est coupé.
// Au-delà, hauteur fixe ; la photo est recadrée en gardant les joueurs.
export default function Hero() {
  return (
    <section className="relative isolate aspect-3/2 overflow-hidden bg-navy text-white md:aspect-auto md:h-[28rem] lg:h-[37rem]">
      <Image src={BANNER.src} alt={BANNER.alt} fill preload sizes="100vw" className="-z-20 object-cover object-[center_75%]" />
      {/* dégradé à gauche, pour garder le titre lisible */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/85 via-navy/40 via-30% to-transparent to-60%" />

      <h1 className="flex h-full flex-col px-4 pt-4 md:justify-center md:pt-0 font-display text-7xl leading-[0.92] font-bold uppercase sm:text-[6.75rem] md:px-12 lg:pl-[8%] lg:text-[8.25rem]">
        <span>Rugby</span>{" "}
        <span className="text-pitch-light">Hub</span>
      </h1>

      <p className="absolute right-0 bottom-0 bg-navy/80 px-2 py-1 text-[10px]">
        Photo <a href={BANNER.sourceUrl} className="underline">{BANNER.author}</a>, recadrée ·{" "}
        <a href={LICENSE_URLS[BANNER.license]} className="underline">{BANNER.license}</a>
      </p>
    </section>
  );
}
