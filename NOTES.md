# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

## Le HTML

## Le CSS

- Les variables CSS portent les mêmes noms que les variables de la maquette Figma (`--texte-accent`, `--surface-encart`, `--taille-xl`, `--espace-l`…). Comme ça, on passe facilement de la maquette au code.
- Les deux polices de la charte, Newsreader pour les titres et Libre Franklin pour le texte, viennent de Google Fonts. Je ne charge que les quatre graisses dont j'ai besoin (400 et 700, 600 et 800).
- Les tailles sont en `rem` pour que le zoom du navigateur marche. Les deux plus grands titres utilisent `clamp()` : ils font 44 px et 36 px sur un écran de 360 px comme dans la maquette, et rétrécissent un peu sur un écran de 320 px pour ne pas déborder.
- Le site est mobile uniquement. Les marges font 24 px, et au-delà de 36rem de large le contenu reste centré au lieu de s'étirer.
- J'ai écarté la maquette sur trois points : une couleur de survol pour les boutons (`--action-fond-survol`), qui n'existait pas ; des liens de pied de page plus hauts (44 px) pour qu'on puisse toucher dessus facilement ; la page courante du menu soulignée en plus d'être colorée.
- Les classes sont nommées en BEM (`carte__titre`, `bouton--secondaire`…).
- Difficulté : le menu ouvert de la maquette passe tout l'écran en fond sombre, en-tête compris. J'ai dû changer aussi le logo et l'icône du bouton quand le menu s'ouvre (classe `is-ouvert`).

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA
