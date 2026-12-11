# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- J'ai intégré les huit écrans de la maquette Figma (les sept pages et la 404) en reprenant ses variables : couleurs, tailles, espacements.
- Ce qui manquait à la maquette, je l'ai ajouté dans Figma aussi, pour qu'elle reste fidèle au site : le champ de recherche du menu, les logos des partenaires, l'affiche de la vidéo et le plan d'accès.
- Après les retours du prof sur la maquette, j'ai fait ces changements :
  - j'ai mis la lettrine sur les chapôs de toutes les pages intérieures, pas seulement sur « Petits grimpeurs » ;
  - j'ai équilibré les titres sur deux lignes ;
  - j'ai remplacé tous les emplacements gris par les vraies photos, les logos et le plan ;
  - j'ai ajouté les questions de la séance d'essai (ticket n° 2) et la photo agrandie (ticket n° 3, page Composants).
- Les cartes de cours, l'en-tête et le pied de page étaient déjà des instances des composants « Carte atelier », « En-tête » et « Pied de page » sur tous les écrans.
- La maquette annonçait une vidéo de « 1 min 10 ». Sur Pexels, les clips de salle de bloc font 20 à 30 secondes. J'en ai pris un de 28 s, et la légende donne la vraie durée.

## Le HTML

- Chaque page a un seul `h1` et des titres dans l'ordre. J'ai choisi des balises qui ont du sens : `nav` pour le menu et le fil d'Ariane, `article` pour les cartes et les fiches, `dl` pour les infos pratiques, `address` pour les coordonnées, `figure` pour la vidéo et les témoignages.
- L'en-tête et le pied de page sont identiques sur toutes les pages.
- Les photos du kit ne correspondaient pas toujours à leur description, donc j'ai écrit les `alt` en regardant les images elles-mêmes.
- La 404 utilise des chemins absolus (`/medias/…`), parce qu'elle peut s'afficher à n'importe quelle adresse du site.
- Le formulaire de contact est prêt pour Netlify (`data-netlify="true"`).

## Le CSS

- Les variables CSS portent les mêmes noms que les variables de la maquette Figma (`--texte-accent`, `--surface-encart`, `--taille-xl`, `--espace-l`…). Comme ça, on passe facilement de la maquette au code.
- Les deux polices de la charte, Newsreader pour les titres et Libre Franklin pour le texte, viennent de Google Fonts. Je ne charge que les quatre graisses dont j'ai besoin (400 et 700, 600 et 800).
- Les tailles sont en `rem` pour que le zoom du navigateur marche. Les deux plus grands titres utilisent `clamp()` : ils font 44 px et 36 px sur un écran de 360 px comme dans la maquette, et rétrécissent un peu sur un écran de 320 px pour ne pas déborder.
- Le site est mobile uniquement. Les marges font 24 px. Sur un écran plus large qu'un téléphone, toute la page (en-tête, menu, photo agrandie et pied de page compris) garde une largeur de 30rem (480 px), centrée sur un fond plus sombre : on voit le site comme sur un téléphone au lieu de le voir étiré.
- J'ai écarté la maquette sur trois points : une couleur de survol pour les boutons (`--action-fond-survol`), qui n'existait pas ; des liens de pied de page plus hauts (44 px) pour qu'on puisse toucher dessus facilement ; la page courante du menu soulignée en plus d'être colorée.
- Les classes sont nommées en BEM (`carte__titre`, `bouton--secondaire`…).
- Difficulté : le menu ouvert de la maquette passe tout l'écran en fond sombre, en-tête compris. J'ai dû changer aussi le logo et l'icône du bouton quand le menu s'ouvre (classe `is-ouvert`).

## Le défi de ma charte

- **Lettrine** sur le chapô de l'accueil, des deux fiches de cours et des pages « Les cours », « L'association » et « Contact » : `::first-letter` avec `initial-letter: 2`, en Newsreader 800 et en couleur accent, comme dans la maquette. Elle occupe exactement deux lignes du chapô.
- Difficulté : Firefox ne connaît pas `initial-letter`. Avec `@supports not (…)`, je lui donne à la place une lettrine flottante de 64 px (`float: left`), presque identique.
- La lettrine est faite en CSS, donc la première lettre reste dans le texte. Un lecteur d'écran lit « Un cours… » normalement, et pas « U… n cours ».
- **Titres équilibrés** : `text-wrap: balance` sur tous les titres, pour éviter un mot tout seul sur la dernière ligne.
- **Césure** : `hyphens: auto` sur les paragraphes. Elle ne marche que parce que les pages déclarent `lang="fr"`.

