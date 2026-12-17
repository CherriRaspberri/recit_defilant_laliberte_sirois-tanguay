// Olivier Laliberte 2026

// #region HTML elements creation
// Creates every element based on JSON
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

    // If block.image_inverse == true, invert img and text
    if (block.image_inverse) {
        return `
        <div class="${classes}" id="${block.id}">
            ${renderMedia(block.medias[0], block.id)}
            ${paragraphs}
        </div>
    `;
    }

    // Returns textbox filled with text
    return `
        <div class="${classes}" id="${block.id}">
            ${paragraphs}
            ${renderMedia(block.medias[0], block.id)}
        </div>
    `;
}

function renderMedia(media, blockID) {
    // Creates img with info given from JSON
    const img = `<img src="${media.src}" id="${media.id}" alt="${media.alt}">`;

    // If img has container, wrap it around
    if (media.has_container) {
        // If media container has ID, return container w/ ID
        if (media.container_id != "") {
            // Adds highlight to object medias
            if (media.container_class === "object") {
                let cutID = blockID.slice(0, 4);
                return `
                <div class="${media.container_class}" id="${media.container_id}">
                    <div id="${cutID}-object-highlight"></div>    
                    ${img}
                </div>
                `;
            }
            return `
            <div class="${media.container_class}" id="${media.container_id}">
                ${img}
            </div>
        `;
        }
        // Return container w/o ID
        return `
            <div class="${media.container_class}">
                ${img}
            </div>
        `;
    }

    // If no container, return just the img
    return img;
}

// #endregion

// #region Images setup
// Centers cleaner and broom at the middle of the view width before animations
function setupCleanerAndBroom() {
    // Fetches cleaner and broom
    let cleanerImg = document.getElementById("ch03-cleaner-img");
    let broomImg = document.getElementById("ch03-object-img");

    // Centers cleaner
    let cleanerRect = cleanerImg.getBoundingClientRect();
    let cleanerImgCenterX = cleanerRect.left + cleanerRect.width / 2;
    let viewportCenterX = window.innerWidth / 2;
    let cleanerDistance = viewportCenterX - cleanerImgCenterX;
    // Gives calculated position to cleaner
    gsap.set(cleanerImg, { x: cleanerDistance });

    // Centers broom
    // Fetches new cleaner location
    let centeredCleanerRect = cleanerImg.getBoundingClientRect();
    // Fetches current transform values so it can calculate relative to layout
    let currentX = gsap.getProperty(broomImg, "x");
    let currentY = gsap.getProperty(broomImg, "y");
    let broomRect = broomImg.getBoundingClientRect();
    // Finds new position for broom
    let broomCenterX = broomRect.left + broomRect.width / 2 - currentX;
    let broomCenterY = broomRect.top + broomRect.height / 2 - currentY;
    // Target: horizontally centered on the cleaner, slightly below its top edge
    let targetX = centeredCleanerRect.left + centeredCleanerRect.width / 2;
    let targetY = centeredCleanerRect.top + centeredCleanerRect.height * 0.42;
    // Gives calculated position to broom 
    gsap.set(broomImg, {
        x: targetX - broomCenterX,
        y: targetY - broomCenterY
    })
}
// #endregion

