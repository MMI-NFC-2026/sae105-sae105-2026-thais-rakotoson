/*
 * MENU RÉTRACTABLE
 * Visible sur toutes les pages, par exemple : https://devers-thais-rakotoson.netlify.app/index.html
 * (bouton en haut à droite de l'en-tête)
 *
 * Ce que fait ce script :
 *  - ouvre et ferme le menu au clic sur le bouton, et met à jour aria-expanded ;
 *  - bloque le défilement de la page derrière le menu ouvert (classe is-menu-ouvert sur <body>) ;
 *  - rend le contenu de la page inerte (inert) tant que le menu est ouvert :
 *    la touche Tab reste dans l'en-tête et le menu ;
 *  - ferme le menu avec la touche Échap et rend le focus au bouton.
 * La transition (fondu + glissement) est en CSS, et coupée si l'utilisateur
 * a demandé à réduire les animations (prefers-reduced-motion).
 */

const entete = document.querySelector('.header');
const boutonMenu = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');
const zonesDeLaPage = document.querySelectorAll('.skip-link, main, footer');

function ouvrirMenu() {
  boutonMenu.setAttribute('aria-expanded', 'true');
  menu.classList.add('is-ouvert');
  entete.classList.add('is-ouvert');
  document.body.classList.add('is-menu-ouvert');
  zonesDeLaPage.forEach(function (zone) {
    zone.inert = true;
  });
}

function fermerMenu() {
  boutonMenu.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-ouvert');
  entete.classList.remove('is-ouvert');
  document.body.classList.remove('is-menu-ouvert');
  zonesDeLaPage.forEach(function (zone) {
    zone.inert = false;
  });
}

boutonMenu.addEventListener('click', function () {
  if (boutonMenu.getAttribute('aria-expanded') === 'true') {
    fermerMenu();
  } else {
    ouvrirMenu();
  }
});

document.addEventListener('keydown', function (evenement) {
  if (evenement.key === 'Escape' && menu.classList.contains('is-ouvert')) {
    fermerMenu();
    boutonMenu.focus();
  }
});
