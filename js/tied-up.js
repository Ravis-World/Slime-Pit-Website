const galleryGrid = document.getElementById("gallery-grid");
const searchInput = document.getElementById("gallery-search");

const galleryItems = [
    {
        id: 1,
        type: 'image',
        user: "BootsInThePit",
        pit: "Spider Web",
        image: "images/tied/spider01.jpg"
    },
    {
        id: 2,
        type: 'image',
        user: "SneakerSlime",
        pit: "Spider Web",
        image: "images/tied/spider02.jpg"
    },
    {
        id: 3,
        type: 'image',
        user: "NylonNoodle",
        pit: "Spider Web",
        image: "images/tied/spider03.jpg"
    },
    {
        id: 4,
        type: 'image',
        user: "LatexLurker",
        pit: "Spider Web",
        image: "images/tied/spider04.jpg"
    },
    {
        id: 5,
        type: 'image',
        user: "BalletBounce",
        pit: "Spider Web",
        image: "images/tied/spider05.jpg"
    },
    {
        id: 6,
        type: 'image',
        user: "SandalSquish",
        pit: "Spider Web",
        image: "images/tied/spider06.jpg"
    },
    {
        id: 7,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Spider Web",
        image: "images/tied/spider07.jpg"
    },
    {
        id: 8,
        type: 'image',
        user: "MascotPaws",
        pit: "Spider Web",
        image: "images/tied/spider08.jpg"
    },
    {
        id: 9,
        type: 'image',
        user: "TheGooGiant",
        pit: "Spider Web",
        image: "images/tied/spider09.jpg"
    },
    {
        id: 17,
        type: 'image',
        user: "MascotPaws",
        pit: "Rope Wrap",
        image: "images/tied/rope8.jpg"
    },
    {
        id: 46,
        type: 'image',
        user: "BootsInThePit",
        pit: "Duct Tape",
        image: "images/tied/ducttape1.jpg"
    },
    {
        id: 62,
        type: 'image',
        user: "MascotPaws",
        pit: "Alien Wrap",
        image: "images/tied/alien8.jpg"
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
                </div>
            </article>
        `;
    }).join("");
}

searchInput.addEventListener("input", renderGallery);

renderGallery();