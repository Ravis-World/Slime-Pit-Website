const galleryGrid = document.getElementById("gallery-grid");
const searchInput = document.getElementById("gallery-search");

const galleryItems = [
    {
        id: 1,
        type: 'image',
        user: "BootsInThePit",
        pit: "Bugs",
        image: "images/stomping/bug01.jpg"
    },
    {
        id: 2,
        type: 'image',
        user: "SneakerSlime",
        pit: "Bugs",
        image: "images/stomping/bug02.jpg"
    },
    {
        id: 3,
        type: 'image',
        user: "NylonNoodle",
        pit: "Bugs",
        image: "images/stomping/bug03.jpg"
    },
    {
        id: 4,
        type: 'image',
        user: "LatexLurker",
        pit: "Bugs",
        image: "images/stomping/bug04.jpg"
    },
    {
        id: 5,
        type: 'image',
        user: "BalletBounce",
        pit: "Bugs",
        image: "images/stomping/bug05.jpg"
    },
    {
        id: 6,
        type: 'image',
        user: "SandalSquish",
        pit: "Bugs",
        image: "images/stomping/bug06.jpg"
    },
    {
        id: 7,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Bugs",
        image: "images/stomping/bug07.jpg"
    },
    {
        id: 8,
        type: 'image',
        user: "MascotPaws",
        pit: "Bugs",
        image: "images/stomping/bug08.jpg"
    },
    {
        id: 9,
        type: 'image',
        user: "TheGooGiant",
        pit: "Bugs",
        image: "images/stomping/bug09.jpg"
    },
    {
        id: 18,
        type: 'image',
        user: "TheGooGiant",
        pit: "Grapes",
        image: "images/stomping/grape9.jpg"
    },
    {
        id: 47,
        type: 'image',
        user: "MascotPaws",
        pit: "Cherry Tomatoes",
        image: "images/stomping/cherrytomato8.jpg"
    },
    {
        id: 48,
        type: 'image',
        user: "TheGooGiant",
        pit: "Cherry Tomatoes",
        image: "images/stomping/cherrytomato9.jpg"
    },
    {
        id: 63,
        type: 'image',
        user: "TheGooGiant",
        pit: "Cherries",
        image: "images/stomping/cherries9.jpg"
    },
    {
        id: 72,
        type: 'image',
        user: "TheGooGiant",
        pit: "Pizza",
        image: "images/stomping/pizza9.jpg"
    },
    {
        id: 80,
        type: 'image',
        user: "MascotPaws",
        pit: "Chips",
        image: "images/stomping/chips8.jpg"
    },
    {
        id: 81,
        type: 'image',
        user: "GooGiant",
        pit: "Chips",
        image: "videos/stomping/chips9.mp4"
    },
    {
        id: 90,
        type: 'image',
        user: "TheGooGiant",
        pit: "Floor Particles",
        image: "images/stomping/floor9.jpg"
    },
    {
        id: 99,
        type: 'image',
        user: "TheGooGiant",
        pit: "Jelly",
        image: "images/stomping/jelly9.jpg"
    },
    {
        id: 209,
        type: "video",
        user: "TheGooGiant",
        pit: "Toy Slime",
        video: "videos/stomping/toyslime01.mp4"
    },
    {
        id: 210,
        type: "video",
        user: "TheGooGiant",
        pit: "Toy Slime",
        video: "videos/stomping/toyslime02.mp4"
    },
    {
        id: 211,
        type: "video",
        user: "TheGooGiant",
        pit: "Toy Slime",
        video: "videos/stomping/toyslime03.mp4"
    },
    {
        id: 212,
        type: "video",
        user: "TheGooGiant",
        pit: "Toy Slime",
        video: "videos/stomping/toyslime04.mp4"
    },
    {
        id: 213,
        type: "video",
        user: "TheGooGiant",
        pit: "Toy Slime",
        video: "videos/stomping/toyslime05.mp4"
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