## L’accessibilité

- Un lien d'évitement « Aller au contenu » apparaît au clavier.
- Le contour de focus est visible partout, en clair sur les fonds sombres.
- Toutes les cibles tactiles font au moins 44 px, et les boutons 48 px comme dans la maquette.
- Menu : `aria-expanded`, fermeture avec Échap, et le reste de la page devient `inert` tant qu'il est ouvert.
- Carrousel : les boutons s'appellent « Cours précédent » et « Cours suivant », et le compteur est lu par les lecteurs d'écran (`aria-live`). Au bout du carrousel, un bouton se désactive : le focus passe alors sur l'autre bouton au lieu de se perdre.
- Formulaire : les trois questions pour la séance d'essai (ticket n° 2) sont regroupées dans un `fieldset` avec sa `legend`, et « A déjà grimpé ? » est un groupe de boutons radio.
- Formulaire : chaque champ a son `label`, l'aide est reliée au champ (`aria-describedby`), et un champ n'est signalé en erreur qu'après avoir été rempli (`:user-invalid`).
- La vidéo n'a pas de son, donc pas de sous-titres : il n'y a rien à transcrire. La légende sous la vidéo décrit ce qu'on y voit, pour les personnes qui ne la voient pas.
- Les animations sont coupées si l'utilisateur l'a demandé (`prefers-reduced-motion`).
- J'ai vérifié qu'aucune page ne déborde sur un écran de 320 px.

## Le poids des pages

- Les photos sont redimensionnées à 800 px de large (1200 px pour l'accroche) et compressées en JPEG.
- Les icônes et les logos des partenaires sont en SVG, à moins de 2 Ko chacun. Le plan d'accès est un extrait de carte OpenStreetMap enregistré en JPEG (43 Ko), plutôt qu'une carte interactive qui chargerait des dizaines de fichiers.
- `loading="lazy"` sur les images en bas de page, et `width` et `height` partout pour que la page ne saute pas pendant le chargement.
- La vidéo pèse 3,7 Mo, mais elle a `preload="none"` : tant qu'on n'appuie pas sur lecture, seule son affiche (50 Ko) est chargée.
- Je ne charge que quatre graisses de police.
- Sans compter les polices, les pages pèsent de 39 Ko (mentions légales) à 373 Ko (les cours, avec ses six photos).

## Le JavaScript

Quatre scripts dans `src/js/`, chargés avec `defer`. Chacun commence par un commentaire qui donne l'adresse de la page où on le voit.

- `menu.js` : le menu rétractable, sur toutes les pages.
- `carrousel.js` : le carrousel des cours de l'accueil. Les cartes défilent au doigt grâce à `scroll-snap` en CSS, et le script ajoute les boutons et le compteur.
- `filtres.js` : les filtres de la page des cours (public, niveau) et la recherche du menu (`cours.html?q=…`), sans tenir compte des accents.
- `agrandir-photos.js` (ticket client n° 3) : sur les deux fiches, chaque photo s'ouvre en grand par-dessus la page, avec sa légende et des boutons précédente / suivante / fermer. J'ai utilisé un `<dialog>` ouvert avec `showModal()` : le focus reste dedans et Échap le ferme sans code en plus. À la fermeture, je rends le focus à la photo de départ, et la page ne défile pas derrière (`body:has(.visionneuse[open])`), donc on revient au même endroit.
- Tout marche aussi sans JavaScript : les cartes restent l'une sous l'autre, le formulaire de filtre recharge la page, et les boutons du carrousel restent cachés (`hidden`).
- Difficulté : le compteur du carrousel doit suivre aussi quand on fait défiler au doigt. Je retrouve la carte affichée à partir de `scrollLeft`, en comptant l'écart entre les cartes.

## L’IA
