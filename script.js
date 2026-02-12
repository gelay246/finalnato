function goNext() {
  document.getElementById("slide1").style.display = "none";
  document.getElementById("slide2").style.display = "flex";
}

/* Falling hearts & flowers */
const container = document.querySelector(".falling-container");

function createFall() {
  const element = document.createElement("div");
  element.classList.add("fall");

  const icons = ["❤️", "🌸", "💖", "🌷"];
  element.innerText = icons[Math.floor(Math.random() * icons.length)];

  element.style.left = Math.random() * 100 + "vw";
  element.style.animationDuration = (5 + Math.random() * 5) + "s";
  element.style.fontSize = (15 + Math.random() * 20) + "px";

  container.appendChild(element);

  setTimeout(() => {
    element.remove();
  }, 10000);
}

setInterval(createFall, 500);
