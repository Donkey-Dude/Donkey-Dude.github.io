let dragged = null;

const dropArea = document.getElementById("drop-area");
const digitStack = document.getElementById("digit-stack")
const enterButton = document.getElementById("enter-button")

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

  if (!(Math.abs(event.offsetX - (dropArea.clientWidth / 2)) > 18)){
  const tile = document.createElement("div");
  tile.className = "stacked-digit";
  tile.textContent = dragged.dataset.digit;
  tile.style.setProperty("--digit-x", `${event.offsetX}px`);
  tile.style.setProperty("--digit-layer", digitStack.children.length);
  digitStack.appendChild(tile);
}});

enterButton.addEventListener("click", () => {
  let phone = "";
  for (const tile of digitStack.children) {
    phone += tile.textContent;
  }
  alert(phone || "No digits stacked");
});