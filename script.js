const images = document.querySelectorAll(".image img");
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const caption = document.getElementById("caption");
const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;
let zoom = 1;
let slideShowInterval = null;

// Open Popup
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        updatePopup();
        popup.style.display = "flex";
    });
});

// Update Popup Content
function updatePopup(){
    const img = images[currentIndex];
    popupImg.src = img.src;
    caption.textContent = img.parentElement.dataset.caption;
    zoom = 1;
    popupImg.style.transform = "scale(1)";
}

// Close Popup
closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
    stopSlideshow();
});

// NAVIGATION
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updatePopup();
});
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updatePopup();
});

// Keyboard Support
document.addEventListener("keydown", e => {
    if(e.key === "ArrowRight") nextBtn.click();
    if(e.key === "ArrowLeft") prevBtn.click();
    if(e.key === "Escape") popup.style.display = "none";
});

// Zoom
document.getElementById("zoomIn").onclick = () => {
    zoom += 0.2;
    popupImg.style.transform = `scale(${zoom})`;
};
document.getElementById("zoomOut").onclick = () => {
    if(zoom > 0.4){
        zoom -= 0.2;
        popupImg.style.transform = `scale(${zoom})`;
    }
};

// Download
document.getElementById("downloadBtn").onclick = () => {
    const link = document.createElement("a");
    link.href = popupImg.src;
    link.download = "image.jpg";
    link.click();
};

// Dark Mode
document.getElementById("darkModeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};

// Like Button
document.querySelectorAll(".like").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.classList.toggle("active");
    });
});

// Search
document.getElementById("search").addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    document.querySelectorAll(".image").forEach(div => {
        const caption = div.dataset.caption.toLowerCase();
        div.style.display = caption.includes(value) ? "block" : "none";
    });
});

// Category Filter
document.getElementById("filter").addEventListener("change", e => {
    const value = e.target.value;
    document.querySelectorAll(".image").forEach(div => {
        div.style.display = value === "all" || div.dataset.category === value ? "block" : "none";
    });
});

// Slideshow
document.getElementById("slideShowBtn").onclick = () => {
    if(slideShowInterval){
        stopSlideshow();
    } else {
        startSlideshow();
    }
};

function startSlideshow(){
    slideShowInterval = setInterval(() => {
        nextBtn.click();
    }, 2000);
    document.getElementById("slideShowBtn").textContent = "⏸ Stop";
}

function stopSlideshow(){
    clearInterval(slideShowInterval);
    slideShowInterval = null;
    document.getElementById("slideShowBtn").textContent = "▶ Auto";
}
