"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Actualité" },
  { href: "/scores", label: "Scores" },
  { href: "/classement", label: "Classement" },
  { href: "/mon-xv", label: "Mon XV" },
];
const SEASONS = ["2023-2024", "2022-2023", "2021-2022"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-navy text-white">
      <nav
        aria-label="Navigation principale"
        className="flex flex-wrap items-center gap-x-4 px-4 md:px-8 lg:h-[75px] lg:flex-nowrap lg:px-[4.5%]"
      >
        <Link href="/" className="flex items-center gap-3 py-3" aria-label="Rugby Hub, accueil">
          <span className="flex size-9 items-center justify-center rounded-full border-2 border-pitch-light">
            <span className="block size-3 rounded-sm bg-pitch-light" aria-hidden="true" />
          </span>
          <span className="font-display text-[15px] leading-[0.9] font-bold tracking-wide uppercase">
            Rugby<br />
            <span className="text-pitch-light">Hub</span>
          </span>
        </Link>

        <div
          id="main-menu"
          className={`${open ? "order-last block" : "hidden"} w-full lg:order-none lg:ml-6 lg:block lg:w-auto lg:flex-1 lg:self-stretch`}
        >
          <ul className="flex flex-col pb-2 lg:h-full lg:flex-row lg:gap-9 lg:pb-0">
            {LINKS.map((link) => {
              // « Actualité » reste actif sur les pages d'article
              const active =
                link.href === "/"
                  ? pathname === "/" || pathname.startsWith("/actualite")
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href} className="lg:flex">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center border-l-2 px-3 text-sm font-medium lg:relative lg:border-l-0 lg:px-0 ${
                      active
                        ? "border-pitch-light text-white lg:after:absolute lg:after:inset-x-0 lg:after:bottom-0 lg:after:h-0.5 lg:after:bg-pitch-light"
                        : "border-transparent text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <label className="relative block">
            <span className="pointer-events-none absolute top-1.5 left-3 text-[9px] font-medium tracking-[0.15em] text-white/60 uppercase">
              Saison
            </span>
            <select
              defaultValue={SEASONS[0]}
              className="h-11 w-36 cursor-pointer appearance-none rounded-md border border-white/20 bg-navy-800 pt-4 pr-8 pl-3 text-xs font-bold"
            >
              {SEASONS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] text-white/70" aria-hidden="true">▾</span>
          </label>

          <button type="button" aria-label="Rechercher"
            className="flex size-11 items-center justify-center rounded-md border border-white/20 bg-navy-800 hover:border-white/50">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button type="button" className="flex size-11 items-center justify-center rounded-md border border-white/20 lg:hidden"
            aria-controls="main-menu" aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen(!open)}>
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
