// Output and events only. textContent is used so user text is never run as HTML.
const KEY = "sis06-bookings";
const el = (id) => document.getElementById(id);

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((b) => b && typeof b.name === "string" && Number.isInteger(b.seats) && b.seats >= 1 && b.seats <= 4);
  } catch {
    return [];
  }
}

let bookings = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(bookings));
    return true;
  } catch {
    return false;
  }
}

function show(text, isError) {
  el("message").textContent = text;
  el("message").className = isError ? "error" : "";
}

function render() {
  el("left").textContent = `Seats left: ${seatsLeft(bookings)} of ${CAPACITY}`;
  el("list").replaceChildren(
    ...bookings.map((b) => {
      const li = document.createElement("li");
      li.textContent = `${b.name}: ${b.seats}`;
      return li;
    })
  );
}

el("book").addEventListener("click", () => {
  const result = book(bookings, el("name").value, el("seats").value);
  bookings = result.bookings;
  const saved = save();
  show(saved ? result.message : `${result.message} (not saved in this browser)`, !result.ok || !saved);
  render();
});

el("reset").addEventListener("click", () => {
  bookings = [];
  save();
  show("List cleared", false);
  render();
});

render();
