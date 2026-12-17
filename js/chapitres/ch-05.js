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

    // If imgbox, render images
    if (block.type === "imgbox") {
        return renderImgbox(block);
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

// Renders the images container
function renderImgbox(block) {
    const classes = (block.classes).join(' ');
    return `
        <div class="${classes}" id="${block.id}">
            ${renderMedia(block.medias[0], block.id)}
            ${renderMedia(block.medias[1], block.id)}
        </div>
    `;
}

// Renders an image with its container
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

export function animate() {
    const mm = gsap.matchMedia();

    // Background animation (idle) :
    // Moves the gradients to create a wave animation
    mm.add("(prefers-reduced-motion: no-preference)", () => { 
        gsap.timeline({ repeat: -1, yoyo: true })
            .to("#ch05-water-bg", {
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
    });

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => { 
        // #region SplitText extension
        // SplitText extension
        // Used for title animation
        const splitTitle = SplitText.create("#ch05-title", {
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
        const tlCh05 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch05",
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
    
        // Text setup 
        gsap.set("#ch05-textbox-01", {
            opacity: 0
        });
        gsap.set("#ch05-textbox-02", {
            opacity: 0
        });

        // Images setup 
        gsap.set("#ch05-object-img", {
            scale: 7.5,
            x: window.innerWidth  
        });
        gsap.set("#ch05-cleaner-img", {
            scale: 0.5,
            x: -75
        });

        // Mobile animation timeline
        tlCh05
            // Step 1 : first text appear + filter appear
            // Shows first text
            .to("#ch05-textbox-01", {
                opacity: 1
            })
            // Filter appears
            .to("#ch05-object-img", {
                x: -50,
                ease: "sine.out"
            })
            // Hides first text
            .to("#ch05-textbox-01", {
                opacity: 0
            })
            // Step 2 : Objects move up or leave space for the other text
            .to("#ch05-object-img", {
                x: -150,
                y: -50,
                ease: "sine.out"
            })
            .to("#ch05-cleaner-img", {
                x: -1500,
                ease: "sine.out"
            }, "<")
            // Yellow circle popping out behind the filter
            .to("#ch05-object-highlight", {
                x: -150,
                y: -50,
                ease: "power4.out"
            })
            .fromTo(
                "#ch05-object-highlight",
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
            // Text 02 appears
            .to("#ch05-textbox-02", {
                opacity: 1
            })
    });

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // #region SplitText extension
        // SplitText extension
        // Used for title animation
        const splitTitle = SplitText.create("#ch05-title", {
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
        const tlCh05 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch05",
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

        // Text setup 
        gsap.set("#ch05-textbox-01", {
            opacity: 0
        });
        gsap.set("#ch05-textbox-02", {
            opacity: 0
        });

        // Images setup 
        gsap.set("#ch05-object-img", {
            scale: 1.2,
            x: window.innerWidth  
        });

        // Desktop animation timeline
        tlCh05
            // Step 1 : first text appear + filter appear
            // Shows first text
            .to("#ch05-textbox-01", {
                opacity: 1
            })
            // Filter appears
            .to("#ch05-object-img", {
                x: 0,
                ease: "sine.out"
            })
            // Hides first text
            .to("#ch05-textbox-01", {
                opacity: 0
            })
            // Step 02 : Objects move up or leave space for the other text
            .to("#ch05-object-img", {
                x: -200,
                y: -50,
                ease: "sine.out"
            })
            .to("#ch05-cleaner-img", {
                x: -1000,
                ease: "sine.out"
            }, "<")
            // Yellow circle popping out behind the filter
            .to("#ch05-object-highlight", {
                x: -200,
                y: -50,
                ease: "power4.out"
            })
            .fromTo(
                "#ch05-object-highlight",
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
            // Step 03 : text 02 appears
            .to("#ch05-textbox-02", {
                opacity: 1
            });

    });
}
