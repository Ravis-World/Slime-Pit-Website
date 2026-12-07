const galleryGrid = document.getElementById("gallery-grid");
const searchInput = document.getElementById("gallery-search");
const solvedPuzzles = new Map();

const galleryItems = [
    {
        id: 1,
        type: 'image',
        user: "BootsInThePit",
        pit: "Spider Web",
        image: "images/tied/spider01.jpg",
        puzzle: {
            clue: "The silk threads glow in the order 3, 1, 4, 2.",
            question: "Which thread should the GM reveal next to open the escape route?",
            choices: ["Thread 1", "Thread 4", "Thread 2", "Thread 3"],
            answer: "Thread 4"
        }
    },
    {
        id: 2,
        type: 'image',
        user: "SneakerSlime",
        pit: "Spider Web",
        image: "images/tied/spider02.jpg",
        puzzle: {
            clue: "Three web-rune pairs carry the symbols LEFT, RIGHT, LEFT.",
            question: "What pattern must the participant copy to release the web lock?",
            choices: ["RIGHT, RIGHT, LEFT", "LEFT, RIGHT, LEFT", "RIGHT, LEFT, RIGHT", "LEFT, LEFT, RIGHT"],
            answer: "LEFT, RIGHT, LEFT"
        }
    },
    {
        id: 3,
        type: 'image',
        user: "NylonNoodle",
        pit: "Spider Web",
        image: "images/tied/spider03.jpg",
        puzzle: {
            clue: "The numbered dew drops read 2, 4, 6.",
            question: "Which dew drop completes the safe sequence?",
            choices: ["7", "8", "10", "9"],
            answer: "8"
        }
    },
    {
        id: 4,
        type: 'image',
        user: "LatexLurker",
        pit: "Spider Web",
        image: "images/tied/spider04.jpg",
        puzzle: {
            clue: "Four symbols repeat: moon, moon, star, moon.",
            question: "Which symbol appears least in the pattern?",
            choices: ["Moon", "Star", "Sun", "Web"],
            answer: "Star"
        }
    },
    {
        id: 5,
        type: 'image',
        user: "BalletBounce",
        pit: "Spider Web",
        image: "images/tied/spider05.jpg",
        puzzle: {
            clue: "The stage markers point to counts of 1, 2, 3.",
            question: "How many turns complete the ballet-step cipher?",
            choices: ["Two", "Three", "Four", "One"],
            answer: "Three"
        }
    },
    {
        id: 6,
        type: 'image',
        user: "SandalSquish",
        pit: "Spider Web",
        image: "images/tied/spider06.jpg",
        puzzle: {
            clue: "The sandal-shaped stones show 5 straps in a circle.",
            question: "Which number remains if the GM removes every other strap?",
            choices: ["1", "2", "3", "5"],
            answer: "1"
        }
    },
    {
        id: 7,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Spider Web",
        image: "images/tied/spider07.jpg",
        puzzle: {
            clue: "A trail reads BOOT -> OOTB -> OTBO.",
            question: "What is the next rotation of BOOT?",
            choices: ["TBOO", "TOOB", "OBOT", "OO TB"],
            answer: "TBOO"
        }
    },
    {
        id: 8,
        type: 'image',
        user: "MascotPaws",
        pit: "Spider Web",
        image: "images/tied/spider08.jpg",
        puzzle: {
            clue: "Three paw prints lead to doors marked 6, 2, 4.",
            question: "Which door has the only even number that is not 2 or 4?",
            choices: ["Door 2", "Door 4", "Door 6", "None"],
            answer: "Door 6"
        }
    },
    {
        id: 9,
        type: 'image',
        user: "TheGooGiant",
        pit: "Spider Web",
        image: "images/tied/spider09.jpg",
        puzzle: {
            clue: "The giant footprints are 8, 4, 2.",
            question: "Which half-step comes next in the footprint sequence?",
            choices: ["1", "0", "4", "6"],
            answer: "1"
        }
    },
    {
        id: 17,
        type: 'image',
        user: "MascotPaws",
        pit: "Rope Wrap",
        image: "images/tied/rope8.jpg",
        puzzle: {
            clue: "The rope knots are labelled RED, BLUE, RED, BLUE.",
            question: "Which knot colour completes the next pair?",
            choices: ["Green", "Red", "Blue", "Gold"],
            answer: "Red"
        }
    },
    {
        id: 46,
        type: 'image',
        user: "BootsInThePit",
        pit: "Duct Tape",
        image: "images/tied/ducttape1.jpg",
        puzzle: {
            clue: "The tape strips show A, C, E.",
            question: "Which letter follows the skip-one pattern?",
            choices: ["F", "G", "H", "D"],
            answer: "G"
        }
    },
    {
        id: 62,
        type: 'image',
        user: "MascotPaws",
        pit: "Alien Wrap",
        image: "images/tied/alien8.jpg",
        puzzle: {
            clue: "The alien controls blink 1, 2, 4.",
            question: "What should the GM input next to restore the escape hatch?",
            choices: ["5", "6", "8", "10"],
            answer: "8"
        }
    }
];

