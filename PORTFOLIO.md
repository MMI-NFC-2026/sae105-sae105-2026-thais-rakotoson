# Point portfolio — SAÉ 105

<!-- BROUILLON : les preuves sont remplies, à toi de choisir tes niveaux et d'écrire la trace.
     Niveaux possibles : « pas abordé », « fait avec aide », « fait seul », « je sais l'expliquer ».
     Un niveau sans preuve ne compte pas. Supprime ce commentaire quand c'est fini. -->

## Mes apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | _à choisir_ | Travail sur une branche `integration` séparée de `main`, avec des commits courts qui décrivent ce qu'ils font (par ex. `14c901e` « Remplace le plan d'accès schématique par un extrait de carte OpenStreetMap »). Les tickets sont fermés depuis les commits : `02be577` (`closes #2`) et `2a62e23` (`closes #3`). Les vérifications sont faites en local dans le navigateur avant la mise en ligne. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | _à choisir_ | `index.html` l. 18 à 150 : `header`, `nav` avec `aria-label`, `main`, `section` reliées à leur titre par `aria-labelledby`, `article` pour les cartes, `figure` pour le témoignage, `footer`. Dans `contact.html` l. 59 à 79, chaque champ du formulaire a son `label`, son `autocomplete` et `required` quand il est obligatoire. Pour la fluidité, `src/css/style.css` l. 55-56 utilise des tailles en `clamp()`. Le défi est l. 179 (`text-wrap: balance`), l. 210 (`hyphens: auto`) et l. 929 à 944 (lettrine `initial-letter`, avec une solution de secours `@supports`). |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | _à choisir_ | Les cartes de `cours.html` portent leurs données dans des attributs : l. 89 `data-public="enfants" data-niveau="decouverte"`. `src/js/filtres.js` l. 23 et 48 à 53 lit ces données (`dataset`) et la recherche du menu (`URLSearchParams`), puis masque les cartes qui ne correspondent pas. Les autres interactions : `src/js/menu.js` l. 22 et 32 (menu avec `aria-expanded`), `src/js/carrousel.js` (carrousel de l'accueil), `src/js/agrandir-photos.js` l. 79 (photos en grand avec `showModal()`). |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | _à choisir_ | Mise en ligne sur Netlify : https://devers-escalade.netlify.app. Formulaire de contact géré par Netlify (`contact.html` l. 59, `data-netlify="true"`). L'hébergeur est indiqué dans les mentions légales (`mentions-legales.html` l. 65, commit `76c63ba`). _Ajouter une capture du déploiement réussi et le tag de rendu._ |

## Ma trace

<!-- Choisis UN moment. Quelques pistes trouvées dans l'historique :
     - le plan d'accès vide sur la page Contact, remplacé par un extrait de carte OpenStreetMap
       au lieu d'une carte interactive, pour garder une page légère (`14c901e`, NOTES.md « Le poids des pages ») ;
     - les retours du prof sur la maquette Figma (lettrine, titres équilibrés, photos, composants),
       reportés dans le site (`af53251`, `d1ceea5`) ;
     - les sous-titres de la vidéo retirés parce qu'elle n'a pas de son, et remplacés par une légende
       qui la décrit (`a06d430`, NOTES.md « L'accessibilité ») ;
     - le choix d'un site « téléphone seulement », gardé dans une colonne de 30rem sur grand écran (`225b4d1`). -->

**Le moment** (2 lignes : quoi, quand, sur quelle page)

_À écrire._

**Pourquoi ce choix** (4 ou 5 lignes : pourquoi, comment je m'y suis pris, ce que je ferais autrement)

_À écrire._

**La composante essentielle qu'il illustre**

_À écrire._
