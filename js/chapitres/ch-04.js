// Olivier Laliberte 2026

export function createMedia(chapter) {
    console.log("ch04 works");
}

// Only plays animations if there is no reduced motion preferences
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
    // #region Top Screen Fetch
    // Fetches the top of the screen position and sets up the cleaner for its animation
    // Fetches cleaner 
    let cleaner = document.getElementById("ch04-cleaner-img");

    // Reads layout position relative to the window
    let rect = cleaner.getBoundingClientRect();
    let currentY = Number(gsap.getProperty(cleaner, "y"));
    // Calculates distance from the top of the window to the cleaner's resting top edge
    let restingTop = rect.top - currentY;
    // Distance needed so the bottom of the cleaner sits 40px above the top of the window
    let topOfScreen = -(restingTop + rect.height + 40);

    // Animation setup for the cleaner
    gsap.set(cleaner, {
        y: topOfScreen,
        scale: 1.2
    });

    // #endregion

    // #region SplitText extension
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
    // #endregion

    // #region ScrollTrigger
    // - Pins the chapter for 4000 px to let the animations play out in the timeline properly
    // - Has an update trigger : when it reaches 10% of its completion, trigger
    const tlCh04 = gsap.timeline({
        scrollTrigger: {
            trigger: "#ch04",
            pin: true,
            scrub: 1,
            start: "top top",
            end: "+=4000",
            onUpdate: (self) => {
                // Scrolling down and sink has finished -> show title
                if (self.direction === 1 && sinkTween.progress() >= 0.99) {
                    if (titleAnimation.reversed() || titleAnimation.paused()) {
                        titleAnimation.play();
                    }
                }

                // Scrolling up as soon as we leave the completed sink -> hide title immediately
                if (self.direction === -1 && sinkTween.progress() < 1) {
                    if (!titleAnimation.reversed()) {
                        titleAnimation.reverse();
                    }
                }
            }
        }
    });
    // #endregion

    // #region Animation timelines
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

    // Sinking animation
    const sinkTween = gsap.to(cleaner, {
        y: 0,
        duration: 1.5,
        ease: "power4.out"
    });

    tlCh04
        // Step 1 : cleaner sinks at the bottom of the screen
        .add(sinkTween, 0)
        // Rocks back and forth on its own center during the 1.5s sink
        .fromTo(cleaner,
            { rotation: 10 },
            {
                rotation: -10,
                duration: 0.375,
                repeat: 2,
                yoyo: true,
                ease: "sine.inOut"
            }, "<")
        // Adds more lean so it appears smoother as the cleaner is landing
        .to(cleaner, {
        rotation: 6,
        duration: 0.375,
        ease: "sine.inOut"
        })
        // Levels out at 0 rotation once the sink finishes
        .to(cleaner, {
        rotation: 0,
        duration: 0.375,
        ease: "sine.out"
        })
        // Sets the Y value of the filter to be the center of the cleaner before playing its animations to give a "pop-out" effect to the filter
        .call(() => {
            // Fetches the cleaner's top 
            let cleanerViewportTop = cleaner.getBoundingClientRect().top;
            // Fetches filter
            let filter = document.getElementById("ch04-object-img");
            // Fetches filter's top
            let filterViewportTop = filter.getBoundingClientRect().top;
            // Fetches filter's GSAP Y property 
            let filterCurrentY = Number(gsap.getProperty(filter, "y"));
            // Offset needed to match the cleaner's live top
            const targetFilterY = filterCurrentY + (cleanerViewportTop - filterViewportTop);

            // Gives filter its new position
            gsap.set("#ch04-object-img", {
                y: targetFilterY
            });
        })
        // Step 2 : object pop-out
        //Cleaner scales down
        .to(cleaner, {
            y: -12,
            scaleY: 1.045,
            scaleX: 0.98,
            rotation: -0.8,
            duration: 0.2,
            ease: "power3.out"
        })
        // Filter appears
        .to("#ch04-object-img", {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.35,
            ease: "back.out(1.6)"
        }, "<")
        // Cleaner takes its shape back
        .to(cleaner, {
            y: 0,
            scale: 1.2,
            duration: 0.2,
            ease: "back.out(1.7)"
        })
        // Step 3 : move items to their right locations
        // Cleaner moves and scales down to leave some place for the filter
        .to(cleaner, {
            scale: 0.75, 
            x: -200
        })
        // Moves filter a bit to the right
        .to("#ch04-object-img", {
            x: 50,
            ease: "power4.out"
        }, "<")
        .to("#ch04-object-highlight", {
            x: 70,
            y: -30,
            ease: "power4.out"
        }, "<")
        .fromTo(
            "#ch04-object-highlight",
            {
                scale: 0.2,
                opacity: 0
            },
            {
                scale: 1,
                opacity: 0.95,
                duration: 0.22,
                ease: "back.out(2.2)"
            },
            ">"
        )
        // Step 4 : text animations
        .to("#ch04-text01", { opacity: 1 })
        .to("#ch04-text02", { opacity: 1 }, "+=0.6");
    // #endregion
});