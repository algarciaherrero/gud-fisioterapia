// Body map: pick a zone (button or dot) and get a WhatsApp message prepared for it.
const ZONES = [
  { name: "Cuello", x: 120, y: 58, text: "Rigidez y molestias cervicales: en la valoración vemos de dónde vienen." },
  { name: "Hombro", x: 155, y: 79, text: "Exploramos movilidad, fuerza y los gestos que te provocan molestias." },
  { name: "Espalda", x: 120, y: 138, text: "Valoramos tus molestias y cómo afectan a tu movimiento diario." },
  { name: "Cadera", x: 145, y: 175, text: "Exploramos la movilidad y la función de la cadera." },
  { name: "Rodilla", x: 101, y: 232, text: "Valoramos la función de la rodilla y tus objetivos de actividad." },
  { name: "Tobillo", x: 142, y: 302, text: "Exploramos movilidad, estabilidad y vuelta a la actividad." },
];
const SVG_NS = "http://www.w3.org/2000/svg";

const buttonList = document.getElementById("zones");
const dotGroup = document.getElementById("dots");
const title = document.getElementById("zoneTitle");
const text = document.getElementById("zoneText");
const cta = document.getElementById("zoneCta");

function selectZone(index) {
  const zone = ZONES[index];
  title.textContent = zone.name;
  text.textContent = zone.text;
  const message = `Hola Pablo, tengo molestias en ${zone.name.toLowerCase()} y me gustaría pedir una valoración`;
  cta.href = `https://wa.me/34642490167?text=${encodeURIComponent(message)}`;
  [...buttonList.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  [...dotGroup.children].forEach((dot, i) => {
    dot.setAttribute("fill", i === index ? "#0c1f29" : "#1ba3dd");
    dot.setAttribute("r", i === index ? 10 : 7);
  });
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
  dot.setAttribute("stroke", "white");
  dot.setAttribute("stroke-width", "2");
  dot.style.cursor = "pointer";
  dot.addEventListener("click", () => selectZone(index));
  dotGroup.append(dot);
});

selectZone(2);
