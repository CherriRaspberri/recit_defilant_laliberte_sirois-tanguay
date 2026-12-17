export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  console.log(chapter);

  // ${chapter}

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
   <div class="ch01-content-container" id="ch01-content-container">
                <div class="text-box contrail-one-regular" id="ch01-text">

                    <p id="ch01-p1">
                       ${chapter.contenu.blocs[1]["textes"][0]}
                    </p>

                    <p id="${chapter.contenu.blocs[1]["ids-texte"][1]}">
                       ${chapter.contenu.blocs[1]["textes"][1]}
                    </p>

                     <p id="${chapter.contenu.blocs[1]["ids-texte"][2]}">
                       ${chapter.contenu.blocs[1]["textes"][2]}
                    </p>

                </div>

                <div class="images_ch1" id="images_ch1">
                <div class="ecran-noir-tv"></div>
                <img src="${chapter.contenu.blocs[2]["medias"][0]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][0]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][0]["id"]}">
                <img src="${chapter.contenu.blocs[2]["medias"][1]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][1]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][1]["id"]}">
                <img src="${chapter.contenu.blocs[2]["medias"][2]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][2]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][2]["id"]}">
                <img src="${chapter.contenu.blocs[2]["medias"][3]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][3]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][3]["id"]}">
                </div>
                </div>
            </div>
  `;
}



// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate() {
  gsap.registerPlugin(ScrollTrigger);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Si mouvement réduit : évite les translations
  if (reducedMotion) {
    // Affiche directement les éléments sans mouvement ni translation
    gsap.set("#ch01-title, #ch01-content-container, #ch01-text p, #ch01 img", {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      clearProps: "transform"
    });
    return;
  }

// État initial : le titre reste visible en permanence
gsap.set("#ch01-title", { opacity: 1, y: 0 });
gsap.set("#ch01-p1, #ch01-p2, #ch01-p3", { opacity: 0, y: 20 });
gsap.set("#piscine", { opacity: 0, scaleX: 0.01, scaleY: 0.2 });
gsap.set("#homme, #nettoyeur", { opacity: 0 });

const tlCh01 = gsap.timeline({
  scrollTrigger: {
    trigger: "#ch01",
    start: "top top",
    end: "+=350%",
    pin: true,
    scrub: 1
  }
});

// ÉTAPE 1 : Apparition en fondu de p1 + allumage de la télé avec #piscine
tlCh01.to("#ch01-p1", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#piscine", {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    duration: 0.6,
    ease: "power2.out"
  }, "<")

  .to({}, { duration: 1 })

  // ÉTAPE 2 : p1 s'efface, p2 apparaît + #homme remplace #piscine dans la télé
  .to("#ch01-p1", {
    opacity: 0,
    y: -20,
    duration: 0.6,
    ease: "power2.in"
  })
  .to("#piscine", { opacity: 0, duration: 0.5 }, "<")
  .to("#ch01-p2", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#homme", { opacity: 1, duration: 0.6 }, "<")

  .to({}, { duration: 1 })

  // ÉTAPE 3 : p2 s'efface, p3 apparaît + #nettoyeur remplace #homme dans la télé
  .to("#ch01-p2", {
    opacity: 0,
    y: -20,
    duration: 0.6,
    ease: "power2.in"
  })
  .to("#homme", { opacity: 0, duration: 0.5 }, "<")
  .to("#ch01-p3", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .to("#nettoyeur", { opacity: 1, duration: 0.6 }, "<")

  .to({}, { duration: 0.8 });

  }

