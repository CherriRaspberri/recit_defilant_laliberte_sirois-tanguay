export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  console.log(chapter);

  // ${chapter}

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
   <div class="ch06-content-container" id="ch06-content-container">
                <div class="text-box contrail-one-regular" id="ch06-text">

                    <p id="ch06-p1">
                       ${chapter.contenu.blocs[1]["textes"][0]}
                    </p>

                    <p id="ch06-p2">
                       ${chapter.contenu.blocs[1]["textes"][1]}
                    </p>

                </div>

                <div class="images_ch6" id="images_ch6">
                  <h2 class="gros-mais">MAIS</h2>
                 <img src="${chapter.contenu.blocs[2]["medias"][0]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][0]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][0]["id"]}">
                <img src="${chapter.contenu.blocs[2]["medias"][1]["src"]}" 
                  alt="${chapter.contenu.blocs[2]["medias"][1]["alt"]}"
                  class="rencontre" 
                  id="${chapter.contenu.blocs[2]["medias"][1]["id"]}">
                </div>
                </div>
            </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate() {
gsap.registerPlugin(ScrollTrigger);

  // Si mouvement réduit : tout est déjà visible et le diagramme n'est pas rogné
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    gsap.set("#ch06-title, #ch06-p1, #ch06-p2, #diagramme, #conseil", {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      clearProps: "transform"
    });
    gsap.set(".gros-mais", { opacity: 0 });
    return;
  }
  
  // État initial : tout est invisible
  gsap.set("#ch06-title", { opacity: 0, y: -20 });
  gsap.set(".gros-mais", { opacity: 0, scale: 0.7 });
  gsap.set("#ch06-p1, #ch06-p2", { opacity: 0, y: 20 });

  // #diagramme est prêt à être "dessiné" de gauche à droite
  gsap.set("#diagramme", {
    opacity: 1,
    clipPath: "inset(0% 100% 0% 0%)"
  });

  // #conseil reste masqué au départ
  gsap.set("#conseil", { opacity: 0, scale: 0.95 });

  const tlCh06 = gsap.timeline({
    scrollTrigger: {
      trigger: "#ch06",
      start: "top top",
      end: "+=350%",
      pin: true,
      scrub: 1
    }
  });

  // ÉTAPE 1 : Le "MAIS" apparaît tout seul (le titre reste invisible)
  tlCh06.to({}, { duration: 0.4 })
    .to(".gros-mais", {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "back.out(1.5)"
    })

    // Pause sur le "MAIS"
    .to({}, { duration: 0.6 })

    // ÉTAPE 2 : Le "MAIS" disparaît -> Le titre et p1 apparaissent, #diagramme se dessine de gauche à droite
    .to(".gros-mais", {
      opacity: 0,
      scale: 1.3,
      duration: 0.5,
      ease: "power2.in"
    })
    .to("#ch06-title", {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out"
    }, "<")
    .to("#ch06-p1", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    }, "<")
    .to("#diagramme", {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.2,
      ease: "power1.inOut"
    }, "<")

    // Pause lecture paragraphe 1
    .to({}, { duration: 1 })

    // ÉTAPE 3 : p1 et #diagramme s'effacent, p2 et #conseil apparaissent
    .to("#ch06-p1", {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: "power2.in"
    })
    .to("#diagramme", { opacity: 0, duration: 0.5 }, "<")
    .to("#ch06-p2", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    .to("#conseil", {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "power2.out"
    }, "<")

    .to({}, { duration: 0.8 });
}