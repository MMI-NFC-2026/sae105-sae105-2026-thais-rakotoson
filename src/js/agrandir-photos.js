/*
 * PHOTOS DES FICHES EN GRAND (ticket client n° 3)
 * Visible sur les deux fiches de cours :
 *   https://devers-thais-rakotoson.netlify.app/petits-grimpeurs.html
 *   https://devers-thais-rakotoson.netlify.app/technique-lecture-bloc.html
 * (la grande photo et les deux photos de la galerie « En images »)
 *
 * Ce que fait ce script :
 *  - transforme chaque photo de la fiche en bouton « Agrandir la photo » ;
 *  - au toucher, ouvre la photo en grand par-dessus la page, dans un <dialog> :
 *    le focus reste dans la fenêtre, et la touche Échap la ferme ;
 *  - affiche sous la photo sa légende quand elle en a une, et sa position (« 1 / 3 ») ;
 *  - les boutons « Photo précédente » / « Photo suivante » (et les flèches du clavier)
 *    passent d'une photo à l'autre ;
 *  - le bouton « Fermer » referme la fenêtre : la page n'a pas bougé et le focus revient
 *    sur la photo d'où l'on venait.
 * Sans JavaScript, les photos restent simplement affichées dans la fiche.
 */

const photos = document.querySelectorAll('.fiche__img, .galerie__img');

if (photos.length > 0) {
  let photoActuelle = 0;
  let declencheur = null;

  // La fenêtre est construite ici : sans JavaScript, elle n'existerait pas pour rien
  const visionneuse = document.createElement('dialog');
  visionneuse.className = 'visionneuse';
  visionneuse.setAttribute('aria-label', 'Photo en grand');
  visionneuse.innerHTML = `
    <button class="visionneuse__btn visionneuse__fermer" type="button" aria-label="Fermer et revenir à la fiche">
      <img src="medias/icones/fermer-inverse.svg" alt="" width="24" height="24">
    </button>
    <figure class="visionneuse__figure">
      <img class="visionneuse__img" src="" alt="">
      <figcaption class="visionneuse__legende"></figcaption>
    </figure>
    <div class="visionneuse__controles">
      <button class="visionneuse__btn" type="button" data-sens="-1" aria-label="Photo précédente">
        <img src="medias/icones/fleche-gauche-inverse.svg" alt="" width="24" height="24">
      </button>
      <p class="visionneuse__position" aria-live="polite"></p>
      <button class="visionneuse__btn" type="button" data-sens="1" aria-label="Photo suivante">
        <img src="medias/icones/fleche-inverse.svg" alt="" width="24" height="24">
      </button>
    </div>`;
  document.body.append(visionneuse);

  const grandeImage = visionneuse.querySelector('.visionneuse__img');
  const legende = visionneuse.querySelector('.visionneuse__legende');
  const position = visionneuse.querySelector('.visionneuse__position');

  function afficher(numero) {
    // Après la dernière photo on revient à la première, et inversement
    photoActuelle = (numero + photos.length) % photos.length;
    const photo = photos[photoActuelle];
    const figure = photo.closest('figure');
    const texte = figure ? figure.querySelector('figcaption') : null;

    grandeImage.src = photo.currentSrc || photo.src;
    grandeImage.alt = photo.alt;
    legende.textContent = texte ? texte.textContent : '';
    legende.hidden = !texte;
    position.textContent = 'Photo ' + (photoActuelle + 1) + ' / ' + photos.length;
  }

  // Chaque photo devient un bouton
  photos.forEach(function (photo, numero) {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'agrandir';
    bouton.innerHTML = '<span class="visually-hidden">Agrandir la photo : </span>';
    photo.before(bouton);
    bouton.append(photo);

    bouton.addEventListener('click', function () {
      declencheur = bouton;
      afficher(numero);
      visionneuse.showModal();
    });
  });

  visionneuse.querySelectorAll('[data-sens]').forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      afficher(photoActuelle + Number(bouton.dataset.sens));
    });
  });

  visionneuse.querySelector('.visionneuse__fermer').addEventListener('click', function () {
    visionneuse.close();
  });

  // Toucher le fond sombre, à côté de la photo, referme aussi
  visionneuse.addEventListener('click', function (evenement) {
    if (evenement.target === visionneuse) {
      visionneuse.close();
    }
  });

  visionneuse.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'ArrowLeft') afficher(photoActuelle - 1);
    if (evenement.key === 'ArrowRight') afficher(photoActuelle + 1);
  });

  // Fermeture (bouton, fond ou Échap) : le focus revient sur la photo de départ
  visionneuse.addEventListener('close', function () {
    if (declencheur) {
      declencheur.focus({ preventScroll: true });
    }
  });
}
