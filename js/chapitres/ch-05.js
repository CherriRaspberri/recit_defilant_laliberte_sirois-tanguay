// Olivier Laliberte 2026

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

function renderImgbox(block) {
    const classes = (block.classes).join(' ');
    return `
        <div class="${classes}" id="${block.id}">
            ${renderMedia(block.medias[0], block.id)}
            ${renderMedia(block.medias[1], block.id)}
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

export function animate() {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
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

        const tlCh05 = gsap.timeline({
            scrollTrigger: {
                trigger: "#ch05",
                pin: true,
                scrub: 1,
                start: "top top",
                end: "+=2000",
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
    });
}