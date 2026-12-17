export const SOURCES = ["World Rugby", "RugbyPass", "ESPN", "Presse française"] as const;
export type Source = (typeof SOURCES)[number];

// Photo sous licence libre (Wikimedia Commons) : l'auteur et la licence doivent être cités.
export type Photo = {
  src: string; // fichier dans public/images
  alt: string;
  author: string;
  license: "CC BY-SA 2.0" | "CC BY-SA 4.0";
  sourceUrl: string;
};

export const LICENSE_URLS: Record<Photo["license"], string> = {
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/deed.fr",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.fr",
};

export const BANNER: Photo = {
  src: "/images/banniere-hymne.jpg",
  alt: "L’équipe de France de rugby alignée pendant l’hymne devant les tribunes, à Rome en 2023",
  author: "Stefano Delfrate",
  license: "CC BY-SA 2.0",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Guinness_Sei_Nazioni_2023-_Italia_vs_Francia-111.jpg",
};

export type Article = {
  id: number;
  slug: string; // utilisé dans l'URL : /actualite/[slug]
  source: Source; // catégorie utilisée par les filtres
  label: string; // texte affiché sur la carte
  date: string;
  title: string;
  image: Photo;
  intro: string; // chapeau de l'article
  body: string[]; // paragraphes
};

// Contenu de démonstration : à remplacer par de vrais textes ou un flux externe.
export const ARTICLES: Article[] = [
  {
    id: 5,
    slug: "toulouse-champion-de-france-59-3",
    source: "Presse française",
    label: "Presse française",
    date: "29 juin 2024",
    title: "Toulouse écrase Bordeaux et garde le Brennus",
    image: {
      src: "/images/finale-toulouse-bordeaux.jpg",
      alt: "Toulouse et l’Union Bordeaux Bègles en plein jeu, lors de la finale du Top 14 2025",
      author: "Like tears in rain",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2024-25_Top_14_Stade_toulousain_vs_Union_Bordeaux_B%C3%A8gles_(221).jpg",
    },
    intro:
      "Le Stade Toulousain a remporté la finale du Top 14 sur le score de 59 à 3 contre l’Union Bordeaux Bègles, au stade Vélodrome de Marseille.",
    body: [
      "La finale du 28 juin n’a pas laissé de place au suspense. Toulouse a imposé son rythme à une équipe bordelaise qui disputait ce match après une demi-finale gagnée d’un souffle contre le Stade Français, 22 à 20.",
      "Avec ce nouveau bouclier de Brennus, le vingt-troisième de son histoire, le club conserve son titre et réalise le doublé, un mois après son sacre européen.",
    ],
  },
  {
    id: 1,
    slug: "le-grand-bilan-d-une-saison-francaise",
    source: "RugbyPass",
    label: "RugbyPass",
    date: "18 juin 2024",
    title: "Le grand bilan d’une saison française",
    image: {
      src: "/images/bilan-finale-top14.jpg",
      alt: "Le stade Vélodrome de Marseille plein pendant la finale du Top 14 2024",
      author: "Guibarbe",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Finale-Marseille-2024.jpg",
    },
    intro:
      "Entre championnat, coupes d’Europe et équipe de France, retour sur une saison riche en émotions et en rebondissements.",
    body: [
      "Du premier coup d’envoi de l’automne à la finale de juin, la saison 2023–2024 a offert son lot de surprises. Les favoris ont parfois vacillé, et des équipes que l’on attendait moins ont su s’inviter dans le haut du tableau.",
      "Sur le terrain, le jeu s’est montré plus ouvert, plus rapide, avec des ballons joués plus loin et des essais construits sur de longues séquences. Les supporters, eux, ont répondu présents dans des stades souvent pleins.",
      "Ce bilan revient sur les temps forts, les joueurs qui ont marqué l’année et les questions qui restent ouvertes avant la prochaine saison.",
    ],
  },
  {
    id: 6,
    slug: "montpellier-sauve-sa-place-en-top-14",
    source: "RugbyPass",
    label: "RugbyPass",
    date: "17 juin 2024",
    title: "Montpellier sauve sa place pour deux points",
    image: {
      src: "/images/montpellier.jpg",
      alt: "Des joueurs de Montpellier en blanc face à ceux de Vannes, lors d’un match de Top 14 en 2025",
      author: "MFonzatti",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:RCVannes-Montpellier_2025_004.jpg",
    },
    intro:
      "Treizième de la saison régulière, Montpellier devait passer par le match d’accession. Les Héraultais s’imposent 20 à 18 à Grenoble et restent dans l’élite.",
    body: [
      "Grenoble, finaliste de Pro D2, avait l’occasion de monter. Il ne lui a manqué que deux points.",
      "Pour Montpellier, ce maintien referme une saison difficile, passée dans la seconde moitié du classement. Oyonnax, dernier, est de son côté relégué en Pro D2.",
    ],
  },
  {
    id: 2,
    slug: "les-revelations-qui-ont-change-le-visage-du-top-14",
    source: "Presse française",
    label: "L’Équipe",
    date: "12 juin 2024",
    title: "Les révélations qui ont changé le visage du Top 14",
    image: {
      src: "/images/revelations-ubb.jpg",
      alt: "Des joueurs de l’Union Bordeaux Bègles sur la pelouse après un match",
      author: "Like tears in rain",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2024-25_Top_14_Stade_fran%C3%A7ais_vs_Union_Bordeaux_B%C3%A8gles_(615).jpg",
    },
    intro:
      "Jeunes talents, joueurs en pleine éclosion : ils ont imposé leur style et rebattu les cartes du championnat.",
    body: [
      "Chaque saison apporte ses nouveaux visages. Cette année, plusieurs jeunes joueurs sont passés du statut de promesse à celui de titulaire indiscutable, parfois dès les premières journées.",
      "Leur point commun : une envie de jouer vite et un culot qui a bousculé des défenses pourtant bien rodées. Les entraîneurs, d’abord prudents, ont fini par leur faire une place durable.",
      "Portrait de ces révélations, et de ce qu’elles changent pour l’avenir du rugby français.",
    ],
  },
  {
    id: 7,
    slug: "vannes-premier-club-breton-en-top-14",
    source: "Presse française",
    label: "Presse française",
    date: "9 juin 2024",
    title: "Vannes fait entrer la Bretagne en Top 14",
    image: {
      src: "/images/vannes.jpg",
      alt: "Une touche au stade de la Rabine, lors d’un match de Vannes contre Montpellier en 2025",
      author: "MFonzatti",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:RCVannes-Montpellier_2025_010.jpg",
    },
    intro:
      "En battant Grenoble 16 à 9 en finale de Pro D2, le RC Vannes décroche la montée. C’est la première fois qu’un club breton accède à l’élite.",
    body: [
      "Deuxième de la saison régulière derrière Provence Rugby, Vannes a confirmé sa régularité jusqu’au bout.",
      "La finale, serrée et pauvre en points, s’est jouée sur la maîtrise. La Bretagne aura désormais son représentant parmi les quatorze clubs de l’élite.",
    ],
  },
  {
    id: 8,
    slug: "champions-cup-toulouse-sixieme-etoile",
    source: "ESPN",
    label: "ESPN",
    date: "26 mai 2024",
    title: "Toulouse décroche sa sixième Coupe d’Europe",
    image: {
      src: "/images/stade-toulousain-blason.jpg",
      alt: "Le blason du Stade Toulousain déployé au Stade de France avant la finale du Top 14 2025",
      author: "Like tears in rain",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2024-25_Top_14_Stade_toulousain_vs_Union_Bordeaux_B%C3%A8gles_(82).jpg",
    },
    intro:
      "À Londres, le Stade Toulousain bat le Leinster 31 à 22 après prolongation et devient le club le plus titré de la compétition.",
    body: [
      "La finale du 25 mai, au Tottenham Hotspur Stadium, a tenu en haleine bien au-delà des quatre-vingts minutes. Les deux équipes ne se sont départagées qu’en prolongation.",
      "Toulouse signe ainsi son sixième titre européen et poursuit sa route vers un doublé avec le championnat.",
    ],
  },
  {
    id: 3,
    slug: "six-nations-les-moments-qui-resteront",
    source: "ESPN",
    label: "ESPN",
    date: "20 mars 2024",
    title: "Six Nations : les moments qui resteront",
    image: {
      src: "/images/six-nations-france-angleterre.jpg",
      alt: "Fumigènes et drapeaux dans le stade avant France – Angleterre, Six Nations 2024",
      author: "JME91800",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:France-Angleterre.jpg",
    },
    intro:
      "Essais décisifs, défenses héroïques et ambiances mémorables : les images fortes d’un tournoi disputé jusqu’au bout.",
    body: [
      "Le Tournoi a une nouvelle fois tenu ses promesses. Cinq semaines d’intensité, avec des scénarios que personne n’avait vus venir et des finales de match à couper le souffle.",
      "Au-delà des résultats, ce sont les moments qui restent : un plaquage qui sauve un match, un chant repris par tout un stade, une équipe qui refuse de baisser les bras.",
      "Retour sur les séquences qui ont marqué cette édition.",
    ],
  },
  {
    id: 9,
    slug: "six-nations-irlande-conserve-son-titre",
    source: "World Rugby",
    label: "World Rugby",
    date: "17 mars 2024",
    title: "L’Irlande conserve sa couronne",
    image: {
      src: "/images/irlande-aviva.jpg",
      alt: "L’équipe d’Irlande réunie en cercle sur la pelouse de l’Aviva Stadium, à Dublin",
      author: "William Murphy",
      license: "CC BY-SA 2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ireland_rugby_team_at_the_Aviva_Stadium.jpg",
    },
    intro:
      "Victorieuse de l’Écosse 17 à 13 à Dublin, l’Irlande remporte le Tournoi des Six Nations pour la deuxième année de suite.",
    body: [
      "Les Irlandais avaient lancé leur campagne par une large victoire en France, 38 à 17, à Marseille.",
      "Battus d’un point en Angleterre, 23 à 22, ils ont laissé filer le Grand Chelem, mais pas le trophée.",
    ],
  },
  {
    id: 10,
    slug: "france-italie-le-nul-de-lille",
    source: "ESPN",
    label: "ESPN",
    date: "26 févr. 2024",
    title: "France – Italie : le poteau qui sauve les Bleus",
    image: {
      src: "/images/france-italie-lille.jpg",
      alt: "Le stade Pierre-Mauroy de Lille pendant l’échauffement de France – Italie, en 2024",
      author: "Chabe01",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Match_Rugby_XV_France_Italie_Stade_Pierre_Mauroy_-_Villeneuve-d%27Ascq_(FR59)_-_2024-02-25_-_1.jpg",
    },
    intro:
      "Tenus en échec 13 à 13 à Lille, les Bleus évitent de peu une défaite historique face à une Italie ambitieuse.",
    body: [
      "Le match s’est joué sur le dernier coup de pied : la pénalité italienne de la gagne a heurté le poteau.",
      "Ce nul a marqué les esprits et confirmé les progrès d’une équipe italienne capable de rivaliser avec les favoris.",
    ],
  },
  {
    id: 4,
    slug: "springboks-dans-les-coulisses-d-un-quatrieme-titre-mondial",
    source: "World Rugby",
    label: "World Rugby",
    date: "2 nov. 2023",
    title: "Springboks : dans les coulisses d’un quatrième titre mondial",
    image: {
      src: "/images/springboks-mondial.jpg",
      alt: "La France face à l’Afrique du Sud en quart de finale de la Coupe du monde 2023",
      author: "Like tears in rain",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2023_Rugby_World_Cup_France_vs_South_Africa_(1)_100.jpg",
    },
    intro:
      "Préparation, cohésion et sens du sacrifice : ce qui a permis à l’Afrique du Sud de décrocher une nouvelle étoile.",
    body: [
      "Remporter une Coupe du monde ne s’improvise pas. Derrière chaque match, il y a des mois de travail, des choix tactiques assumés et un groupe soudé autour d’un même objectif.",
      "Les Springboks ont misé sur leur force collective, leur défense et un banc capable de changer le cours d’une rencontre. Une recette éprouvée, exécutée avec une rigueur remarquable.",
      "Immersion dans les coulisses d’un groupe qui a su transformer la pression en carburant.",
    ],
  },
  {
    id: 11,
    slug: "les-all-blacks-echouent-a-un-point-du-titre",
    source: "RugbyPass",
    label: "RugbyPass",
    date: "29 oct. 2023",
    title: "Les All Blacks échouent à un point du titre",
    image: {
      src: "/images/stade-de-france-mondial.jpg",
      alt: "Le Stade de France lors de France – Nouvelle-Zélande, match d’ouverture de la Coupe du monde 2023",
      author: "JaumeBG",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2023_Rugby_World_Cup_%E2%80%93_France_vs_New_Zealand_%E2%80%93_1.jpg",
    },
    intro:
      "Battue 12 à 11 par l’Afrique du Sud au Stade de France, la Nouvelle-Zélande laisse échapper la Coupe du monde pour un point.",
    body: [
      "Réduits à quatorze après le carton rouge infligé à leur capitaine, les Néo-Zélandais n’ont pourtant jamais lâché.",
      "Battus par la France en ouverture, puis vainqueurs de l’Irlande en quart de finale, ils auront tenu jusqu’à la dernière minute.",
    ],
  },
  {
    id: 12,
    slug: "france-afrique-du-sud-le-quart-cruel",
    source: "World Rugby",
    label: "World Rugby",
    date: "16 oct. 2023",
    title: "France – Afrique du Sud : un quart d’un cheveu",
    image: {
      src: "/images/quart-france-afrique-du-sud.jpg",
      alt: "La France et l’Afrique du Sud en plein jeu au Stade de France, en quart de finale de la Coupe du monde 2023",
      author: "Like tears in rain",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2023_Rugby_World_Cup_France_vs_South_Africa_(1)_60.jpg",
    },
    intro:
      "Au Stade de France, le pays hôte s’incline 29 à 28 contre les futurs champions du monde et quitte sa Coupe du monde dès les quarts.",
    body: [
      "Rarement un quart de finale aura été aussi disputé. Les Bleus ont fait jeu égal avec les Springboks jusqu’au coup de sifflet final.",
      "Cette élimination d’un point reste l’un des souvenirs les plus douloureux de la saison pour le rugby français.",
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
