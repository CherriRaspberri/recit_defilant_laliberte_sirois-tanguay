export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  console.log(chapter);

  // ${chapter}

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
   <div class="ch07-content-container" id="ch07-content-container">
                <div class="text-box contrail-one-regular" id="ch07-text">

                    <p id="ch07-p1">
                       ${chapter.contenu.blocs[1]["textes"][0]}
                    </p>

                    <p id="ch07-p2">
                       ${chapter.contenu.blocs[1]["textes"][1]}
                    </p>

                    <p id="ch07-p3">
                        ${chapter.contenu.blocs[1]["textes"][2]}
                    </p>
                </div>

                <div class="images_ch7" id="images_ch7">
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

  // État initial : amplitudes marquées pour un mouvement bien visible
  gsap.set("#ch07-title", { opacity: 1, y: 0 });
  gsap.set("#ch07-p1, #ch07-p2, #ch07-p3", { opacity: 0, y: 35 });

  gsap.set("#rencontre2", { opacity: 0, x: -180, scale: 0.72, rotation: -8 });
  gsap.set("#rencontre", { opacity: 0, x: 180, scale: 0.72, rotation: 8 });
  gsap.set("#solution", { opacity: 0, y: 120, scale: 0.55, rotation: -6 });
  gsap.set("#point-dinterrogation", { opacity: 0, y: 160, scale: 0.35, rotation: -28 });

  const tlCh07 = gsap.timeline({
    gsap.registerPlugin(ScrollTrigger);

  // État initial : amplitudes marquées pour un mouvement bien visible
  gsap.set("#ch07-title", { opacity: 1, y: 0 });
  gsap.set("#ch07-p1, #ch07-p2, #ch07-p3", { opacity: 0, y: 35 });

  gsap.set("#rencontre2", { opacity: 0, x: -180, scale: 0.72, rotation: -8 });
  gsap.set("#rencontre", { opacity: 0, x: 180, scale: 0.72, rotation: 8 });
  gsap.set("#solution", { opacity: 0, y: 120, scale: 0.55, rotation: -6 });
  gsap.set("#point-dinterrogation", { opacity: 0, y: 160, scale: 0.35, rotation: -28 });

  const tlCh07 = gsap.timeline({
    scrollTrigger: {
      trigger: "#ch07",
      start: "top top",
      end: "+=480%",
      pin: true,
      scrub: 1
    }
  });

  // ÉTAPE 1 : p1 + #rencontre2 (grande glissade depuis la gauche)
  tlCh07.to("#ch07-p1", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    .to("#rencontre2", {
      opacity: 1,
      x: 0,
      scale: 1,
      rotation: 0,
      duration: 0.9,
      ease: "back.out(1.4)"
    }, "<")

    .to({}, { duration: 1 })

    // ÉTAPE 2 : #rencontre2 s'envole à gauche, #rencontre arrive en grand depuis la droite
    .to("#rencontre2", {
      opacity: 0,
      x: -160,
      scale: 0.8,
      rotation: -10,
      duration: 0.55,
      ease: "power2.in"
    })
    .to("#rencontre", {
      opacity: 1,
      x: 0,
      scale: 1.05,
      rotation: 0,
      duration: 0.85,
      ease: "back.out(1.4)"
    }, "<0.1")

    .to({}, { duration: 1 })

    // ÉTAPE 3 : p1 et #rencontre partent -> p2 et #solution (gros zoom d'accord avec rebond)
    .to("#ch07-p1", {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: "power2.in"
    })
    .to("#rencontre", {
      opacity: 0,
      x: 160,
      scale: 0.8,
      rotation: 10,
      duration: 0.55,
      ease: "power2.in"
    }, "<")
    .to("#ch07-p2", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    .to("#solution", {
      opacity: 1,
      y: 0,
      scale: 1.1,
      rotation: 0,
      duration: 0.9,
      ease: "back.out(1.7)"
    }, "<")

    .to({}, { duration: 1.1 })

    // ÉTAPE 4 : p2 et #solution sortent -> p3 et #point-dinterrogation (entrée explosive + balancement)
    .to("#ch07-p2", {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: "power2.in"
    })
    .to("#solution", {
      opacity: 0,
      scale: 0.6,
      y: -40,
      duration: 0.55,
      ease: "power2.in"
    }, "<")
    .to("#ch07-p3", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    .to("#point-dinterrogation", {
      opacity: 1,
      y: 0,
      scale: 1.18,
      rotation: 18,
      duration: 0.9,
      ease: "back.out(1.8)"
    }, "<")

    // Balancement ample
    .to("#point-dinterrogation", {
      y: -35,
      rotation: -18,
      scale: 0.95,
      duration: 1.0,
      ease: "sine.inOut"
    })

    // Retour bien droit et centré à la fin
    .to("#point-dinterrogation", {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.8,
      ease: "power2.out"
    });
}