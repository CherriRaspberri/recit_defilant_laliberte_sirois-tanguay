  export function createMedia(chapter) {
  // Un point de départ : un <p> par paragraphe de chapter.texte.
  // Texte et images en alternance? Voir plus haut, dans les données.
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");

  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    ${paragraphs}
    <div class="foret"></div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
gsap.registerPlugin(ScrollTrigger);

// État initial : tout est invisible
gsap.set("#ch06-title", { opacity: 0, y: -20 });
gsap.set(".gros-mais", { opacity: 0, scale: 0.7 });
gsap.set("#ch06-p1, #ch06-p2", { opacity: 0, y: 20 });
gsap.set("#diagramme, #conseil", { opacity: 0, scale: 0.95 });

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

  // ÉTAPE 2 : Le "MAIS" disparaît -> Le titre APPARAÎT en même temps que p1 et #diagramme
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
    opacity: 1,
    scale: 1,
    duration: 0.6,
    ease: "power2.out"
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