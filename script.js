const scene = document.querySelector(".scene");
const envelope = document.querySelector("#envelope");
const openButton = document.querySelector("#openButton");
const letter = document.querySelector("#letter");
const hint = document.querySelector("#hint");
const closeButton = document.querySelector("#closeButton");

openButton.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  hint.textContent = "Una pequeña parte de mí, en estas palabras...";
  window.setTimeout(() => {
    letter.classList.add("visible");
    letter.setAttribute("aria-hidden", "false");
    scene.classList.add("show-letter");
    letter.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1250);
});

closeButton.addEventListener("click", () => {
  letter.classList.remove("visible");
  letter.setAttribute("aria-hidden", "true");
  scene.classList.remove("show-letter");
  envelope.classList.remove("open");
  hint.textContent = "Toca el sobre para abrirlo";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
