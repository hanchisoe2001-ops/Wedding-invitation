// =========================
 // WEDDING INVITATION SETTINGS
 // Update these values before publishing.
 // =========================
const WEDDING_DATE = "2030-05-08T10:00:00+06:30";
const RSVP_WHATSAPP_NUMBER = "959123456789"; // Replace with your WhatsApp number, country code included, no + sign.
const GOOGLE_MAPS_QUERY = "Tachileik, Myanmar"; // Replace with your exact wedding venue.

const audio = document.getElementById("weddingAudio");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

window.addEventListener("load", () => {
  window.setTimeout(() => document.getElementById("pageLoader")?.classList.add("loaded"), 450);
});

// Countdown
const targetTime = new Date(WEDDING_DATE).getTime();
const countdownIds = ["days", "hours", "minutes", "seconds"];

function updateCountdown() {
  const now = Date.now();
  const remaining = targetTime - now;
  const countdown = document.getElementById("countdown");

  if (Number.isNaN(targetTime)) {
    countdown.innerHTML = "<p>Please set a valid wedding date.</p>";
    return;
  }
  if (remaining <= 0) {
    countdown.innerHTML = '<p class="countdown-message">Today is the day! With love, Yaw Han & Ei Ei Win.</p>';
    return;
  }

  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];
  values.forEach((value, index) => {
    const element = document.getElementById(countdownIds[index]);
    if (element) element.textContent = index === 0 ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Background music. Browsers require a visitor's tap before audio can play.
musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.classList.add("playing");
      musicLabel.textContent = "Pause Music";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      alert("Please add your music file at assets/wedding-music.mp3, then try again.");
    }
  } else {
    audio.pause();
    musicToggle.classList.remove("playing");
    musicLabel.textContent = "Play Music";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

// RSVP opens a pre-filled WhatsApp message.
document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const guests = document.getElementById("guestCount").value;
  const attendance = document.getElementById("attendance").value;
  const message = document.getElementById("guestMessage").value.trim();

  if (!name) {
    document.getElementById("guestName").focus();
    return;
  }

  const text = [
    "Wedding RSVP — Mg Yaw Han & Ma Ei Ei Win",
    `Name: ${name}`,
    `Guests: ${guests}`,
    `Response: ${attendance}`,
    message ? `Message: ${message}` : ""
  ].filter(Boolean).join("\n");

  if (!RSVP_WHATSAPP_NUMBER || RSVP_WHATSAPP_NUMBER === "959123456789") {
    alert("Please update RSVP_WHATSAPP_NUMBER in script.js with your WhatsApp number before using RSVP.");
    return;
  }
  const url = `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

// Google Maps venue link.
document.getElementById("mapLink").href =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GOOGLE_MAPS_QUERY)}`;

// Scroll reveal animations.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Gallery lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = () => {
  lightbox.classList.remove("open");
  document.body.classList.remove("no-scroll");
  lightboxImage.src = "";
};
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add("open");
    document.body.classList.add("no-scroll");
  });
});
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});
