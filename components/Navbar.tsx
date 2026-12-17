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
          {/* ballon de rugby */}
          <svg viewBox="0 0 40 40" aria-hidden="true" className="size-9 text-pitch-light">
            <g transform="rotate(-45 20 20)">
              <path d="M2 20C9 6 31 6 38 20C31 34 9 34 2 20Z" fill="currentColor" />
              {/* coutures */}
              <path d="M13 20h14M16 17v6M20 17v6M24 17v6" fill="none" stroke="#0E1B2C" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </svg>
          <span className="font-display text-[15px] leading-[0.9] font-bold tracking-wide uppercase">
            Rugby<br />
            <span className="text-pitch-light">Hub</span>
          </span>
        </Link>

        <div
          id="main-menu"
          className={`${open ? "order-last block" : "hidden"} w-full lg:order-none lg:ml-auto lg:block lg:w-auto lg:self-stretch`}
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

        <div className="ml-auto flex items-center gap-3 lg:hidden">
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
