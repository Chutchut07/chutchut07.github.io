const navSidebar = document.getElementById("nav-sidebar");
const sideNavBtn = document.getElementById("sidebar-button");

sideNavBtn.addEventListener("click", () => {
    navSidebar.classList.toggle("open");
    sideNavBtn.classList.toggle("active");
});


const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeBtn = document.getElementById("close-modal");
const galleryItems = document.querySelectorAll(".gallery-item");

// Open modal when any card is tapped
galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
        const img = item.querySelector("img");
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalTitle.textContent = item.dataset.title;
        modalText.textContent = item.dataset.details;

        modal.classList.add("open");
    });
});

// Close when clicking 'X'
closeBtn.addEventListener("click", () => {
    modal.classList.remove("open");
});

// Close when clicking the dark backdrop outside the card
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});

// Close when pressing the Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("open");
    }
});
