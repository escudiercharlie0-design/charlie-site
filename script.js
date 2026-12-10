const canvas = document.getElementById("field");
const context = canvas.getContext("2d");
const menu = document.querySelector(".menu");
const panel = document.querySelector(".nav-panel");

let width = 0;
let height = 0;
let pointerX = 0;
let pointerY = 0;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawField() {
  context.clearRect(0, 0, width, height);

  const gradient = context.createRadialGradient(
    pointerX || width * 0.72,
    pointerY || height * 0.42,
    0,
    pointerX || width * 0.72,
    pointerY || height * 0.42,
    320
  );
  gradient.addColorStop(0, "rgba(200, 255, 53, 0.07)");
  gradient.addColorStop(1, "rgba(200, 255, 53, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "rgba(236, 236, 231, 0.08)";
  for (let x = 48; x < width; x += 64) {
    for (let y = 84; y < height; y += 64) {
      const distance = Math.hypot(x - (pointerX || 0), y - (pointerY || 0));
      if (distance < 220) {
        context.beginPath();
        context.arc(x, y, 1.2, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  requestAnimationFrame(drawField);
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
});

menu.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  panel.classList.toggle("open", isOpen);
  menu.setAttribute("aria-expanded", String(isOpen));
});

panel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    panel.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
    card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

resize();
drawField();
