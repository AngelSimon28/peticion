const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const container = document.querySelector(".container");

let noClicks = 0;

const yesTexts = [
  "Sí 💖",
  "¿Segura? 🥺",
  "¿Ya no me quieres? 😢",
  "💖 Ya no hay mas opciones jejej 💖"
];

function moveNoButton() {
  noClicks++;

  // Mover botón NO
  const rect = container.getBoundingClientRect();
  const x = Math.random() * (rect.width - 100);
  const y = Math.random() * 40;

  noBtn.style.transform = `translate(${x - rect.width / 2}px, ${y}px)`;

  // Agrandar botón SÍ
  const scale = 1 + noClicks * 0.25;
  yesBtn.style.transform = `translateX(-110%) scale(${scale})`;

  // Cambiar texto
  if (noClicks < yesTexts.length) {
    yesBtn.textContent = yesTexts[noClicks];
  }

  // Al tercer intento desaparece NO
  if (noClicks >= 3) {
    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";
  }
}

// Desktop
noBtn.addEventListener("mouseover", moveNoButton);

// Mobile
noBtn.addEventListener("touchstart", moveNoButton);

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      width:100%;
      display:flex;
      justify-content:center;
      align-items:center;
      text-align:center;
      padding:20px;
      color:white;

      background: #ff512f;
      background: -webkit-linear-gradient(to right, #ff512f, #dd2476);
      background: linear-gradient(to right, #ff512f, #dd2476);

      animation: fadeIn 1s ease;
    ">
      <h1>💖 Jejejej GANÉ 💖<br>Te amo ✨</h1>
    </div>
  `;
});
