const screens = [...document.querySelectorAll(".screen")];
const progress = document.getElementById("progress");
const order = ["welcome", "memories", "letter"];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  progress.textContent = `${String(order.indexOf(id) + 1).padStart(2, "0")} / 03`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});
document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.back));
});

const music = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");
let playing = false;
musicToggle.addEventListener("click", async () => {
  try {
    if (!playing) {
      await music.play();
      playing = true;
      musicToggle.textContent = "♫ Pausar";
    } else {
      music.pause();
      playing = false;
      musicToggle.textContent = "♫ Música";
    }
  } catch (error) {
    musicToggle.textContent = "♫ No disponible";
  }
});
