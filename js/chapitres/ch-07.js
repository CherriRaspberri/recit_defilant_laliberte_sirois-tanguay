export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
 console.log(chapter);

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
   <div class="ch07-content-container" id="ch07-content-container">
                <div class="text-box contrail-one-regular" id="ch07-text">

                    <p id="ch07-p1">
                        ${chapter}
                    </p>

                    <p id="ch07-p2">
                        Après de longues négociations, le clan des manches télescopiques et celui des nettoyeurs
                        automatiques ont finalement trouvé un terrain d'entente. Chacun a reconnu l'utilité de
                        l'autre :
                        l'automatisation pour le nettoyage quotidien du fond, et les outils manuels pour les
                        finitions
                        précises et les recoins difficiles d'accès.
                    </p>

                    <p id="ch07-p3">
                        Cette trêve semble ramener le calme autour des bassins, mais doit-on tout de même avoir peur
                        pour la suite ? Avec des technologies toujours plus autonomes et intelligentes, l'équilibre
                        entre l'humain et la machine reste fragile.
                    </p>
                </div>

                <div class="images_ch7" id="images_ch7">
                    <img src="assets/images/ch-07/rencontre_01_sans_fond.webp" alt="Conseil de personne qui discute"
                        class="rencontre" id="rencontre">
                    <img src="assets/images/ch-07/rencontre_02_sans_fond.webp" alt="Conseil de personne qui discute"
                        class="rencontre2" id="rencontre2">
                    <img src="assets/images/ch-07/acoord_sans_fond.webp" alt="Deux personnage ce serre la main"
                        class="solution" id="solution">
                    <img src="assets/images/ch-07/point-dinterrogation.webp" alt="Point d'interrogation"
                        class="point-dinterrogation" id="point-dinterrogation">
                </div>
            </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
 gsap.registerPlugin(ScrollTrigger);

// État initial : titre visible, paragraphes et les 4 images cachés en fondu
gsap.set("#ch07-title", { opacity: 1, y: 0 });
gsap.set("#ch07-p1, #ch07-p2, #ch07-p3", { opacity: 0, y: 20 });
gsap.set("#rencontre2, #rencontre, #solution, #point-dinterrogation", { opacity: 0, scale: 0.95 });

const tlCh07 = gsap.timeline({
  scrollTrigger: {
    trigger: "#ch07",
    start: "top top",
    end: "+=420%", // Légèrement rallongé pour laisser le temps aux 4 étapes d'images
    pin: true,
    scrub: 1
  }
});

// ÉTAPE 1 : Apparition de #ch07-p1 + première image (#rencontre2)
tlCh07.to("#ch07-p1", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#rencontre2", {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    ease: "power2.out"
  }, "<")

  // Pause lecture p1 avec rencontre02
  .to({}, { duration: 1 })

  // ÉTAPE 2 : #ch07-p1 RESTE à l'écran, seule l'image passe de #rencontre2 à #rencontre
  .to("#rencontre2", {
    opacity: 0,
    duration: 0.4,
    ease: "power2.in"
  })
  .to("#rencontre", {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    ease: "power2.out"
  }, "<")

  // Pause lecture p1 avec rencontre01
  .to({}, { duration: 1 })

  // ÉTAPE 3 : p1 et #rencontre s'effacent, p2 et #solution apparaissent
  .to("#ch07-p1", {
    opacity: 0,
    y: -20,
    duration: 0.6,
    ease: "power2.in"
  })
  .to("#rencontre", { opacity: 0, duration: 0.5 }, "<")
  .to("#ch07-p2", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#solution", {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    ease: "power2.out"
  }, "<")

  // Pause lecture p2
  .to({}, { duration: 1 })

  // ÉTAPE 4 : p2 et #solution s'effacent, p3 et #point-dinterrogation apparaissent
  .to("#ch07-p2", {
    opacity: 0,
    y: -20,
    duration: 0.6,
    ease: "power2.in"
  })
  .to("#solution", { opacity: 0, duration: 0.5 }, "<")
  .to("#ch07-p3", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#point-dinterrogation", {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    ease: "power2.out"
  }, "<")

  .to({}, { duration: 0.8 });

}