// ========================================
// GET HTML ELEMENTS
// ========================================

const galleryItems = document.querySelectorAll(".gallery-item");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const imageCounter = document.getElementById("imageCounter");

const closeBtn = document.getElementById("closeBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


// ========================================
// STORE VISIBLE IMAGES
// ========================================

let visibleImages = [];

let currentIndex = 0;


// ========================================
// UPDATE VISIBLE IMAGES
// ========================================

function updateVisibleImages() {

    visibleImages = Array.from(galleryItems).filter(item => {

        return item.style.display !== "none";

    });

}


// ========================================
// OPEN LIGHTBOX
// ========================================

function openLightbox(index) {

    updateVisibleImages();

    currentIndex = index;

    showImage();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


// ========================================
// CLOSE LIGHTBOX
// ========================================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";
}


// ========================================
// SHOW IMAGE
// ========================================

function showImage() {

    if (visibleImages.length === 0) {
        return;
    }

    const item = visibleImages[currentIndex];

    const image = item.querySelector("img");

    const title = item.querySelector("h3");

    const category = item.querySelector("span");


    // Update image

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;


    // Update title

    lightboxTitle.textContent = title.textContent;


    // Update category

    lightboxCategory.textContent = category.textContent;


    // Update counter

    imageCounter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}


// ========================================
// NEXT IMAGE
// ========================================

function showNextImage() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
}


// ========================================
// PREVIOUS IMAGE
// ========================================

function showPreviousImage() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
}


// ========================================
// IMAGE CLICK
// ========================================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        const index = visibleImages.indexOf(item);

        openLightbox(index);

    });

});


// ========================================
// NEXT BUTTON
// ========================================

nextBtn.addEventListener("click", (event) => {

    event.stopPropagation();

    showNextImage();

});


// ========================================
// PREVIOUS BUTTON
// ========================================

prevBtn.addEventListener("click", (event) => {

    event.stopPropagation();

    showPreviousImage();

});


// ========================================
// CLOSE BUTTON
// ========================================

closeBtn.addEventListener("click", () => {

    closeLightbox();

});


// ========================================
// CLOSE WHEN CLICKING BACKGROUND
// ========================================

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// ========================================
// KEYBOARD CONTROLS
// ========================================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }


    if (event.key === "ArrowRight") {

        showNextImage();

    }


    if (event.key === "ArrowLeft") {

        showPreviousImage();

    }


    if (event.key === "Escape") {

        closeLightbox();

    }

});


// ========================================
// CATEGORY FILTER
// ========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Add active class

        button.classList.add("active");


        // Get selected category

        const selectedCategory =
            button.dataset.category;


        // Filter gallery

        galleryItems.forEach(item => {

            const itemCategory =
                item.dataset.category;


            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });


        // Update visible images

        updateVisibleImages();

    });

});


// ========================================
// INITIALIZE
// ========================================

updateVisibleImages();