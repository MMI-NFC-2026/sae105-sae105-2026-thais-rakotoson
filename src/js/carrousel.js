/*
 * CARROUSEL DES COURS
 * Visible sur la page d'accueil : https://devers-thais-rakotoson.netlify.app/index.html
 * (section « Les cours de la saison »)
 *
 * Ce que fait ce script :
 *  - transforme la liste des trois cartes en carrousel : une carte à la fois,
 *    qu'on fait défiler au doigt (scroll-snap en CSS) ou avec les boutons ;
 *  - affiche les boutons « Cours précédent » / « Cours suivant » et le compteur « 1 / 3 »,
 *    cachés dans le HTML (attribut hidden) tant que le script n'a pas démarré ;
 *  - met à jour le compteur, lu par les lecteurs d'écran (aria-live), à chaque changement ;
 *  - désactive le bouton précédent sur la première carte et le bouton suivant sur la dernière.
 *  - quand un bouton se désactive, le focus passe sur l'autre (il ne se perd pas).
 * Sans JavaScript, les trois cartes restent simplement l'une sous l'autre.
 */

const carrousel = document.querySelector('.carrousel');

if (carrousel) {
  const piste = carrousel.querySelector('.carrousel__piste');
  const cartes = piste.querySelectorAll('.cartes__item');
  const controles = carrousel.querySelector('.carrousel__controles');
  const boutons = carrousel.querySelectorAll('.carrousel__btn');
  const position = carrousel.querySelector('.carrousel__position');
  const animationsReduites = window.matchMedia('(prefers-reduced-motion: reduce)');
  let carteActuelle = 0;

  carrousel.classList.add('is-actif');
  controles.hidden = false;

  function mettreAJour() {
    position.textContent = carteActuelle + 1;
    boutons[0].disabled = carteActuelle === 0;
    boutons[1].disabled = carteActuelle === cartes.length - 1;
  }

  function allerA(numero) {
    carteActuelle = Math.max(0, Math.min(numero, cartes.length - 1));
    piste.scrollTo({
      left: cartes[carteActuelle].offsetLeft - piste.offsetLeft,
      behavior: animationsReduites.matches ? 'auto' : 'smooth'
    });
    mettreAJour();
  }

  boutons.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      allerA(carteActuelle + Number(bouton.dataset.sens));
      // Au bout du carrousel le bouton se désactive : on garde le focus sur l'autre bouton
      if (bouton.disabled) {
        (bouton === boutons[0] ? boutons[1] : boutons[0]).focus();
      }
    });
  });

  // Quand on fait défiler au doigt, on retrouve la carte affichée
  piste.addEventListener('scroll', function () {
    const pas = cartes[1].offsetLeft - cartes[0].offsetLeft; // largeur d'une carte + l'écart
    const numero = Math.round(piste.scrollLeft / pas);
    if (numero !== carteActuelle) {
      carteActuelle = numero;
      mettreAJour();
    }
  });

  mettreAJour();
}
