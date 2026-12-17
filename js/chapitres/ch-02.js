// Olivier Laliberte 2026

// #region Chapter creation
// Creates chapter dynamically
// - Content container
// - Textbox 1
// - Pool container
export function createMedia(chapter) {
    // Fetches every block inside JSON object
    const blocks = chapter.contenu.blocs;

    // Fetches first block (content-container)
    const containerBLock = chapter.contenu.blocs[0];
    // Starts at the second block; Removes content-container (added here instead of in a separate function)
    const childrenBlocks = blocks.slice(1);
    // Renders every block from the blocks list it received
    const childrenHTML = childrenBlocks.map(renderBlock).join('');

    return `
        <div id="${containerBLock.id}"> 
            ${childrenHTML}
        </div>
    `;
}

// Renders blocks individually
// Renders differently depending on what type of block it is
function renderBlock(block) {
    // If textbox, render text
    if (block.type === "textbox") {
        return renderTextbox(block);
    }
    // If pool, render pool
    if (block.type === "pool-container") {
        return renderPool(block);
    }
}

// Renders a textbox with its right info at the right place
function renderTextbox(block) {
    // Fetches block classes
    const classes = (block.classes).join(' ');
    // Creates paragraphs inside the textbox
    const paragraphs = (block.textes).map((text, index) => {
        const textId = block.ids_texte[index];
        return `
            <p id="${textId}">${text}</p>
        `;
    }).join('');

    // Returns textbox filled with text
    return `
        <div class="${classes}" id="${block.id}">
            ${paragraphs}
        </div>
    `;
}

function renderMedia(media) {
    // Creates img with info given from JSON
    const img = `<img src="${media.src}" id="${media.id}" alt="${media.alt}">`;

    // If img has container, wrap it around
    if (media.has_container) {
        return `
            <div class="${media.container_class}" id="${media.container_id}">
                ${img}
            </div>
        `;
    }

    // If no container, return just the img
    return img;
}

// Special unique function : renders a pool
function renderPool(block) {
    return `
        <div id="${block.id}">
            <div id="water-layer">
                <div class="wave wave-front"></div>
                <div class="reflections"></div>
            </div>

            <div id="clean-trail"></div>
            ${renderMedia(block.contenu[0])}
            ${renderMedia(block.contenu[1])}
        </div>
    `;
}

// #endregion

// ANIMATE FUNCTION : 
// - animates the whole chapter
export function animate() {
    // Only plays animations if there is no reduced motion preferences
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
        // #region Splittext extension
        // SplitText extension
        // Used for title animation
        const splitTitle = SplitText.create("#ch02-title", {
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
        // - Pins the chapter for 3000 px to let the animations play out in the timeline properly
        // - Has an update trigger : when it reaches 10% of its completion, trigger automatically the title animation
        const tlCh02 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch02",
                pin: true,
                scrub: 1,
                start: "top top",
                end: "+=3000",
                // Check : self.progress is a nb between 0 and 1; depending on the user actions, it either plays normally or in reverse.
                onUpdate: (self) => {
                    if (self.progress >= 0.1 && !titleHasPlayed) {
                        titleAnimation.play();
                        titleHasPlayed = true;
                    }
                    else if (self.progress < 0.1 && titleHasPlayed) {
                        titleAnimation.reverse();
                        titleHasPlayed = false;
                    }
                }
            }
        });
        // #endregion

        // #region CustomWiggle extension
        // Used on the cleaner to give it a small wiggle
        CustomWiggle.create("cleanerWiggle",
            {
                wiggles: 2,
                ease: "uniform"
            });
        // #endregion

        // Texts setup
        gsap.set("#ch02-text01", {
            opacity: 0
        });
        gsap.set("#ch02-text02", {
            opacity: 0
        });
        gsap.set("#ch02-text03", {
            opacity: 0
        });

        // #region Animation timelines
        // Cleaner animation : goes from left to right for the duration of the timeline
        tlCh02.fromTo("#cleaner",
            { x: "-10vw" },
            {
                x: "110vw",
                duration: 6,
                ease: "power3.inOut"
            }, "+=2"
        )
            // Clean trail animation : follows the cleaner
            .fromTo("#clean-trail",
                { x: "-10vw" },
                {
                    x: 0,
                    clipPath: "inset(0 -10% 0 0)",
                    duration: 6,
                    ease: "power3.inOut"
                }, "<"
            )

            // Text animations
            .to("#ch02-text01", { opacity: 1 }, "<25%")
            .to("#ch02-text02", { opacity: 1 }, "<50%")
            .to("#ch02-text03", { opacity: 1 }, "<75%");

        // Wiggle idle animation : wiggles the cleaner
        gsap.to("#cleaner",
            {
                rotation: 1,
                duration: 0.5,
                repeat: -1,
                ease: "cleanerWiggle"
            }
        );
        // #endregion
    });
}