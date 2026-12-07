let dragged = null;

const dropArea = document.getElementById("drop-area");
const digitStack = document.getElementById("digit-stack")
const enterButton = document.getElementById("enter-button")

let fell = 0;
let phone = "";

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
  tile.style.setProperty("--digit-x", `${event.offsetX}px`);
  tile.style.setProperty("--digit-layer", digitStack.children.length - fell);
  digitStack.appendChild(tile);
  if (Math.abs(event.offsetX - (dropArea.clientWidth / 2)) > 15){
    if((event.offsetX - (dropArea.clientWidth / 2) > 15) && (event.offsetX - (dropArea.clientWidth / 2) < 40)){
      tile.classList.add("falling","fall-right");
    } else if((event.offsetX - (dropArea.clientWidth / 2) < -15) && (event.offsetX - (dropArea.clientWidth / 2) > -40)){
      tile.classList.add("falling", "fall-left");
    } else {
      tile.classList.add("falling");
    }
    fell++;
  }
  else{
    phone = tile.textContent + phone;};
    if(phone.length == 4 || phone.length == 8){
      phone = "-" + phone;
    }
});

enterButton.addEventListener("click", () => {
  alert(phone || "No digits stacked");
  while(digitStack.firstChild){
    digitStack.removeChild(digitStack.firstChild);
  }
  phone = "";
  fell = 0;
});