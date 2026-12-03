let dragged = null;

const dropArea = document.getElementById("drop-area");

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
});