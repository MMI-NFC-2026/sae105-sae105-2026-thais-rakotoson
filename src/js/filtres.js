/*
 * FILTRES ET RECHERCHE DES COURS
 * Visible sur la page des cours : https://devers-thais-rakotoson.netlify.app/cours.html
 * (et après une recherche depuis le menu, par exemple https://devers-thais-rakotoson.netlify.app/cours.html?q=enfants)
 *
 * Ce que fait ce script :
 *  - filtre les cartes selon le public et le niveau choisis, sans recharger la page ;
 *  - garde les choix dans l'adresse de la page (?public=…&niveau=…), qu'on peut donc partager ;
 *  - lit le mot cherché dans le menu (?q=…) et ne montre que les cours qui le contiennent,
 *    sans tenir compte des majuscules ni des accents ;
 *  - après une recherche, ajoute un lien « Effacer la recherche » ;
 *  - met à jour le compteur « N cours », lu par les lecteurs d'écran (aria-live).
 * Sans JavaScript, le formulaire recharge la page et tous les cours restent affichés.
 */

const formulaire = document.querySelector('.filtres');

if (formulaire) {
  const cartes = document.querySelectorAll('.cartes__item');
  const compteur = document.querySelector('#compteur');
  const choixPublic = formulaire.querySelector('#filtre-public');
  const choixNiveau = formulaire.querySelector('#filtre-niveau');
  const parametres = new URLSearchParams(window.location.search);
  const recherche = (parametres.get('q') || '').trim();

  compteur.setAttribute('aria-live', 'polite');

  // Après une recherche, un lien permet de revenir à tous les cours
  if (recherche !== '') {
    const lienTous = document.createElement('a');
    lienTous.href = 'cours.html';
    lienTous.className = 'compteur__lien';
    lienTous.textContent = 'Effacer la recherche et voir tous les cours';
    compteur.after(lienTous);
  }
  choixPublic.value = parametres.get('public') || '';
  choixNiveau.value = parametres.get('niveau') || '';

  // « Découverte » et « decouverte » deviennent pareils
  function simplifier(texte) {
    return texte.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function filtrer() {
    let nombre = 0;

    cartes.forEach(function (carte) {
      const bonPublic = choixPublic.value === '' || carte.dataset.public.split(' ').includes(choixPublic.value);
      const bonNiveau = choixNiveau.value === '' || carte.dataset.niveau === choixNiveau.value;
      // On cherche dans le texte de la carte et dans son public (« enfants » trouve les Petits grimpeurs)
      const bonMot = recherche === '' || simplifier(carte.textContent + ' ' + carte.dataset.public).includes(simplifier(recherche));
      const visible = bonPublic && bonNiveau && bonMot;

      carte.hidden = !visible;
      if (visible) {
        nombre = nombre + 1;
      }
    });

    let texte = nombre + ' cours';
    if (nombre === cartes.length) {
      texte = texte + ' cette saison';
    } else if (nombre === 0) {
      texte = 'Aucun cours ne correspond à votre choix. Essayez un autre public, un autre niveau ou un autre mot.';
    } else {
      texte = texte + ' sur ' + cartes.length;
    }
    if (recherche !== '' && nombre > 0) {
      texte = texte + ' pour « ' + recherche + ' »';
    }
    compteur.textContent = texte;
  }

  formulaire.addEventListener('submit', function (evenement) {
    evenement.preventDefault();
    const adresse = new URLSearchParams();
    if (choixPublic.value) adresse.set('public', choixPublic.value);
    if (choixNiveau.value) adresse.set('niveau', choixNiveau.value);
    if (recherche) adresse.set('q', recherche);
    history.replaceState(null, '', adresse.toString() ? '?' + adresse : window.location.pathname);
    filtrer();
  });

  filtrer();
}
