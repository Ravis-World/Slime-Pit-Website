const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });
}


// Image fullscreen viewer

const lightbox = document.createElement("div");
lightbox.className = "image-lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image">
        &times;
    </button>

    <img class="lightbox-image" src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxClose = lightbox.querySelector(".lightbox-close");

document.addEventListener("click", event => {
    const image = event.target.closest(".gallery-card img");

    if (!image) {
        return;
    }

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("open");
    document.body.classList.add("lightbox-open");
});

lightboxClose.addEventListener("click", () => {
    closeLightbox();
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.classList.remove("lightbox-open");

    lightboxImage.src = "";
}