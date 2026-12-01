// Olivier Laliberte 2026
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tlCh04 = gsap.timeline({
        scrollTrigger: {
            trigger: "#ch04",
            pin: true,
            scrub: 1,
            start: "top top",
            end: "+=2000"
        }
    });

    // Background animation (idle) :
    // Moves the gradients to create a wave animation
    gsap.timeline({ repeat: -1, yoyo: true })
        .to("#ch04-water-bg", {
            xPercent: 8,
            yPercent: -5,
            rotation: 3.5,
            scale: 1.09,
            duration: 4.2,
            ease: "sine.inOut"
        })
        .to("#ch04-water-bg", {
            xPercent: -7,
            yPercent: 6,
            rotation: -3,
            scale: 1.03,
            duration: 4.5,
            ease: "sine.inOut"
        });

    tlCh04.to("#ch04-title",
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out"
        }
    )
    .to("#ch04-text01", { opacity: 1 }, "<30%")
    .to("#ch04-text02", { opacity: 1 }, "<60%");
});