function renderGallery() {
    const search = searchInput.value.toLowerCase().trim();

    const filteredItems = galleryItems.filter(item =>
        (
            item.user.toLowerCase().includes(search) ||
            item.pit.toLowerCase().includes(search)
        )
    );

    if (filteredItems.length === 0) {
        galleryGrid.innerHTML = `
            <div class="empty-message">
                <h2>No creations found</h2>
                <p>Try another username or search term.</p>
            </div>
        `;
        return;
    }

    galleryGrid.innerHTML = filteredItems.map(item => {
        let media;
        const isSolved = solvedPuzzles.has(item.id);

        if (item.type === "video") {
            media = `
                <video
                    controls
                    preload="metadata"
                    playsinline
                >
                    <source src="${item.video}" type="video/mp4">
                    Your browser does not support video playback.
                </video>
            `;
        } else {
            media = `
                <img
                    src="${item.image}"
                    alt="${item.pit} by @${item.user}"
                    loading="lazy"
                >
            `;
        }

        return `
            <article class="gallery-card">
                ${media}

                <div class="gallery-info">
                    <div class="gallery-user">
                        @${item.user}
                    </div>

                    <div class="gallery-pit">
                        ${item.pit}
                    </div>

                    <details class="escape-puzzle" data-puzzle-id="${item.id}">
                        <summary>GM Escape Puzzle</summary>
                        <form class="puzzle-form" data-puzzle-id="${item.id}">
                            <p class="puzzle-clue">${item.puzzle.clue}</p>
                            <fieldset>
                                <legend>${item.puzzle.question}</legend>
                                ${item.puzzle.choices.map((choice, index) => `
                                    <label>
                                        <input
                                            type="radio"
                                            name="answer-${item.id}"
                                            value="${choice}"
                                            ${index === 0 ? "required" : ""}
                                        >
                                        ${choice}
                                    </label>
                                `).join("")}
                            </fieldset>
                            <button class="puzzle-button" type="submit" ${isSolved ? "disabled" : ""}>${isSolved ? "Solved" : "Check answer"}</button>
                            <p class="puzzle-result ${isSolved ? "puzzle-success" : ""}" role="status" aria-live="polite">${isSolved ? "Escape success: the trap opens and the participant is free." : ""}</p>
                        </form>
                    </details>
                </div>
            </article>
        `;
    }).join("");
}

searchInput.addEventListener("input", renderGallery);

galleryGrid.addEventListener("submit", event => {
    const form = event.target.closest(".puzzle-form");

    if (!form) {
        return;
    }

    event.preventDefault();

    const puzzleId = Number(form.dataset.puzzleId);
    const item = galleryItems.find(entry => entry.id === puzzleId);
    const selected = form.querySelector('input[type="radio"]:checked');
    const result = form.querySelector(".puzzle-result");

    if (!item || !selected) {
        return;
    }

    if (selected.value === item.puzzle.answer) {
        solvedPuzzles.set(puzzleId, true);
        result.textContent = "Escape success: the trap opens and the participant is free.";
        result.className = "puzzle-result puzzle-success";
        form.querySelector(".puzzle-button").textContent = "Solved";
        form.querySelector(".puzzle-button").disabled = true;
    } else {
        result.textContent = "Not quite. The GM gives this hint: " + item.puzzle.clue;
        result.className = "puzzle-result puzzle-failure";
    }
});

renderGallery();