import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, LICENSE_URLS, getArticle } from "@/lib/articles";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualite/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article introuvable" };
  return { title: `${article.title} | Rugby Hub`, description: article.intro };
}

export default async function ArticlePage({ params }: PageProps<"/actualite/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 lg:py-16">
      {/* 1. Titre */}
      <header>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold tracking-[0.2em] uppercase">
          <span className="text-pitch">{article.label}</span>
          <time className="font-medium text-navy/70">{article.date}</time>
        </p>
        <h1 className="mt-4 font-display text-4xl leading-[0.95] font-bold uppercase sm:text-6xl">
          {article.title}
        </h1>
      </header>

      {/* 2. Image */}
      <figure className="mt-8">
        <div className="relative aspect-video overflow-hidden bg-navy/10">
          <Image src={article.image.src} alt={article.image.alt} fill preload className="object-cover object-[center_20%]"
            sizes="(min-width: 768px) 736px, 100vw" />
        </div>
        <figcaption className="mt-2 text-xs text-navy/60">
          Rubrique {article.label} · Texte de démonstration · Photo{" "}
          <a href={article.image.sourceUrl} className="underline">{article.image.author}</a>, recadrée ·{" "}
          <a href={LICENSE_URLS[article.image.license]} className="underline">{article.image.license}</a>
        </figcaption>
      </figure>

      {/* 3. Texte de l'actualité */}
      <div className="mt-8 space-y-5 text-base leading-relaxed sm:text-lg">
        <p className="text-xl font-semibold sm:text-2xl">{article.intro}</p>
        {article.body.map((p, i) => (
          <p key={i} className="text-navy/85">
            {p}
          </p>
        ))}
      </div>

      {/* 4. Retour à l'accueil */}
      <footer className="mt-12 border-t border-navy/15 pt-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-navy px-5 text-sm font-bold text-white hover:bg-navy-800"
        >
          <span aria-hidden="true">←</span> Retour à l’accueil
        </Link>
      </footer>
    </article>
  );
}
