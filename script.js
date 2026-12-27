// Небольшие декоративные эффекты без сторонних библиотек.
const surpriseButton = document.querySelector("#surpriseButton");
const surpriseMessage = document.querySelector("#surpriseMessage");
const confettiLayer = document.querySelector("#confettiLayer");

surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "Ура! С праздником, Вика! ♡";
  surpriseButton.disabled = true;
  launchConfetti();
});

function launchConfetti() {
  const colors = ["#f3c5cf", "#e7b77e", "#ffffff", "#d98fa2", "#f7e6bd"];
  const amount = window.matchMedia("(max-width: 600px)").matches ? 65 : 110;

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
    piece.style.setProperty("--fall-time", `${2.8 + Math.random() * 2.2}s`);
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    confettiLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 6000);
  }
}

// Лёгкие фоновые искорки. Их мало, чтобы не перегружать страницу.
const sparkleContainer = document.querySelector(".sparkles");
for (let i = 0; i < 18; i++) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.textContent = "✦";
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.fontSize = `${7 + Math.random() * 9}px`;
  sparkle.style.animationDelay = `${Math.random() * 3}s`;
  sparkleContainer.appendChild(sparkle);
}
