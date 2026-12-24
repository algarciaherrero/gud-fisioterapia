// Mobile menu toggle and body map with a WhatsApp message prepared per zone.
const menuButton = document.querySelector(".menu");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

const ZONES = [
  { name: "Cuello", x: 110, y: 62, text: "Valoración de la movilidad cervical y de las molestias de cuello." },
  { name: "Hombro", x: 150, y: 80, text: "Valoración del hombro en tus actividades diarias o deportivas." },
  { name: "Espalda", x: 110, y: 145, text: "Exploración del movimiento y de las molestias de espalda." },
  { name: "Cadera", x: 130, y: 187, text: "Valoración de la movilidad y la función de la cadera." },
  { name: "Rodilla", x: 91, y: 252, text: "Exploración de las molestias y la función de la rodilla." },
  { name: "Tobillo", x: 132, y: 316, text: "Valoración de la movilidad y la estabilidad del tobillo." },
];
const SVG_NS = "http://www.w3.org/2000/svg";
const buttonList = document.getElementById("zones");
const dotGroup = document.getElementById("dots");
const zoneText = document.getElementById("zonetext");
const zoneCta = document.getElementById("zonecta");

function selectZone(index) {
  const zone = ZONES[index];
  zoneText.textContent = zone.text;
  const message = `Hola Pablo, tengo molestias en ${zone.name.toLowerCase()} y me gustaría pedir una valoración`;
  zoneCta.href = `https://wa.me/34642490167?text=${encodeURIComponent(message)}`;
  zoneCta.textContent = `Escribir sobre ${zone.name.toLowerCase()} por WhatsApp ↗`;
  [...buttonList.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  [...dotGroup.children].forEach((dot, i) => dot.setAttribute("r", i === index ? 12 : 6));
}

ZONES.forEach((zone, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = zone.name;
  button.addEventListener("click", () => selectZone(index));
  buttonList.append(button);

  const dot = document.createElementNS(SVG_NS, "circle");
  dot.setAttribute("cx", zone.x);
  dot.setAttribute("cy", zone.y);
  dot.setAttribute("fill", "#1ba3dd");
  dot.style.cursor = "pointer";
  dot.addEventListener("click", () => selectZone(index));
  dotGroup.append(dot);
});

selectZone(0);
