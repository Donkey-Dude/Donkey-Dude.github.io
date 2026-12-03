let dragged = null;

const dropArea = document.getElementById("drop-area");
const digitStack = document.getElementById("digit-stack")

document.querySelectorAll(".digit").forEach((digit) => {
  digit.addEventListener("dragstart", (event) => {
    dragged = event.target
  });
});

dropArea.addEventListener("dragover", (event) => {
  event.preventDefault()
});

dropArea.addEventListener("drop", (event) => {
  event.preventDefault();
  const tile = document.createElement("div");
  tile.className = "stacked-digit";
  tile.textContent = dragged.dataset.digit;
  tile.style.setProperty("--digit-x", `${event.clientX - 400}px`);
  tile.style.setProperty("--digit-layer", digitStack.children.length);
  digitStack.appendChild(tile);
});