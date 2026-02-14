const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const heartsLayer = document.getElementById("heartsLayer");

yesBtn.addEventListener("click", () => {
  response.textContent = "Te elijo a ti 💖 Gracias por hacer la vida más bonita ✨";
  rainHearts(26);
});

// El NO se mueve suave (romántico, no tan meme)
noBtn.addEventListener("mouseenter", () => {
  const card = document.querySelector(".card");
  const rect = card.getBoundingClientRect();

  // límites dentro de la tarjeta
  const maxX = rect.width - noBtn.offsetWidth - 10;
  const maxY = 90; // para no irse encima de la foto (ajústalo si quieres)

  const x = 10 + Math.random() * maxX;
  const y = 210 + Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

function rainHearts(amount){
  for(let i=0; i<amount; i++){
    setTimeout(dropHeart, i * 60);
  }
}

function dropHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = pick(["💖","💘","💝","❤️","💕"]);

  const left = Math.random() * 100;       // vw
  const size = 16 + Math.random() * 18;
  const duration = 2.0 + Math.random() * 2.2;

  heart.style.left = left + "vw";
  heart.style.fontSize = size + "px";
  heart.style.animationDuration = duration + "s";

  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

function pick(arr){
  return arr[Math.floor(Math.random() * arr.length)];
}
