# AI_LOG

## Entrée 1 — Page « Mon XV »

### 1. Spécification (rédigée avant le prompt)

> Brouillon proposé par Claude, puis modifié avant le code avec la maquette et les précisions de l'utilisateur (« tous les clubs », « des maillots à la place des cercles »). Cette réponse a été prise comme validation.

- **Objectif** : composer son propre XV avec les joueurs du Top 14 2023–2024 et le donner à son équipe. On nomme l'équipe, puis on remplit les 15 postes en piochant dans tous les clubs du Top 14 (ou un seul, via le menu). Un « score total » additionne le score de saison des joueurs choisis.
- **Comportement responsive** (mobile d'abord) :
  - Petit écran (< 768px) : recherche, menu et score empilés ; terrain en pleine largeur avec les 15 maillots en formation et le nom de famille ; la liste des joueurs s'ouvre dans un panneau sur toute la largeur.
  - Moyen écran (768px à 1023px) : recherche, menu et score sur une ligne ; maillots plus grands ; panneau latéral à droite.
  - Grand écran (≥ 1024px) : comme la maquette, terrain sur toute la largeur du contenu (1200px maximum), noms et postes plus grands.
  - Justification des seuils : à 768px, la recherche, le menu et le score tiennent sur une ligne et un panneau de 420px laisse le terrain visible ; à 1024px, les quatre joueurs de la ligne arrière ont chacun environ 250px. Ce sont les seuils `md` et `lg` déjà utilisés par la barre de navigation.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - Accessibilité : chaque poste est un bouton avec un libellé complet (numéro, poste, joueur ou « vide ») ; utilisable au clavier seul ; panneau en `<dialog>` natif (Échap ferme, le focus revient sur le poste) ; zones cliquables d'au moins 44px.
  - Performance : liste des joueurs générée une fois à partir d'ESPN et enregistrée dans le projet (saison terminée), aucun appel d'API à l'affichage.
  - Sémantique : un `h1`, la composition sous forme de liste ordonnée de 15 éléments, des champs de formulaire avec `label`.
  - Typage : types TypeScript pour les joueurs et l'équipe, pas de `any` ; données relues dans le navigateur vérifiées avant usage.
- **Critères d'acceptation** :
  - [ ] 15 postes numérotés de 1 à 15, placés comme sur la maquette, avec un maillot aux couleurs du club.
  - [ ] La recherche trouve un joueur de n'importe quel club et le place à l'un de ses postes.
  - [ ] Le score total change quand on change un joueur, et son barème est affiché comme non officiel.
  - [ ] Un clic sur un poste propose uniquement des joueurs qui ont été titulaires à ce poste, avec recherche par nom et filtre par club.
  - [ ] Un même joueur ne peut pas occuper deux postes.
  - [ ] On peut nommer son équipe, remplacer un joueur, le retirer et tout effacer.
  - [ ] La composition est conservée après rechargement de la page (stockage du navigateur).
  - [ ] Aucun défilement horizontal à 320px.

### 2. Prompt

> maintenant je veux m'attaquer à mon XV qui permet de choisir son propre xv et choisi sa propre équipe

Puis, avec une capture de la maquette (recherche, menu « Top 14 », score total, terrain avec les 15 postes) :

> tout les club, à la place des cercle mets des maillots

### 3. Analyse du résultat

> Rempli par Claude à partir de ce qui a été généré et changé ; à relire et compléter.

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Cercles numérotés de la maquette | Corrigé | Remplacés par des maillots SVG aux couleurs du club, à la demande de l'utilisateur |
| Lire les effectifs sur ESPN à chaque affichage | Rejeté | Il faut 185 requêtes pour les obtenir ; la saison est terminée, donc un script génère `lib/data/players-top14.json` une seule fois |
| Couleurs de club fournies par ESPN | Rejeté | Fausses pour des maillots (Toulouse en noir, UBB en bleu foncé) ; les 14 clubs sont définis dans `lib/club-colors.ts` |
| Score total « 1 847 pts » de la maquette | Corrigé | Aucune source ne fournit ce score ; barème calculé à partir des stats ESPN et affiché comme non officiel |
| Équipe lue dans `localStorage` avec `useSyncExternalStore` | Conservé | Pas d'écart d'hydratation ; les données relues sont vérifiées (essai avec un contenu corrompu) |
| Panneau en `<dialog>` natif | Conservé | Échap et retour du focus gérés par le navigateur |
| Mention « au n°15, le déplacer » coupée par `truncate` | Corrigé | L'action était illisible dans le panneau ; le texte passe maintenant à la ligne |
| Ligne médiane du terrain à 50 % | Corrigé | Placée à 43 % pour suivre la maquette (elle longe la troisième ligne) |

### 4. Vérification

- [x] Testé à 320px, 768px, 1280px (fait par moi, sans problème constaté)
- [x] Testé au clavier (fait par moi, sans problème constaté)
- [x] Testé avec agrandissement à 200 % (fait par moi, sans problème constaté)
- [x] `npm run build` sans erreur (lancé avec `npx next build`)
- Autres (contrôles automatiques de Claude dans Chrome sans interface, qui ne remplacent pas les tests ci-dessus) :
  - Aucun défilement horizontal à 320, 390 et 768px.
  - Choix d'un joueur, recherche, « Tout effacer », conservation après rechargement, déplacement d'un joueur sans doublon, filtre par club.
  - Entrée ouvre le panneau, Échap le ferme et le focus revient sur le poste.
  - Aucune erreur JavaScript ; `tsc` et `eslint` sans erreur sur les fichiers de la page.

## Entrée 2 — Bannière d'accueil et photos des actualités

### 1. Spécification (rédigée avant le prompt)

> Brouillon proposé par Claude, modifié avant le code : la photo fournie (736 × 416, droits incertains) est remplacée par une photo libre en haute définition, à la demande de l'utilisateur. Cette réponse a été prise comme validation du reste.

- **Objectif** : remplacer le carrousel d'accueil par une bannière avec une photo libre de l'équipe de France pendant l'hymne (Italie – France, 2023) et le seul titre « RugbyHub » ; remplacer les fonds unis des 4 actualités (cartes et pages article) par des photos en rapport.
- **Comportement responsive** (mobile d'abord) :
  - Petit écran (< 768px) : bannière au format 3/2 (celui de la photo), pour voir toute la ligne de joueurs ; titre en haut, sur le public ; cartes sur 1 colonne, puis 2 à partir de 640px.
  - Moyen écran (768px à 1023px) : bannière de 28rem de haut ; cartes sur 2 colonnes.
  - Grand écran (≥ 1024px) : bannière de 40rem de haut, recadrée en gardant les visages ; cartes sur 4 colonnes.
  - Justification des seuils : sous 768px, une hauteur fixe couperait les joueurs sur les côtés ; au-delà, le 3/2 prendrait tout l'écran, d'où une hauteur fixée. Les colonnes gardent les seuils actuels (640px et 1024px), pour que chaque carte reste d'environ 250px au moins.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - Accessibilité : titre en `h1` lisible grâce à un dégradé ; texte alternatif décrivant chaque photo.
  - Performance : `next/image` avec `sizes` adaptés ; seule la bannière est préchargée.
  - Droits : photos d'actualité sous licence libre (Wikimedia Commons), auteur et licence affichés sur la bannière et sur la page article.
  - Typage : le type `Article` décrit l'image (fichier, texte alternatif, auteur, licence, source).
- **Critères d'acceptation** :
  - [ ] La bannière affiche la photo et le titre « RugbyHub », sans carrousel, texte ni bouton.
  - [ ] Les 4 cartes et les 4 pages article affichent une photo en rapport avec le sujet.
  - [ ] L'auteur et la licence de chaque photo sont visibles sur la page article.
  - [ ] Aucun défilement horizontal à 320px.
  - [ ] `npm run build` sans erreur.

### 2. Prompt

> ajoute moi cette image comme bannière à la page d'accueil et tu mets juste comme tite audessus RugbyHub et pour les actualités cherche des images qui ont du lien avec l'actualtié et ajoute à la place d'un simple fond

Puis, après la spécification :

> trouve sinon une image pour la bannière

Puis, après avoir vu le résultat :

> change le logo pour que ca soit un ballon de rugby et mets le titre à gauche avec hub en dessous de rugby sur la bannière

Puis :

> le titre doit prendre toute la baniière en largeur

> je veux qu'ils soient à gauche mais qu'il prend tout la largeur

Puis, avec une capture de la bannière d'origine :

> je veux cette taille

Puis (les 8 articles en plus n’étaient pas dans la spécification, écrite pour 4) :

> créer 8 articles en plus et aggrandit le tite en fois 1.5

### 3. Analyse du résultat

> Rempli par Claude à partir de ce qui a été généré et changé ; à relire et compléter.

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Photo fournie (736 × 416) comme bannière | Rejeté | Floue sur grand écran et droits incertains ; remplacée par une photo CC BY-SA de 5724 × 3816 |
| Carrousel à 4 diapositives de l'accueil | Rejeté | L'utilisateur veut le seul titre ; le composant n'a plus besoin de `"use client"` |
| Titre en bas de la bannière | Corrigé | Sur la nouvelle photo, le bas porte les joueurs ; le titre est en haut, sur le public |
| `priority` sur `next/image` | Rejeté | Déprécié depuis Next.js 16 ; remplacé par `preload` |
| Bannière de 37rem sur grand écran | Corrigé | La signature du photographe était coupée à 1280px ; passée à 40rem |
| Photo d'article centrée | Corrigé | La tête d'un joueur était coupée ; cadrage remonté (`object-[center_20%]`) |
| Auteur et licence sur la bannière et les articles | Conservé | Demandé par la licence CC BY-SA |
| Titre centré sur une ligne | Corrigé | Demande de l'utilisateur : à gauche, « Hub » sous « Rugby » ; aligné sur le logo, sans masquer les joueurs |
| Logo de la navigation (rond et carré) | Corrigé | Demande de l'utilisateur : ballon de rugby en SVG, décoratif (`aria-hidden`), le lien garde son libellé |
| Titre à gauche de taille fixe | Corrigé | Demande de l'utilisateur : toute la largeur ; SVG qui se met à l'échelle avec la bannière, texte lisible par les lecteurs d'écran à part (`sr-only`) |
| Lettres géantes opaques | Rejeté | Elles cachaient les joueurs ; rendues semi-transparentes |
| Titre sur toute la largeur | Corrigé | Après essai, l'utilisateur a demandé la taille de la maquette d'origine : bannière de 37rem, titre de 5.5rem à gauche, centré en hauteur à partir de 768px (en haut sur mobile) |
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
  - Ordre de tabulation logique sur l'accueil : navigation, crédits de la photo, filtres, articles.
  - Aucune erreur JavaScript ; `tsc` et `eslint` sans erreur sur les fichiers modifiés.
le