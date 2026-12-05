const audio = document.getElementById("christmasAudio");
const musicButton = document.getElementById("musicButton");
const welcome = document.getElementById("welcome");
const enterButton = document.getElementById("enterButton");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Autoplay with sound may be blocked by browsers. The Enter button is a user gesture,
// so it also tries to start the song when the visitor enters the site.
async function startMusic() {
  try {
    audio.volume = 0.42;
    await audio.play();
    musicButton.textContent = "♫ Mute Music";
    musicButton.setAttribute("aria-pressed", "true");
  } catch {
    musicButton.textContent = "♫ Play Music";
    musicButton.setAttribute("aria-pressed", "false");
  }
}
window.addEventListener("load", startMusic);
enterButton.addEventListener("click", async () => {
  welcome.classList.add("hide");
  await startMusic();
});
musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    await startMusic();
  } else {
    audio.pause();
    musicButton.textContent = "♫ Play Music";
    musicButton.setAttribute("aria-pressed", "false");
  }
});

// Responsive mobile navigation
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Event countdown: 17 December 2026, 10:30 AM Sri Lanka time.
const eventTime = new Date("2026-12-17T10:30:00+05:30").getTime();
function updateCountdown() {
  const left = eventTime - Date.now();
  const note = document.getElementById("countdownNote");
  if (left <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent = "00");
    note.textContent = "Today is the day! Enjoy FROZEN BLOOM!";
    return;
  }
  let value = left;
  const days = Math.floor(value / 86400000); value %= 86400000;
  const hours = Math.floor(value / 3600000); value %= 3600000;
  const minutes = Math.floor(value / 60000); value %= 60000;
  const seconds = Math.floor(value / 1000);
  document.getElementById("days").textContent = String(days).padStart(2,"0");
  document.getElementById("hours").textContent = String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Official poster lightbox
const posterModal = document.getElementById("posterModal");
document.getElementById("posterOpen").addEventListener("click", () => posterModal.classList.add("open"));
document.getElementById("posterClose").addEventListener("click", () => posterModal.classList.remove("open"));
posterModal.addEventListener("click", e => { if (e.target === posterModal) posterModal.classList.remove("open"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") posterModal.classList.remove("open"); });

// Decorative snowfall
const snowLayer = document.querySelector(".snow-layer");
for (let i = 0; i < 75; i++) {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = Math.random() > .55 ? "❄" : "•";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (7 + Math.random() * 13) + "px";
  flake.style.animationDuration = (8 + Math.random() * 14) + "s";
  flake.style.animationDelay = (-Math.random() * 20) + "s";
  snowLayer.appendChild(flake);
}