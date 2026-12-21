// ================================
// WEDDING SETTINGS
// ================================

const WEDDING_DATE = "2030-05-08T10:00:00+06:30";

// IMPORTANT: Replace this with your WhatsApp number.
// Example: Myanmar number 09xxxxxxxxx -> 959xxxxxxxxx
const RSVP_WHATSAPP_NUMBER = "959123456789";


// ================================
// PAGE LOADER
// ================================

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 700);
});


// ================================
// COUNTDOWN
// ================================

function updateCountdown() {
  const weddingDate = new Date(WEDDING_DATE).getTime();
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<h3>THE BIG DAY IS HERE!</h3>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ================================
// BACKGROUND MUSIC
// ================================

const music = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicBtn.innerHTML = "♫ <span>PAUSE MUSIC</span>";
    } else {
      music.pause();
      musicBtn.innerHTML = "♫ <span>PLAY MUSIC</span>";
    }
  } catch (error) {
    alert("Music could not be played. Please check your music file.");
  }
});


// ================================
// GALLERY IMAGE ERROR HANDLING
// ================================

const galleryItems = [...document.querySelectorAll(".gallery-item")];

galleryItems.forEach((item) => {
  const img = item.querySelector("img");

  img.addEventListener("error", () => {
    img.alt = "Image unavailable - please check the image URL";
    item.classList.add("image-error");
    item.setAttribute("title", "Image not found. Check the GitHub file name.");
  });
});


// ================================
// IMAGE LIGHTBOX
// ================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeBtn = document.getElementById("lightboxClose");
const prevBtn = document.getElementById("lightboxPrev");
const nextBtn = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function showImage(index) {
  currentImageIndex = (index + galleryItems.length) % galleryItems.length;

  const imageUrl = galleryItems[currentImageIndex].dataset.full;
  lightboxImage.src = imageUrl;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => showImage(index));
});

closeBtn.addEventListener("click", closeLightbox);

prevBtn.addEventListener("click", () => {
  showImage(currentImageIndex - 1);
});

nextBtn.addEventListener("click", () => {
  showImage(currentImageIndex + 1);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
  if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
});


// ================================
// RSVP WHATSAPP
// ================================

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (RSVP_WHATSAPP_NUMBER === "959123456789") {
    alert("Please update the WhatsApp number in script.js first.");
    return;
  }

  const name = document.getElementById("guestName").value.trim();
  const guests = document.getElementById("guestCount").value;
  const attendance = document.getElementById("attendance").value;

  const message =
`Wedding RSVP 💍

Name: ${name}
Number of Guests: ${guests}
Attendance: ${attendance}

Wedding of Mg Yaw Han & Ma Ei Ei Win
Date: 8 May 2030`;

  const whatsappURL =
    `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});
