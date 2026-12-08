# Dévers — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `cours.html` | Les cours |
| Fiche 1 | `petits-grimpeurs.html` | — |
| Fiche 2 | `technique-lecture-bloc.html` | — |
| Présentation | `l-association.html` | L’association |
| Contact | `contact.html` | Contact |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Dévers (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les cours · L’association · Contact · Mentions légales

**Pied de page**
- Dévers
- Salle d’escalade associative
- 18 rue de la Halle, 25200 Grand-Charmont
- du lundi au vendredi, 17 h – 22 h · samedi et dimanche, 10 h – 19 h
- Courriel : salut@devers-escalade.fr
- Téléphone : 03 53 01 00 77
- Liens : Les cours · L’association · Contact · Mentions légales
- © 2027 Dévers — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Escalade associative
- Titre : Des prises, des copains, et le sol jamais très loin.
- Chapô : Une salle de bloc de 600 m² gérée par ses grimpeurs : 250 blocs renouvelés chaque mois, des cours pour tous les âges et un tarif qui ne vous fera pas tomber.
- Bouton : Voir les cours
- Photo : `medias/accroche.jpg` — une grimpeuse de dos sur un mur de bloc coloré.

**La liste**
- Titre : Les cours de la saison
- Intro : De septembre à juin, hors vacances scolaires. La séance d’essai est offerte.
- Trois cartes :
  - **Petits grimpeurs**
    - Étiquette : Découverte
    - Ligne 1 : Mercredi · 14 h – 15 h 30
    - Ligne 2 : 6 à 11 ans
    - Photo : `medias/item-1-petits-grimpeurs.jpg` — un enfant sur un mur d’escalade, prises colorées
  - **Premiers pas adultes**
    - Étiquette : Découverte
    - Ligne 1 : Mardi · 19 h – 20 h 30
    - Ligne 2 : Adultes débutants
    - Photo : `medias/item-3-premiers-pas-adultes.jpg` — un adulte qui débute, un moniteur à côté
  - **Technique et lecture de bloc**
    - Étiquette : Progression
    - Ligne 1 : Jeudi · 19 h – 21 h
    - Ligne 2 : Adultes
    - Photo : `medias/item-4-technique-et-lecture-de-bloc.jpg` — une grimpeuse sous un mur en dévers
- Bouton : Les 6 cours

**Votre première séance**
1. **Vous réservez une séance d’essai** — Gratuite, avec un moniteur, pour découvrir la salle et ses règles.
2. **Vous apprenez à tomber** — C’est le premier geste : se réceptionner sur le tapis sans se faire mal.
3. **Vous grimpez** — Les premiers blocs se montent presque comme une échelle. Les autres, ça viendra.

**Témoignage**
- Citation : « J’avais le vertige en haut d’un escabeau. Aujourd’hui, je passe mes jeudis soir la tête en bas sous le dévers. »
- Auteur : Karine, adhérente depuis 2025

**Appel final**
- Titre : Adhérer : 180 € l’année
- Texte : L’adhésion donne un accès libre à la salle tous les jours, la location de chaussons à moitié prix et des réductions sur les cours. Tarif réduit à 120 € pour les moins de 18 ans et les étudiants.
- Bouton : Réserver une séance d’essai

## Les cours — `cours.html`

- Fil d’Ariane : Accueil  /  Les cours
- Titre : Les cours
- Intro : Tous les cours sont encadrés par un moniteur diplômé d’État. Le prix comprend le matériel : seuls les chaussons sont à prévoir, et ils se louent sur place.

**Les filtres** — légende : Filtrer les cours
- Public ▾ : Tous · Enfants · Ados · Adultes · Familles
- Niveau ▾ : Tous · Découverte · Progression · Perfectionnement
- Bouton : Filtrer

- Compteur : 6 cours cette saison

**Les 6 cartes** (la maquette n’en montre que trois)
- **Petits grimpeurs**
  - Étiquette : Découverte
  - Ligne 1 : Mercredi · 14 h – 15 h 30
  - Ligne 2 : 6 à 11 ans
  - Photo : `medias/item-1-petits-grimpeurs.jpg` — un enfant sur un mur d’escalade, prises colorées
- **Ados en bloc**
  - Étiquette : Progression
  - Ligne 1 : Mercredi · 16 h – 18 h
  - Ligne 2 : 12 à 17 ans
  - Photo : `medias/item-2-ados-en-bloc.jpg` — un adolescent en plein mouvement sur un bloc
- **Premiers pas adultes**
  - Étiquette : Découverte
  - Ligne 1 : Mardi · 19 h – 20 h 30
  - Ligne 2 : Adultes débutants
  - Photo : `medias/item-3-premiers-pas-adultes.jpg` — un adulte qui débute, un moniteur à côté
- **Technique et lecture de bloc**
  - Étiquette : Progression
  - Ligne 1 : Jeudi · 19 h – 21 h
  - Ligne 2 : Adultes
  - Photo : `medias/item-4-technique-et-lecture-de-bloc.jpg` — une grimpeuse sous un mur en dévers
- **Entraînement compétition**
  - Étiquette : Perfectionnement
  - Ligne 1 : Lundi · 18 h – 20 h
  - Ligne 2 : Dès 14 ans, sur sélection
  - Photo : `medias/item-5-entrainement-competition.jpg` — un grimpeur suspendu par les doigts
- **Grimpe en famille**
  - Étiquette : Découverte
  - Ligne 1 : Samedi · 10 h – 11 h 30
  - Ligne 2 : Un adulte et un enfant dès 4 ans
  - Photo : `medias/item-6-grimpe-en-famille.jpg` — un parent et un enfant au pied d’un mur

## Fiche 1 — `petits-grimpeurs.html`

- Fil d’Ariane : Accueil  /  Les cours  /  Petits grimpeurs
- Étiquette : Découverte
- Titre : Petits grimpeurs
- Chapô : Un cours pour découvrir l’escalade par le jeu : grimper, tomber sans peur, trouver son chemin dans un bloc. À la fin de l’année, ils vous dépasseront.
- Photo : `medias/item-1-petits-grimpeurs.jpg` — un enfant sur un mur d’escalade, prises colorées
  - Légende : Les petits grimpeurs sur le mur des débutants.

**Infos pratiques**
- Public : enfants de 6 à 11 ans
- Niveau : découverte, aucune expérience demandée
- Créneau : mercredi, 14 h – 15 h 30
- Durée : 30 séances, de septembre à juin
- Tarif : 210 € l’année, chaussons prêtés
- Bouton : Réserver une séance d’essai

**Ce qu’ils vont apprendre**
- Se réceptionner sur le tapis en toute sécurité
- Lire un bloc avant de le grimper
- Pousser sur les jambes plutôt que tirer sur les bras
- Respecter les autres grimpeurs et attendre son tour

**À apporter**

Une tenue souple, une bouteille d’eau et un goûter. Les chaussons sont prêtés toute l’année.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — des chaussons d’escalade et de la magnésie
- Photo : `medias/fiche-1-galerie-2.jpg` — un groupe d’enfants assis devant un mur

**Un autre cours ?**
- **Technique et lecture de bloc**
  - Étiquette : Progression
  - Ligne 1 : Jeudi · 19 h – 21 h
  - Ligne 2 : Adultes
  - Photo : `medias/item-4-technique-et-lecture-de-bloc.jpg` — une grimpeuse sous un mur en dévers

## Fiche 2 — `technique-lecture-bloc.html`

- Fil d’Ariane : Accueil  /  Les cours  /  Technique et lecture de bloc
- Étiquette : Progression
- Titre : Technique et lecture de bloc
- Chapô : Vous grimpez depuis quelques mois et vous plafonnez ? Ce cours travaille ce qui fait la différence : les pieds, l’équilibre, et la lecture du passage avant d’y aller.
- Photo : `medias/item-4-technique-et-lecture-de-bloc.jpg` — une grimpeuse sous un mur en dévers
  - Légende : Lecture d’un bloc avant l’essai, sous le grand dévers.

**Infos pratiques**
- Public : adultes
- Niveau : progression : vous grimpez déjà en autonomie
- Créneau : jeudi, 19 h – 21 h
- Durée : cycles de 10 séances
- Tarif : 120 € le cycle pour les adhérents
- Bouton : S’inscrire au prochain cycle

**Ce que vous allez apprendre**
- Poser les pieds avec précision, en silence
- Utiliser les talons et les crochets de pointe
- Lire un bloc et prévoir sa séquence de mouvements
- Doser son effort pour enchaîner plusieurs essais

**À apporter**

Vos chaussons, de la magnésie si vous en utilisez, et un carnet pour noter vos blocs : on les oublie vite.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des mains couvertes de magnésie sur une prise
- Photo : `medias/fiche-2-galerie-2.jpg` — un grimpeur qui observe le mur, bras croisés

**Un autre cours ?**
- **Petits grimpeurs**
  - Étiquette : Découverte
  - Ligne 1 : Mercredi · 14 h – 15 h 30
  - Ligne 2 : 6 à 11 ans
  - Photo : `medias/item-1-petits-grimpeurs.jpg` — un enfant sur un mur d’escalade, prises colorées

## L’association — `l-association.html`

- Fil d’Ariane : Accueil  /  L’association
- Titre : L’association
- Chapô : Dévers est une association de grimpeurs créée en 2015 : 450 adhérents, une salle de bloc ouverte sept jours sur sept, et des bénévoles qui ouvrent eux-mêmes les blocs.
- Vidéo : Une séance de bloc — 1 min 10, sous-titrée (à trouver sur Pexels, recherche : « bouldering gym climbing »)

**Notre histoire**

Avant Dévers, les grimpeurs du Pays de Montbéliard faisaient une heure de route pour trouver une salle. En 2015, une bande d’amis a loué un ancien entrepôt et construit les premiers murs pendant six mois de week-ends.

Les murs ont grandi avec l’association : un grand dévers, une zone pour les enfants, un espace d’entraînement. Les blocs sont toujours démontés et remontés par les bénévoles, chaque mois, couleur par couleur.

**Citation**
- « Un bloc, c’est un problème à résoudre. Et on le résout rarement seul : quelqu’un, en bas, a toujours une idée. »
- — Antoine Mercier, ouvreur bénévole

**L’équipe**
- Hugo Tisserand — Président
- Sarah Lopez — Monitrice diplômée d’État
- Antoine Mercier — Ouvreur bénévole

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Vertical Shop
- Les Prises du Jura
- Cabinet de kinésithérapie du Parc
- Ensemble Sport Adapté

## Contact — `contact.html`

- Fil d’Ariane : Accueil  /  Contact
- Titre : Contact
- Intro : Une question sur un cours, une séance d’essai, un anniversaire à la salle ? Écrivez-nous : nous répondons sous 48 heures.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Séance d’essai · Inscription à un cours · Anniversaire ou groupe · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 18 rue de la Halle, 25200 Grand-Charmont
- du lundi au vendredi, 17 h – 22 h · samedi et dimanche, 10 h – 19 h
- salut@devers-escalade.fr
- 03 53 01 00 77
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Dévers, loi 1901, 18 rue de la Halle, 25200 Grand-Charmont. Directeur de la publication : Hugo Tisserand.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à salut@devers-escalade.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
