# Rugby Hub

> Les résultats, les classements et les compositions du rugby 2023–2024, lisibles sur téléphone, tablette et ordinateur.

**Application en ligne :** https://rugby-hub-beryl.vercel.app

## Présentation

- **Objet :** un site qui rassemble les scores, le détail des matchs et les classements d'une saison de rugby, avec des actualités et la composition d'un XV personnel.
- **Finalité :** retrouver en quelques gestes un résultat, le déroulé d'un match ou la place d'un club, et comparer les joueurs.
- **Public visé :** les supporters de rugby, en particulier ceux qui suivent le Top 14 et la Pro D2 depuis leur téléphone.
- **Parcours principal :** ouvrir « Scores », choisir une compétition et un jour de match, ouvrir un match, consulter les temps forts, les compositions et les statistiques, puis toucher un joueur pour voir sa fiche.

Le site affiche l'archive de la saison **2023–2024**.

## Stack technique

- Next.js 16 (App Router), React 19, TypeScript
- Framework CSS : **Tailwind CSS v4**
  - les styles responsives s'écrivent directement sur les éléments, avec une approche mobile-first (`sm:`, `md:`, `lg:`) ;
  - les couleurs et les polices du projet sont définies une seule fois dans `app/globals.css` ;
  - seules les classes utilisées sont générées, ce qui garde une feuille de style légère.
- Données récupérées avec `fetch()`, côté serveur

## Lancement du projet

Prérequis : Node.js 20.9 ou plus récent.

1. Créer une clé gratuite (100 requêtes par jour) sur [api-sports.io](https://api-sports.io), pour l'API Rugby.
2. Copier `.env.example` en `.env.local` et renseigner `APISPORT_KEY`.
3. `npm install`
4. `npm run dev`, puis ouvrir http://localhost:3000

Autres commandes : `npm run build`, `npm start` (version compilée) et `npm run lint`.

La clé n'est lue que côté serveur (`lib/apisports.ts`) et n'est jamais envoyée au navigateur.

## Architecture

| Route | Contenu |
| --- | --- |
| `/` | Bannière et actualités, filtrables par rubrique |
| `/actualite/[slug]` | Article (textes de démonstration) |
| `/scores` | Résultats par compétition et par jour de match |
| `/scores/[league]/[match]` | Détail d'un match : temps forts, compositions, statistiques, dernières confrontations |
| `/classement` | Classement du Top 14 et de la Pro D2 |
| `/mon-xv` | Composition de son propre XV, enregistré dans le navigateur |

- `app/` : les routes et la mise en page commune.
- `components/` : `Navbar`, `Hero`, `NewsSection`, `MatchRow`, `DaySelect`, `StandingsTable` ;
  - `components/match/` : en-tête, temps forts, compositions, statistiques, maillot, fiche joueur, dernières confrontations ;
  - `components/xv/` : terrain, choix d'un poste et d'un joueur.
- `lib/` :
  - services : `espn.ts`, `apisports.ts`, et `matches.ts` qui choisit la source selon la compétition ;
  - types et conversion des réponses : `types.ts`, `transform.ts` ;
  - données et règles : `leagues.ts`, `standings.ts`, `articles.ts`, `player-stats.ts`, `my-team.ts`, `club-colors.ts`, `club-logos.ts`.
- `scripts/build-players.mjs` : génère `lib/data/players-top14.json`, la liste des joueurs de « Mon XV ».

Les réponses des API sont mises en cache une journée (`"use cache"` et `cacheLife("days")`), car la saison est terminée et le quota est limité. Les pages affichent un message pendant le chargement, en cas d'erreur et quand il n'y a aucun résultat.

## API

L'API principale est **API-Sports (Rugby)**, avec trois endpoints. ESPN la complète pour les scores et le détail des matchs.

| Endpoint | Usage | Documentation |
| --- | --- | --- |
| API-Sports `GET /games` | Scores de la Pro D2, numéros de journée du Top 14 | [Documentation API-Sports Rugby](https://api-sports.io/documentation/rugby/v1) |
| API-Sports `GET /games/h2h` | Cinq dernières confrontations entre les deux clubs, sur la page d'un match de Top 14 ou de Pro D2 | [Documentation API-Sports Rugby](https://api-sports.io/documentation/rugby/v1) |
| API-Sports `GET /standings` | Classement du Top 14 et de la Pro D2 | [Documentation API-Sports Rugby](https://api-sports.io/documentation/rugby/v1) |
| ESPN `GET /{league}/scoreboard` | Scores et jours de match | Pas de documentation officielle |
| ESPN `GET /{league}/summary` | Temps forts, compositions, statistiques | Pas de documentation officielle |

Adresses de base : `https://v1.rugby.api-sports.io` et `https://site.api.espn.com/apis/site/v2/sports/rugby`.

## Responsive

Le style de base est celui du téléphone. Les points de rupture sont ceux de Tailwind, placés là où le contenu a assez de place pour changer de forme.

| Point de rupture | Changement de mise en page | Justification |
| --- | --- | --- |
| Base (< 640px) | Une colonne, menu repliable, logos au-dessus des noms d'équipe, colonnes V, N et D du classement masquées, une carte par confrontation | À 320px, seuls le rang, le club, les matchs joués, la différence et les points tiennent sans défilement horizontal |
| `sm` (≥ 640px) | Actualités sur 2 colonnes, logo à côté du nom dans les scores, classement complet, une ligne par confrontation | Les noms d'équipe et les 8 colonnes du classement tiennent sur une ligne |
| `md` (≥ 768px) | Compositions des deux équipes côte à côte, bannière à hauteur fixe, réglages de « Mon XV » sur une ligne | Une tablette peut afficher deux listes de joueurs ; au format 3/2, la bannière prendrait tout l'écran |
| `lg` (≥ 1024px) | Liens de navigation visibles à droite, actualités sur 4 colonnes, terrain et maillots agrandis, bilan à côté des confrontations | Les quatre liens tiennent à côté du logo et chaque carte d'actualité reste lisible |

## Captures d'écran

| Mobile (390px) | Tablette (768px) | Desktop (1280px) |
| --- | --- | --- |
| ![Accueil sur mobile](docs/mobile.png) | ![Accueil sur tablette](docs/tablette.png) | ![Accueil sur ordinateur](docs/desktop.png) |

## Performance et éco-conception

Mesures faites le 19/12/2026 sur la page d'accueil de la version en ligne ([rugby-hub-beryl.vercel.app](https://rugby-hub-beryl.vercel.app)).

**Lighthouse** (version 13.9.1, mobile, mode navigation)

| Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | --- | --- | --- |
| 99 | 100 | 100 | 100 |

Le contenu apparaît en 1,1 s, le plus gros élément en 2,0 s, le blocage total est de 30 ms et il n'y a aucun décalage de mise en page (CLS à 0).

**EcoIndex** ([ecoindex.fr](https://www.ecoindex.fr)) : note **B, 76 / 100**.

| Poids de la page | Éléments du DOM | Requêtes | Gaz à effet de serre | Eau |
| --- | --- | --- | --- | --- |
| 0,999 Mo | 204 | 42 | 1,48 g CO₂e par visite | 2,22 cl par visite |

Les images représentent 69 % du poids et les 42 requêtes viennent toutes du site lui-même. Le nombre de requêtes (cible : 40) est le seul indicateur au-dessus de la cible d'EcoIndex.

## Crédits

Les photos viennent de Wikimedia Commons, sous licence CC BY-SA. L'auteur et la licence sont indiqués sur la bannière et sur chaque page article.

## Journal d'usage de l'IA

Voir [AI_LOG.md](AI_LOG.md).
