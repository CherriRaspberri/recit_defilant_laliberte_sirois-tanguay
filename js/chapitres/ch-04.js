// Olivier Laliberte 2026
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
    // SplitText extension
    // Used for title animation
    const splitTitle = SplitText.create("#ch04-title", {
        type: "words, chars"
    });

    // Automatic title animation
    // - The title appears automatically. Its animation timeline is not controlled by scroll.
    // - Appears smoothly and stays for the entire chapter
    const titleAnimation = gsap.from(splitTitle.chars,
        {
            opacity: 0,
            x: 20,
            duration: 1,
            ease: "power2.out",
            stagger: 0.04,
            paused: true
        }
    )

    // Bool : checks if title animation has played or not
    let titleHasPlayed = false;

    // ScrollTrigger : 
    // - Pins the chapter for 4000 px to let the animations play out in the timeline properly
    // - Has an update trigger : when it reaches 10% of its completion, trigger
    const tlCh04 = gsap.timeline({
        scrollTrigger: {
            trigger: "#ch04",
            pin: true,
            scrub: 1,
            start: "top top",
            end: "+=4000"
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
    
        /*
    tlCh04
        .to("#ch04-cleaner-img", {
            // Check : when the animation is done playing, play the title animation
            onComplete: () => {
                if (!titleHasPlayed) {
                    titleAnimation.play();
                    titleHasPlayed = true;
                }
                else if (titleHasPlayed) {
                    titleAnimation.reverse();
                    titleHasPlayed = false;
                }
            }
        })
        */
        
});