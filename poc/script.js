// Shows whether the clinic is open right now, from the visitor's clock (Madrid hours).
// Without JavaScript the hero keeps the static opening hours.

const OPENING_HOURS = {
  1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 18],
};

function madridNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
  }).formatToParts(new Date());
  const get = (type) => parts.find((part) => part.type === type).value;
  const weekdays = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { day: weekdays[get("weekday")], hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

function describeStatus({ day, hour }) {
  const today = OPENING_HOURS[day];
  if (today && hour >= today[0] && hour < today[1]) {
    return { open: true, text: `Abierto ahora, hasta las ${today[1]}:00` };
  }
  if (today && hour < today[0]) {
    return { open: false, text: `Cerrado ahora, abre hoy a las ${today[0]}:00` };
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = (day + offset) % 7;
    if (OPENING_HOURS[next]) {
      const label = offset === 1 ? "mañana" : ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"][next];
      return { open: false, text: `Cerrado ahora, abre ${label} a las ${OPENING_HOURS[next][0]}:00` };
    }
  }
  return null;
}

function renderStatus() {
  const tag = document.querySelector("[data-status-tag]");
  if (!tag) return;
  const now = madridNow();
  const status = describeStatus(now);
  if (status) {
    tag.textContent = status.text;
    tag.classList.add(status.open ? "tag--in" : "tag--out");
  }
  const todayRow = document.querySelector(`.hours tr[data-days*="${now.day}"]`);
  if (todayRow) todayRow.classList.add("is-today");
}

renderStatus();
