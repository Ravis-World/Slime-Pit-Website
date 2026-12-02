const galleryGrid = document.getElementById("gallery-grid");
const searchInput = document.getElementById("gallery-search");

const galleryItems = [
    // 1. Slime

    {
        id: 1,
        type: 'image',
        user: "BootsInThePit",
        pit: "Slime",
        image: "images/slime/slime01.jpg"
    },
    {
        id: 2,
        type: 'image',
        user: "SneakerSlime",
        pit: "Slime",
        image: "images/slime/slime02.jpg"
    },
    {
        id: 3,
        type: 'image',
        user: "NylonNoodle",
        pit: "Slime",
        image: "images/slime/slime03.jpg"
    },
    {
        id: 4,
        type: 'image',
        user: "LatexLurker",
        pit: "Slime",
        image: "images/slime/slime04.jpg"
    },
    {
        id: 5,
        type: 'image',
        user: "BalletBounce",
        pit: "Slime",
        image: "images/slime/slime05.jpg"
    },
    {
        id: 6,
        type: 'image',
        user: "SandalSquish",
        pit: "Slime",
        image: "images/slime/slime06.jpg"
    },
    {
        id: 7,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Slime",
        image: "images/slime/slime07.jpg"
    },
    {
        id: 8,
        type: 'image',
        user: "MascotPaws",
        pit: "Slime",
        image: "images/slime/slime08.jpg"
    },
    {
        id: 9,
        type: 'image',
        user: "TheGooGiant",
        pit: "Mud",
        image: "images/slime/slime09.jpg"
    },
    {
        id: 10,
        type: 'image',
        user: "BootsInThePit",
        pit: "Mud",
        image: "images/slime/mud01.jpg"
    },
    {
        id: 11,
        type: 'image',
        user: "SneakerSlime",
        pit: "Mud",
        image: "images/slime/mud02.jpg"
    },
    {
        id: 12,
        type: 'image',
        user: "NylonNoodle",
        pit: "Mud",
        image: "images/slime/mud03.jpg"
    },
    {
        id: 13,
        type: 'image',
        user: "LatexLurker",
        pit: "Mud",
        image: "images/slime/mud04.jpg"
    },
    {
        id: 14,
        type: 'image',
        user: "BalletBounce",
        pit: "Mud",
        image: "images/slime/mud05.jpg"
    },
    {
        id: 15,
        type: 'image',
        user: "SandalSquish",
        pit: "Mud",
        image: "images/slime/mud06.jpg"
    },
    {
        id: 16,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Mud",
        image: "images/slime/mud07.jpg"
    },
    {
        id: 17,
        type: 'image',
        user: "MascotPaws",
        pit: "Mud",
        image: "images/slime/mud08.jpg"
    },
    {
        id: 18,
        type: 'image',
        user: "TheGooGiant",
        pit: "Mud",
        image: "images/slime/mud09.jpg"
    },
    {
        id: 19,
        type: 'image',
        user: "BootsInThePit",
        pit: "Tar",
        image: "images/slime/tar01.jpg"
    },
    {
        id: 20,
        type: 'image',
        user: "SneakerSlime",
        pit: "Tar",
        image: "images/slime/tar02.jpg"
    },
    {
        id: 21,
        type: 'image',
        user: "NylonNoodle",
        pit: "Tar",
        image: "images/slime/tar03.jpg"
    },
    {
        id: 22,
        type: 'image',
        user: "LatexLurker",
        pit: "Tar",
        image: "images/slime/tar04.jpg"
    },
    {
        id: 23,
        type: 'image',
        user: "BalletBounce",
        pit: "Tar",
        image: "images/slime/tar05.jpg"
    },
    {
        id: 24,
        type: 'image',
        user: "SandalSquish",
        pit: "Tar",
        image: "images/slime/tar06.jpg"
    },
    {
        id: 25,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Tar",
        image: "images/slime/tar07.jpg"
    },
    {
        id: 26,
        type: 'image',
        user: "MascotPaws",
        pit: "Tar",
        image: "images/slime/tar08.jpg"
    },
    {
        id: 27,
        type: 'image',
        user: "TheGooGiant",
        pit: "Tar",
        image: "images/slime/tar09.jpg"
    },

    {
        id: 28,
        type: 'image',
        user: "BootsInThePit",
        pit: "School Glue",
        image: "images/slime/schoolglue1.jpg"
    },
    {
        id: 29,
        type: 'image',
        user: "SneakerSlime",
        pit: "School Glue",
        image: "images/slime/schoolglue2.jpg"
    },
    {
        id: 30,
        type: 'image',
        user: "NylonNoodle",
        pit: "School Glue",
        image: "images/slime/schoolglue3.jpg"
    },
    {
        id: 31,
        type: 'image',
        user: "LatexLurker",
        pit: "School Glue",
        image: "images/slime/schoolglue4.jpg"
    },
    {
        id: 32,
        type: 'image',
        user: "BalletBounce",
        pit: "School Glue",
        image: "images/slime/schoolglue5.jpg"
    },
    {
        id: 33,
        type: 'image',
        user: "SandalSquish",
        pit: "School Glue",
        image: "images/slime/schoolglue6.jpg"
    },
    {
        id: 34,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "School Glue",
        image: "images/slime/schoolglue7.jpg"
    },
    {
        id: 35,
        type: 'image',
        user: "MascotPaws",
        pit: "School Glue",
        image: "images/slime/schoolglue8.jpg"
    },
    {
        id: 36,
        type: 'image',
        user: "TheGooGiant",
        pit: "School Glue",
        image: "images/slime/schoolglue9.jpg"
    },

    {
        id: 37,
        type: 'image',
        user: "BootsInThePit",
        pit: "Rat Glue",
        image: "images/slime/ratglue01.jpg"
    },
    {
        id: 38,
        type: 'image',
        user: "SneakerSlime",
        pit: "Rat Glue",
        image: "images/slime/ratglue02.jpg"
    },
    {
        id: 39,
        type: 'image',
        user: "NylonNoodle",
        pit: "Rat Glue",
        image: "images/slime/ratglue03.jpg"
    },
    {
        id: 40,
        type: 'image',
        user: "LatexLurker",
        pit: "Rat Glue",
        image: "images/slime/ratglue04.jpg"
    },
    {
        id: 41,
        type: 'image',
        user: "BalletBounce",
        pit: "Rat Glue",
        image: "images/slime/ratglue05.jpg"
    },
    {
        id: 42,
        type: 'image',
        user: "SandalSquish",
        pit: "Rat Glue",
        image: "images/slime/ratglue06.jpg"
    },
    {
        id: 43,
        type: 'image',
        user: "LeatherInTheGoo",
        pit: "Rat Glue",
        image: "images/slime/ratglue07.jpg"
    },
    {
        id: 44,
        type: 'image',
        user: "MascotPaws",
        pit: "Rat Glue",
        image: "images/slime/ratglue08.jpg"
    },
    {
        id: 45,
        type: 'image',
        user: "TheGooGiant",
        pit: "Rat Glue",
        image: "images/slime/ratglue09.jpg"
    },
    {
        id: 80,
        type: 'image',
        user: "MascotPaws",
        pit: "Clay Mud",
        image: "images/slime/claymud08.jpg"
    },
    {
        id: 122,
        type: 'image',
        user: "BalletBounce",
        pit: "Melted Cheese",
        image: "images/slime/cheese05.jpg"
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