export function animate() {
    const mm = gsap.matchMedia();

    // Background animation (idle, does not require to be responsive) :
    // Moves the gradients to create a wave animation
    mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ repeat: -1, yoyo: true })
            .to("#ch03-water-bg", {
                xPercent: 8,
                yPercent: -5,
                rotation: 3.5,
                scale: 1.09,
                duration: 4.2,
                ease: "sine.inOut"
            })
            .to("#ch03-water-bg", {
                xPercent: -7,
                yPercent: 6,
                rotation: -3,
                scale: 1.03,
                duration: 4.5,
                ease: "sine.inOut"
            });
    });

    // #region Mobile timeline
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        // #region SplitText extension
        // Used for title animation
        const splitTitle = SplitText.create("#ch03-title", {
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
        // - Has an update trigger : when it reaches 10% of its completion, trigger automatically the title animation
        const tlCh03 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch03",
                pin: true,
                scrub: 1,
                start: "top top",
                end: "+=4000",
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

        // Cleaner setup
        gsap.set("#ch03-cleaner-img", {
            scale: 0.6,
            y: -150
        });
        // Broom setup
        setupCleanerAndBroom();
        gsap.set("#ch03-object-img", {
            scale: 0.2
        });
        // Text setup
        gsap.set("#ch03-text01", {
            opacity: 0
        });
        gsap.set("#ch03-text02", {
            opacity: 0
        });

        // Mobile animation timeline
        tlCh03.to("#ch03-cleaner-img", {
                keyframes: [
                    { x: "-=6", rotation: -1.5, duration: 0.08 },
                    { x: "+=12", rotation: 1.5, duration: 0.08 },
                    { x: "-=10", rotation: -1, duration: 0.08 },
                    { x: "+=6", rotation: 0.8, duration: 0.08 },
                    { x: "-=2", rotation: 0, duration: 0.08 }
                ],
                ease: "sine.inOut"
            }, "<0.3")
            // Step 2 : object pop-out
            //Cleaner scales down
            .to("#ch03-cleaner-img", {
                y: -120,
                scaleY: 0.45,
                scaleX: 0.48,
                rotation: -0.8,
                duration: 0.2,
                ease: "power3.out"
            })
            // Broom sticks out and moves upward so it sticks out over the top of the cleaner
            .to("#ch03-object-img", {
                y: 0,
                scale: 0.5,
                duration: 0.35,
                ease: "back.out(1.6)"
            }, "<")
            // Cleaner takes its shape back
            .to("#ch03-cleaner-img", {
                scale: 0.5,
                duration: 0.2,
                ease: "back.out(1.7)"
            })
            // Yellow circle popping out behind the broom
            .fromTo(
                "#ch03-object-highlight",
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
            // Yellow circle scaling down
            .to("#ch03-object-highlight", {
                scale: 0.94,
                duration: 0.1,
                ease: "power2.inOut"
            })
            // Step 3 : Text animations
            // Text 02 appears first, since it's in textbox-02 in desktop
            .to("#ch03-text02", { opacity: 1 })
            // Cleaner leaves screen
            .to("#ch03-cleaner-img", {
                y: 200
            })
            // Text 01 appears second
            .to("#ch03-text01", { opacity: 1 }, "+=0.6");
    });
    // #endregion

    // #region Desktop timeline 
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // #region SplitText extension
        // Used for title animation
        const splitTitle = SplitText.create("#ch03-title", {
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
        // - Has an update trigger : when it reaches 10% of its completion, trigger automatically the title animation
        const tlCh03 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch03",
                pin: true,
                scrub: 1,
                start: "top top",
                end: "+=4000",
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

        // Broom setup
        setupCleanerAndBroom();
        gsap.set("#ch03-object-img", {
            scale: 0.5
        })
        // Text setup
        gsap.set("#ch03-text01", {
            opacity: 0
        });
        gsap.set("#ch03-text02", {
            opacity: 0
        });

        // Desktop nimation timeline
        tlCh03
            // Step 1 : little shake-up animation on the cleaner
            .to("#ch03-cleaner-img", {
                keyframes: [
                    { x: "-=6", y: -2, rotation: -1.5, duration: 0.08 },
                    { x: "+=12", y: 2, rotation: 1.5, duration: 0.08 },
                    { x: "-=10", y: -2, rotation: -1, duration: 0.08 },
                    { x: "+=6", y: 1, rotation: 0.8, duration: 0.08 },
                    { x: "-=2", y: 0, rotation: 0, duration: 0.08 }
                ],
                ease: "sine.inOut"
            }, "<0.3")
            // Step 2 : object pop-out
            //Cleaner scales down
            .to("#ch03-cleaner-img", {
                y: -12,
                scaleY: 1.045,
                scaleX: 0.98,
                rotation: -0.8,
                duration: 0.2,
                ease: "power3.out"
            })
            // Broom sticks out and moves upward so it sticks out over the top of the cleaner
            .to("#ch03-object-img", {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.35,
                ease: "back.out(1.6)"
            }, "<")
            // Cleaner takes its shape back
            .to("#ch03-cleaner-img", {
                y: 0,
                scale: 1.1,
                duration: 0.2,
                ease: "back.out(1.7)"
            })
            // Step 3 : move items to their right locations
            // Moves cleaner to its original location
            .to("#ch03-cleaner-img", {
                x: 0,
                scale: 1,
                duration: 0.5,
                ease: "power4.out"
            })
            // Scales down broom img
            .to("#ch03-object-img", {
                x: 0,
                scale: 1,
                duration: 1.05,
                ease: "power3.inOut"
            }, "<")
            // Moves broom to its original position
            .to("#ch03-object-img", {
                y: 0,
                duration: 0.95,
                ease: "power2.out"
            }, "<0.1")
            // Broom shake to make it look realistic
            .to("#ch03-object-img", {
                keyframes: [
                    { rotation: 18, duration: 0.35, ease: "power1.in" },
                    { rotation: -7, duration: 0.35, ease: "power1.out" },
                    { rotation: 0, duration: 0.35, ease: "sine.inOut" }
                ]
            }, "<")
            // Yellow circle popping out behind the broom
            .fromTo(
                "#ch03-object-highlight",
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
            // Yellow circle scaling down
            .to("#ch03-object-highlight", {
                scale: 0.94,
                duration: 0.1,
                ease: "power2.inOut"
            })
            // Text animations
            .to("#ch03-text01", { opacity: 1 })
            .to("#ch03-text02", { opacity: 1 }, "+=0.6");
        // #endregion
    });
    // #endregion
}
