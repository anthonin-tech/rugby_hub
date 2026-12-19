# AI_LOG — Rugby Hub

Journal d’usage de l’IA générative (Claude, via Claude Code dans VS Code). Chaque entrée suit l’ordre imposé : **spécification, prompt, analyse du résultat, vérification**.

Dernière mise à jour : 19/12/2026.

## Vue d’ensemble

| N° | Fonctionnalité | Travail du | Spécification | Conservé | Corrigé | Rejeté |
| --- | --- | --- | --- | --- | --- | --- |
| [1](#entree-1) | Page « Mon XV » | 17/12/2026 | Avant le prompt (brouillon de Claude, validé) | 2 | 4 | 2 |
| [2](#entree-2) | Bannière d’accueil et photos des actualités | 17/12/2026 | Avant le prompt (brouillon de Claude, validé) | 3 | 9 | 4 |
| [3](#entree-3) | Historique des confrontations sur la page d’un match | 17/12/2026 | Avant le prompt (brouillon de Claude, validé) | 4 | 1 | 3 |
| [4](#entree-4) | Page d’accueil et pages article | 15/12/2026 | **Absente** (non rédigée avant le prompt) | 3 | 2 | 1 |
| [5](#entree-5) | Page « Scores » | 15/12/2026 | **Absente** (non rédigée avant le prompt) | 2 | 3 | 2 |
| [6](#entree-6) | Détail d’un match et statistiques d’un joueur | 15 et 17/12/2026 | **Absente** (non rédigée avant le prompt) | 1 | 6 | 1 |
| [7](#entree-7) | Page « Classement » | 16/12/2026 | **Absente** (non rédigée avant le prompt) | 1 | 2 | 2 |
| | **Total** | | | **16** | **27** | **15** |

## Comment lire ce journal

- **Décisions** : *Conservé* = repris tel quel ; *Corrigé* = repris après modification ; *Rejeté* = écarté.
- **Spécifications** : celles des entrées 1 à 3 ont été proposées par Claude, puis validées par moi (modifiées avant le code pour les entrées 1 et 2, sans changement pour l’entrée 3). Je ne les ai pas rédigées moi-même.
- **Qui fait quoi** : mes prompts, mes validations et les tests manuels (320, 768 et 1280px, clavier, agrandissement à 200 %, faits sur l’ensemble du site) sont de mon fait ; la rédaction des spécifications, la génération du code, le premier remplissage des tableaux d’analyse et les contrôles automatiques (build, types, lint, navigateur sans interface) sont ceux de Claude.
- **Ordre des entrées** : les entrées dont la spécification précède le prompt (1 à 3) sont placées en premier ; les entrées 4 à 7 suivent.

---

<a id="entree-1"></a>

## Entrée 1 — Page « Mon XV »

*Travail du 17/12/2026*

### 1. Spécification (rédigée avant le prompt)

- **Objectif** : composer son propre XV avec les joueurs du Top 14 2023–2024 et le donner à son équipe. On nomme l’équipe, puis on remplit les 15 postes en piochant dans tous les clubs du Top 14 (ou un seul, via le menu). Un « score total » additionne le score de saison des joueurs choisis.
- **Comportement responsive** (mobile d’abord) :
  - **Petit écran** (< 768px) : recherche, menu et score empilés ; terrain en pleine largeur avec les 15 maillots en formation et le nom de famille ; la liste des joueurs s’ouvre dans un panneau sur toute la largeur.
  - **Moyen écran** (768px à 1023px) : recherche, menu et score sur une ligne ; maillots plus grands ; panneau latéral à droite.
  - **Grand écran** (≥ 1024px) : comme la maquette, terrain sur toute la largeur du contenu (1200px maximum), noms et postes plus grands.
  - **Justification des seuils** : à 768px, la recherche, le menu et le score tiennent sur une ligne et un panneau de 420px laisse le terrain visible ; à 1024px, les quatre joueurs de la ligne arrière ont chacun environ 250px. Ce sont les seuils `md` et `lg` déjà utilisés par la barre de navigation.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - **Accessibilité** : chaque poste est un bouton avec un libellé complet (numéro, poste, joueur ou « vide ») ; utilisable au clavier seul ; panneau en `<dialog>` natif (Échap ferme, le focus revient sur le poste) ; zones cliquables d’au moins 44px.
  - **Performance** : liste des joueurs générée une fois à partir d’ESPN et enregistrée dans le projet (saison terminée), aucun appel d’API à l’affichage.
  - **Sémantique** : un `h1`, la composition sous forme de liste ordonnée de 15 éléments, des champs de formulaire avec `label`.
  - **Typage** : types TypeScript pour les joueurs et l’équipe, pas de `any` ; données relues dans le navigateur vérifiées avant usage.
- **Critères d’acceptation** (cochés après vérification par moi) :
  - [x] 15 postes numérotés de 1 à 15, placés comme sur la maquette, avec un maillot aux couleurs du club.
  - [x] La recherche trouve un joueur de n’importe quel club et le place à l’un de ses postes.
  - [x] Le score total change quand on change un joueur, et son barème est affiché comme non officiel.
  - [x] Un clic sur un poste propose uniquement des joueurs qui ont été titulaires à ce poste, avec recherche par nom et filtre par club.
  - [x] Un même joueur ne peut pas occuper deux postes.
  - [x] On peut nommer son équipe, remplacer un joueur, le retirer et tout effacer.
  - [x] La composition est conservée après rechargement de la page (stockage du navigateur).
  - [x] Aucun défilement horizontal à 320px.

### 2. Prompt

**Prompt 1**

> maintenant je veux m'attaquer à mon XV qui permet de choisir son propre xv et choisi sa propre équipe

**Prompt 2** — avec une capture de la maquette (recherche, menu « Top 14 », score total, terrain avec les 15 postes)

> tout les club, à la place des cercle mets des maillots

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Cercles numérotés de la maquette | Corrigé | Remplacés par des maillots SVG aux couleurs du club, à la demande de l’utilisateur |
| Lire les effectifs sur ESPN à chaque affichage | Rejeté | Il faut 185 requêtes pour les obtenir ; la saison est terminée, donc un script génère `lib/data/players-top14.json` une seule fois |
| Couleurs de club fournies par ESPN | Rejeté | Fausses pour des maillots (Toulouse en noir, UBB en bleu foncé) ; les 14 clubs sont définis dans `lib/club-colors.ts` |
| Score total « 1 847 pts » de la maquette | Corrigé | Aucune source ne fournit ce score ; barème calculé à partir des stats ESPN et affiché comme non officiel |
| Équipe lue dans `localStorage` avec `useSyncExternalStore` | Conservé | Pas d’écart d’hydratation ; les données relues sont vérifiées (essai avec un contenu corrompu) |
| Panneau en `<dialog>` natif | Conservé | Échap et retour du focus gérés par le navigateur |
| Mention « au n°15, le déplacer » coupée par `truncate` | Corrigé | L’action était illisible dans le panneau ; le texte passe maintenant à la ligne |
| Ligne médiane du terrain à 50 % | Corrigé | Placée à 43 % pour suivre la maquette (elle longe la troisième ligne) |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (lancé avec `npx next build`)
- Autres (contrôles automatiques de Claude dans Chrome sans interface, qui ne remplacent pas les tests ci-dessus) :
  - Aucun défilement horizontal à 320, 390 et 768px.
  - Choix d’un joueur, recherche, « Tout effacer », conservation après rechargement, déplacement d’un joueur sans doublon, filtre par club.
  - Entrée ouvre le panneau, Échap le ferme et le focus revient sur le poste.
  - Aucune erreur JavaScript ; `tsc` et `eslint` sans erreur sur les fichiers de la page.

---

<a id="entree-2"></a>

## Entrée 2 — Bannière d’accueil et photos des actualités

*Travail du 17/12/2026*

### 1. Spécification (rédigée avant le prompt)

- **Objectif** : remplacer le carrousel d’accueil par une bannière avec une photo libre de l’équipe de France pendant l’hymne (Italie – France, 2023) et le seul titre « RugbyHub » ; remplacer les fonds unis des 4 actualités (cartes et pages article) par des photos en rapport.
- **Comportement responsive** (mobile d’abord) :
  - **Petit écran** (< 768px) : bannière au format 3/2 (celui de la photo), pour voir toute la ligne de joueurs ; titre en haut, sur le public ; cartes sur 1 colonne, puis 2 à partir de 640px.
  - **Moyen écran** (768px à 1023px) : bannière de 28rem de haut ; cartes sur 2 colonnes.
  - **Grand écran** (≥ 1024px) : bannière de 40rem de haut, recadrée en gardant les visages ; cartes sur 4 colonnes.
  - **Justification des seuils** : sous 768px, une hauteur fixe couperait les joueurs sur les côtés ; au-delà, le 3/2 prendrait tout l’écran, d’où une hauteur fixée. Les colonnes gardent les seuils actuels (640px et 1024px), pour que chaque carte reste d’environ 250px au moins.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - **Accessibilité** : titre en `h1` lisible grâce à un dégradé ; texte alternatif décrivant chaque photo.
  - **Performance** : `next/image` avec `sizes` adaptés ; seule la bannière est préchargée.
  - **Droits** : photos d’actualité sous licence libre (Wikimedia Commons), auteur et licence affichés sur la bannière et sur la page article.
  - **Typage** : le type `Article` décrit l’image (fichier, texte alternatif, auteur, licence, source).
- **Critères d’acceptation** (cochés après vérification par moi) :
  - [x] La bannière affiche la photo et le titre « RugbyHub », sans carrousel, texte ni bouton.
  - [x] Les 4 cartes et les 4 pages article affichent une photo en rapport avec le sujet.
  - [x] L’auteur et la licence de chaque photo sont visibles sur la page article.
  - [x] Aucun défilement horizontal à 320px.
  - [x] `npm run build` sans erreur.

### 2. Prompt

**Prompt 1**

> ajoute moi cette image comme bannière à la page d'accueil et tu mets juste comme tite audessus RugbyHub et pour les actualités cherche des images qui ont du lien avec l'actualtié et ajoute à la place d'un simple fond

**Prompt 2** — après la spécification

> trouve sinon une image pour la bannière

**Prompt 3** — après avoir vu le résultat

> change le logo pour que ca soit un ballon de rugby et mets le titre à gauche avec hub en dessous de rugby sur la bannière

**Prompt 4**

> le titre doit prendre toute la baniière en largeur

**Prompt 5**

> je veux qu'ils soient à gauche mais qu'il prend tout la largeur

**Prompt 6** — avec une capture de la bannière d’origine

> je veux cette taille

**Prompt 7** — les 8 articles en plus n’étaient pas dans la spécification, écrite pour 4

> créer 8 articles en plus et aggrandit le tite en fois 1.5

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Photo fournie (736 × 416) comme bannière | Rejeté | Floue sur grand écran et droits incertains ; remplacée par une photo CC BY-SA de 5724 × 3816 |
| Carrousel à 4 diapositives de l’accueil | Rejeté | L’utilisateur veut le seul titre ; le composant n’a plus besoin de `"use client"` |
| Titre en bas de la bannière | Corrigé | Sur la nouvelle photo, le bas porte les joueurs ; le titre est en haut, sur le public |
| `priority` sur `next/image` | Rejeté | Déprécié depuis Next.js 16 ; remplacé par `preload` |
| Bannière de 37rem sur grand écran | Corrigé | La signature du photographe était coupée à 1280px ; passée à 40rem |
| Photo d’article centrée | Corrigé | La tête d’un joueur était coupée ; cadrage remonté (`object-[center_20%]`) |
| Auteur et licence sur la bannière et les articles | Conservé | Demandé par la licence CC BY-SA |
| Titre centré sur une ligne | Corrigé | Demande de l’utilisateur : à gauche, « Hub » sous « Rugby » ; aligné sur le logo, sans masquer les joueurs |
| Logo de la navigation (rond et carré) | Corrigé | Demande de l’utilisateur : ballon de rugby en SVG, décoratif (`aria-hidden`), le lien garde son libellé |
| Titre à gauche de taille fixe | Corrigé | Demande de l’utilisateur : toute la largeur ; SVG qui se met à l’échelle avec la bannière, texte lisible par les lecteurs d’écran à part (`sr-only`) |
| Lettres géantes opaques | Rejeté | Elles cachaient les joueurs ; rendues semi-transparentes |
| Titre sur toute la largeur | Corrigé | Après essai, l’utilisateur a demandé la taille de la maquette d’origine : bannière de 37rem, titre de 5.5rem à gauche, centré en hauteur à partir de 768px (en haut sur mobile) |
| Titre de 3rem, 4.5rem puis 5.5rem | Corrigé | Demande de l’utilisateur : 1,5 fois plus grand, soit 4.5rem, 6.75rem puis 8.25rem |
| 8 articles rédigés par l’IA | Conservé | Résultats et dates repris des données d’ESPN et d’API-Sports ou de connaissances générales : à relire avant le rendu |
| Mention « Source : … » sous la photo des articles | Corrigé | Les textes sont rédigés pour le projet et ne viennent pas des médias cités ; remplacée par « Rubrique … · Texte de démonstration » |
| Photos des 8 nouveaux articles | Conservé | Photos CC BY-SA de Wikimedia Commons ; certaines sont prises à une autre date que l’événement (2025 ou avant), le texte alternatif le précise quand l’année est 2025 |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (lancé avec `npx next build`)
- Autres (contrôles automatiques de Claude dans Chrome sans interface, qui ne remplacent pas les tests ci-dessus) :
  - Images chargées et aucun défilement horizontal à 320, 390, 768, 1280 et 1920px (accueil), et à 390px (les 12 pages article).
  - Ordre de tabulation logique sur l’accueil : navigation, crédits de la photo, filtres, articles.
  - Aucune erreur JavaScript ; `tsc` et `eslint` sans erreur sur les fichiers modifiés.

---

<a id="entree-3"></a>

## Entrée 3 — Historique des confrontations sur la page d’un match

*Travail du 17/12/2026*

### 1. Spécification (rédigée avant le prompt)

- **Objectif** : sur la page d’un match de Top 14 ou de Pro D2, afficher les 5 dernières confrontations jouées entre les deux clubs avant ce match (endpoint `games/h2h` d’API-Sports).
- **Comportement responsive** (mobile d’abord) :
  - **Petit écran** (< 640px) : une carte par match, la date au-dessus et le score en dessous.
  - **Moyen écran** (640px à 1023px) : une ligne par match (date, équipes, score).
  - **Grand écran** (≥ 1024px) : la même liste, avec à côté un bilan (victoires de chaque club et nuls).
  - **Justification des seuils** : à partir de 640px, une ligne complète tient ; à 1024px, il reste la place pour le bilan.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - **Accessibilité** : le vainqueur est signalé autrement que par la couleur seule.
  - **Performance** : appel côté serveur, mis en cache un jour (quota de 100 requêtes par jour).
  - **Sémantique** : une section titrée, les matchs dans une liste.
  - **Typage** : réponse de l’API typée, sans `any`.
- **Critères d’acceptation** (cochés après vérification par Claude) :
  - [x] 5 matchs au plus, aucun postérieur au match affiché.
  - [x] Un message s’il n’y a aucune confrontation ou si l’appel échoue.
  - [x] Aucun défilement horizontal à 320px.
  - [x] `npm run build` sans erreur.

### 2. Prompt

**Prompt 1**

> oui code l'historique des confrontations

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Appel de `games/h2h` avec les deux identifiants triés | Conservé | Même entrée de cache dans les deux sens, ce qui économise le quota |
| Réponse de `games/h2h` affichée telle quelle | Rejeté | Elle contient toutes les saisons, y compris des matchs à venir ; seuls les matchs joués avant le jour du match affiché sont gardés |
| Retrouver les clubs d’un match ESPN par leur nom | Rejeté | Les noms diffèrent entre les deux API ; même jour et même score, soit 185 matchs de Top 14 retrouvés sur 185 |
| Noms des clubs d’API-Sports dans la liste | Corrigé | Remplacés par ceux de l’en-tête de la page, pour ne pas avoir deux noms pour un même club |
| `Suspense` autour de la section | Conservé | La page du match s’affiche sans attendre l’historique |
| Vainqueur en gras, annoncé aux lecteurs d’écran | Conservé | La couleur n’est pas le seul repère |
| Bilan visible à partir de 1024px seulement | Conservé | Conforme à la spécification ; l’information n’est pas affichée sur mobile |
| Section sur toutes les compétitions | Rejeté | Seuls le Top 14 et la Pro D2 sont couverts ; la section est absente ailleurs |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur
- Autres (contrôles automatiques de Claude, qui ne remplacent pas les tests ci-dessus) :
  - Aucun défilement horizontal à 320, 768 et 1280px sur quatre pages de match ; aucune erreur JavaScript.
  - 5 matchs au plus, tous antérieurs au match affiché ; section absente sur un match du Six Nations.
  - Message d’erreur vérifié avec une clé invalide : le reste de la page s’affiche.
  - Message « aucune confrontation » vérifié avec une modification temporaire du code, retirée ensuite.
  - `tsc` et `npm run lint` sans erreur.

---

<a id="entree-4"></a>

## Entrée 4 — Page d’accueil et pages article

*Travail du 15/12/2026*

### 1. Spécification

- **Contexte (écrit après coup)** : page d’accueil d’après une maquette Figma Make (navigation, bannière, actualités filtrables), puis une page par article.

### 2. Prompt

**Prompt 1**

> https://www.figma.com/make/ntkkHgNBdSMy2hSoFuR2n9/Cr%C3%A9er-Rugby-Hub?p=f&t=fr3ZQoxFeECFcj4Z-0 comment faire cette page d'acceuil

**Prompt 2** — avec une capture de la maquette

> je vous juste savoir comment faire, ne le fais pas

**Prompt 3**

> montre moi le code

**Prompt 4**

> applique ces fichiers dans le projet sans commentaire

**Prompt 5**

> créer les pages d'actualité, je veux que tu te bases sur du classique avec le titre en premier l'image en dessous et ensuite l'actualité et à la fin de la page on peut revenir à la paga principale

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Couleurs et polices déclarées avec `@theme` dans `globals.css`, polices via `next/font` | Conservé | Syntaxe de Tailwind 4, sans `tailwind.config.js` ; polices servies par le site |
| Page de départ « Météo » et import `@/lib/cities` inexistant dans la navbar | Rejeté | Restes d’un autre sujet ; l’import empêchait la navbar de fonctionner |
| Bannière avec `public/hero.jpg` | Corrigé | Le fichier n’existait pas : seul le fond bleu s’affichait (voir entrée 2) |
| Route dynamique `/actualite/[slug]` avec page 404 pour un slug inconnu | Conservé | Une seule page pour tous les articles ; adresse lisible |
| Ordre titre, image, texte, lien de retour | Conservé | Ordre demandé, qui est aussi l’ordre de lecture |
| Dégradé avec un numéro à la place des images d’article | Corrigé | Remplacé par des photos sous licence libre (voir entrée 2) |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (17/12/2026)
- Autres :
  - Le code appliqué n’avait pas été compilé au moment de la génération ; le build a été vérifié ensuite.

---

<a id="entree-5"></a>

## Entrée 5 — Page « Scores »

*Travail du 15/12/2026*

### 1. Spécification

- **Contexte (écrit après coup)** : scores par compétition et par jour de match, à partir des API du projet (ESPN puis API-Sports).

### 2. Prompt

**Prompt 1**

> je voulais dire la page score

**Prompt 2**

> pour les données utilise les api du projets

**Prompt 3**

> applique ces fichiers

**Prompt 4**

> pour les dates on peut choisir que des dates de matchs, ajoute les logos aussi pour chaque club

**Prompt 5**

> j'ai une autre api qui me permet d'avoir les scores de pro D2, je crois que c'est api sport

**Prompt 6**

> oui ajoute la journée du Top 14 et aussi quand on change la date sa recharge automatiquement le resultat au lieu d'appuyer sur afficher

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Matchs de démonstration inventés | Rejeté | Le projet exige des données réelles ; remplacés par l’API ESPN |
| Demander une plage de dates à ESPN | Corrigé | L’API renvoie une erreur ; les jours de match sont lus mois par mois, en parallèle |
| Liste limitée aux jours de match, choix sans bouton « Afficher » | Conservé | Évite les jours vides ; repli sans JavaScript prévu |
| Pro D2 via ESPN | Rejeté | Absente d’ESPN ; prise sur API-Sports, avec la clé lue côté serveur |
| Erreurs d’API-Sports détectées par le seul code HTTP | Corrigé | L’API répond 200 même en cas d’erreur ; le champ `errors` est vérifié |
| Journée du Top 14 rapprochée par les noms de clubs | Corrigé | Les noms diffèrent entre les deux API ; rapprochement par la date, puis par le score |
| `"use cache"` et `cacheLife("days")` | Conservé | Saison terminée et quota de 100 requêtes par jour |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (17/12/2026)
- Autres :
  - Appels réels aux deux API : liste, jours, finale, compétition ou date invalide.

---

<a id="entree-6"></a>

## Entrée 6 — Détail d’un match et statistiques d’un joueur

*Travail du 15 et 17/12/2026*

### 1. Spécification

- **Contexte (écrit après coup)** : page d’un match (temps forts, compositions, statistiques d’équipe), maillots aux couleurs des clubs et fiche d’un joueur au clic.

### 2. Prompt

**Prompt 1**

> pour les scores; les championnat, il manque la prod D2 et on doit pouvoir cliquer sur chaque équipe pour voir les équipes avec la compositons, les stats, les temps forts

**Prompt 2**

> à la place des cercle pour les numéros des joueurs mets un maillot à la couleur du club, par exmple ubb en rouge bordeaux

**Prompt 3**

> ajoute le fait qu'on puisse cliquer sur le joueur pour voir ces stats

**Prompt 4** — avec une capture de la maquette

> comme ca

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Trois onglets sous forme de liens (`?onglet=`) | Conservé | Fonctionnent sans état côté client et l’adresse peut être partagée |
| Titulaires repérés par l’indicateur d’ESPN | Corrigé | Indicateur vide ; les numéros 1 à 15 et 16 à 23 sont utilisés |
| Détails d’un match de Pro D2 | Rejeté | API-Sports ne les fournit pas ; score, mi-temps et message explicite |
| Couleurs de maillot d’ESPN | Corrigé | Fausses pour certains clubs (UBB en bleu foncé) ; définies dans `lib/club-colors.ts` |
| Fiche joueur en fenêtre centrée | Corrigé | Remplacée par un panneau latéral, comme sur la maquette |
| Note « Performance » de la maquette | Corrigé | Aucune donnée ne la fournit ; indice calculé et affiché comme non officiel |
| Entrées et sorties d’un joueur dans un ordre fixe | Corrigé | Un joueur sorti puis revenu était mal présenté ; ordre chronologique |
| Page d’un match sans `h1` | Corrigé | Titre ajouté, masqué à l’écran et lu par les lecteurs d’écran |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (17/12/2026)
- Autres :
  - Contrôles de Claude dans Chrome : clic sur un joueur, fermeture par Échap, ✕ et fond, retour du focus, aucune erreur JavaScript.

---

<a id="entree-7"></a>

## Entrée 7 — Page « Classement »

*Travail du 16/12/2026*

### 1. Spécification

- **Contexte (écrit après coup)** : classements du Top 14 et de la Pro D2 avec zones de qualification, d’après une capture de la maquette.

### 2. Prompt

**Prompt 1** — avec une capture de la maquette

> fais la page classement maintenant je veux le Top 14 et Pro 2

**Prompt 2**

> mets les logos des club à la place d'un cercle

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Chiffres de la maquette | Rejeté | Différents des résultats réels ; ceux d’API-Sports sont affichés après comparaison avec les matchs |
| Toutes les colonnes de la maquette sur mobile | Rejeté | Trop larges ; V, N et D masquées sous 640px |
| Cercle à la couleur du club | Corrigé | Remplacé par le logo, à la demande de l’utilisateur |
| Logos renvoyés par `/standings` | Corrigé | Adresse cassée pour La Rochelle ; logos repris de la liste des matchs |
| Zones de qualification déduites du rang | Conservé | 1er et 2e qualifiés, 3e à 6e en barrage, avant-dernier en barrage, dernier relégué ; non montré sur la maquette |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (17/12/2026)
- Autres :
  - Chiffres comparés aux résultats des matchs pour les deux championnats.
  - Chargement des 14 logos du Top 14 et des 16 de Pro D2.
