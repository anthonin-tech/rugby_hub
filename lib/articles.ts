export const SOURCES = ["World Rugby", "RugbyPass", "ESPN", "Presse française"] as const;
export type Source = (typeof SOURCES)[number];

export type Article = {
  id: number;
  slug: string; // utilisé dans l'URL : /actualite/[slug]
  source: Source; // catégorie utilisée par les filtres
  label: string; // texte affiché sur la carte
  date: string;
  title: string;
  gradient: string; // classes Tailwind de la vignette / de l'image
  intro: string; // chapeau de l'article
  body: string[]; // paragraphes
};

// Contenu de démonstration : à remplacer par de vrais textes ou un flux externe.
export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: "le-grand-bilan-d-une-saison-francaise",
    source: "RugbyPass",
    label: "RugbyPass",
    date: "18 juin 2024",
    title: "Le grand bilan d’une saison française",
    gradient: "from-[#14513a] to-[#0f8a55]",
    intro:
      "Entre championnat, coupes d’Europe et équipe de France, retour sur une saison riche en émotions et en rebondissements.",
    body: [
      "Du premier coup d’envoi de l’automne à la finale de juin, la saison 2023–2024 a offert son lot de surprises. Les favoris ont parfois vacillé, et des équipes que l’on attendait moins ont su s’inviter dans le haut du tableau.",
      "Sur le terrain, le jeu s’est montré plus ouvert, plus rapide, avec des ballons joués plus loin et des essais construits sur de longues séquences. Les supporters, eux, ont répondu présents dans des stades souvent pleins.",
      "Ce bilan revient sur les temps forts, les joueurs qui ont marqué l’année et les questions qui restent ouvertes avant la prochaine saison.",
    ],
  },
  {
    id: 2,
    slug: "les-revelations-qui-ont-change-le-visage-du-top-14",
    source: "Presse française",
    label: "L’Équipe",
    date: "12 juin 2024",
    title: "Les révélations qui ont changé le visage du Top 14",
    gradient: "from-[#4a3320] to-[#c0702f]",
    intro:
      "Jeunes talents, joueurs en pleine éclosion : ils ont imposé leur style et rebattu les cartes du championnat.",
    body: [
      "Chaque saison apporte ses nouveaux visages. Cette année, plusieurs jeunes joueurs sont passés du statut de promesse à celui de titulaire indiscutable, parfois dès les premières journées.",
      "Leur point commun : une envie de jouer vite et un culot qui a bousculé des défenses pourtant bien rodées. Les entraîneurs, d’abord prudents, ont fini par leur faire une place durable.",
      "Portrait de ces révélations, et de ce qu’elles changent pour l’avenir du rugby français.",
    ],
  },
  {
    id: 3,
    slug: "six-nations-les-moments-qui-resteront",
    source: "ESPN",
    label: "ESPN",
    date: "20 mars 2024",
    title: "Six Nations : les moments qui resteront",
    gradient: "from-[#1d3557] to-[#2f6290]",
    intro:
      "Essais décisifs, défenses héroïques et ambiances mémorables : les images fortes d’un tournoi disputé jusqu’au bout.",
    body: [
      "Le Tournoi a une nouvelle fois tenu ses promesses. Cinq semaines d’intensité, avec des scénarios que personne n’avait vus venir et des finales de match à couper le souffle.",
      "Au-delà des résultats, ce sont les moments qui restent : un plaquage qui sauve un match, un chant repris par tout un stade, une équipe qui refuse de baisser les bras.",
      "Retour sur les séquences qui ont marqué cette édition.",
    ],
  },
  {
    id: 4,
    slug: "springboks-dans-les-coulisses-d-un-quatrieme-titre-mondial",
    source: "World Rugby",
    label: "World Rugby",
    date: "2 nov. 2023",
    title: "Springboks : dans les coulisses d’un quatrième titre mondial",
    gradient: "from-[#0c1c1a] to-[#24463b]",
    intro:
      "Préparation, cohésion et sens du sacrifice : ce qui a permis à l’Afrique du Sud de décrocher une nouvelle étoile.",
    body: [
      "Remporter une Coupe du monde ne s’improvise pas. Derrière chaque match, il y a des mois de travail, des choix tactiques assumés et un groupe soudé autour d’un même objectif.",
      "Les Springboks ont misé sur leur force collective, leur défense et un banc capable de changer le cours d’une rencontre. Une recette éprouvée, exécutée avec une rigueur remarquable.",
      "Immersion dans les coulisses d’un groupe qui a su transformer la pression en carburant.",
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export const HERO_SLIDES = [
  { kicker: "Le grand format", title: "Une saison qui a tout changé.",
    text: "Revivez les histoires, les gestes et les émotions qui ont marqué 2023–2024.", cta: "Lire le dossier" },
  { kicker: "Top 14", title: "Les révélations de la saison.",
    text: "Ces jeunes joueurs ont changé le visage du championnat.", cta: "Découvrir" },
  { kicker: "Six Nations", title: "Les moments qui resteront.",
    text: "Essais, plaquages, ambiance : le tournoi en images et en chiffres.", cta: "Revivre le tournoi" },
  { kicker: "Coupe du monde", title: "Un quatrième titre pour les Springboks.",
    text: "Dans les coulisses d’une équipe qui ne lâche rien.", cta: "Lire le reportage" },
];
