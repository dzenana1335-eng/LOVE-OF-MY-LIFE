
// Kada se stranica učita, pokreni skriptu
document.addEventListener("DOMContentLoaded", () => {

  // 💖 Unesi datum kada ste počeli vezu
  const startDate = new Date("2023-03-15T00:00:00");

  function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const timerEl = document.getElementById("timer");
    if (timerEl) {
    }
  }

  // Osvježava timer svake sekunde
  setInterval(updateTimer, 1000);
  updateTimer();

  // 💌 Tajna poruka — klikni da otkriješ
  const secretBtn = document.getElementById("secretBtn");
  const secretMsg = document.getElementById("secretMessage");

  if (secretBtn && secretMsg) {
    secretBtn.addEventListener("click", function() {
      if (secretMsg.classList.contains("hidden")) {
        secretMsg.classList.remove("hidden");
        this.textContent = "💗 My secret is revealed!";
      } else {
        secretMsg.classList.add("hidden");
        this.textContent = "💌 Tap to reveal message";
      }
    });
  }

  // 💓 Animirana srca
  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
  setInterval(createHeart, 500);
// 💓 Animirana srca
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 500);
});