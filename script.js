
let images = document.querySelectorAll(".gallery img");
let current = 0;

function openImage(src) {
    document.getElementById("lightbox").style.display = "flex";

    for (let i = 0; i < images.length; i++) {
        if (images[i].src === src) {
            current = i;
            break;
        }
    }

    document.getElementById("bigImage").src = images[current].src;
}

function nextImage() {
    current++;

    if (current >= images.length) {
        current = 0;
    }

    document.getElementById("bigImage").src = images[current].src;
}

function prevImage() {
    current--;

    if (current < 0) {
        current = images.length - 1;
    }

    document.getElementById("bigImage").src = images[current].src;
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}
document.addEventListener("keydown", function(event) {
    if (document.getElementById("lightbox").style.display === "flex") {

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            prevImage();
        }

        if (event.key === "Escape") {
            closeImage();
        }
    }
});