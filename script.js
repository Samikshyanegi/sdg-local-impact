const CATEGORIES = ["Red Cross", "Government hospital", "Security-force hospital", "Private hospital", "Other"];
const KEYS = { favs: "bc_favs", added: "bc_added" };

const state = { records: [], favs: [], query: "", category: "all", sort: "asc", favOnly: false };

const $ = (id) => document.getElementById(id);
const cardsEl = $("cards"), messageEl = $("message"), summaryEl = $("summary");

const readStore = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
};
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const esc = (text) => String(text).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---- filtering, sorting ----
const matchesQuery = ({ name, area, phone }) =>
  `${name} ${area} ${phone}`.toLowerCase().includes(state.query.trim().toLowerCase());

const matchesCategory = ({ category }) =>
  state.category === "all" || category === state.category;

const matchesFav = ({ id }) => !state.favOnly || state.favs.includes(id);

// records with no distance yet always go last
const byDistance = (a, b) => {
  if (a.distanceKm === null) return 1;
  if (b.distanceKm === null) return -1;
  return state.sort === "asc" ? a.distanceKm - b.distanceKm : b.distanceKm - a.distanceKm;
};

const getVisible = () =>
  state.records.filter(matchesQuery).filter(matchesCategory).filter(matchesFav).sort(byDistance);

// ---- rendering ----
const cardHTML = ({ id, name, area, category, phone, hours, distanceKm }) => {
  const isFav = state.favs.includes(id);
  const dist = distanceKm === null ? "Distance not measured yet" : `${distanceKm} km away`;
  return `<article class="card">
    <span class="tag">${esc(category)}</span>
    <h3>${esc(name)}</h3>
    <p>${esc(area)}</p>
    <p>Phone: <a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}">${esc(phone)}</a></p>
    <p>Hours: ${esc(hours)}</p>
    <p>${dist}</p>
    <button class="fav" data-id="${id}" aria-pressed="${isFav}">${isFav ? "Saved" : "Save as favourite"}</button>
  </article>`;
};

const renderSummary = (visible) => {
  const { count, withDist, total } = visible.reduce((acc, { distanceKm }) => ({
    count: acc.count + 1,
    withDist: acc.withDist + (distanceKm === null ? 0 : 1),
    total: acc.total + (distanceKm === null ? 0 : distanceKm)
  }), { count: 0, withDist: 0, total: 0 });
  const avg = withDist ? `${(total / withDist).toFixed(1)} km` : "not available yet";
  summaryEl.textContent = `Showing ${count} of ${state.records.length} centers. Average distance: ${avg}.`;
};

const showMessage = (text) => { messageEl.textContent = text; messageEl.hidden = !text; };

const render = () => {
  const visible = getVisible();
  cardsEl.innerHTML = visible.map(cardHTML).join("");
  renderSummary(visible);
  showMessage(visible.length ? "" : "No centers match your search. Try a different word or choose All categories.");
};

// ---- favourites (event delegation: one listener on the container) ----
cardsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".fav");
  if (!button) return;
  const id = Number(button.dataset.id);
  state.favs = state.favs.includes(id) ? state.favs.filter((f) => f !== id) : [...state.favs, id];
  writeStore(KEYS.favs, state.favs);
  render();
});

// ---- controls ----
$("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
$("category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("favOnly").addEventListener("change", (e) => { state.favOnly = e.target.checked; render(); });

// ---- form ----
const rules = {
  name: (v) => v.length < 3 ? "Enter the center name (at least 3 characters)." : "",
  area: (v) => v.length < 2 ? "Enter the area, for example Baneshwor." : "",
  category: (v) => CATEGORIES.includes(v) ? "" : "Choose a category.",
  phone: (v) => /^[\d\s+\-/]{7,25}$/.test(v) ? "" : "Enter a valid phone number (digits, spaces, + or -).",
  hours: (v) => v.length < 3 ? "Enter opening hours, for example 7 AM-7 PM." : "",
  distanceKm: (v) => v === "" || Number.isNaN(Number(v)) || Number(v) < 0 ? "Enter a distance of 0 or more." : ""
};
const errorIds = { name: "eName", area: "eArea", category: "eCategory", phone: "ePhone", hours: "eHours", distanceKm: "eDistance" };

$("reportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  Object.keys(data).forEach((k) => { data[k] = String(data[k]).trim(); });
  const errors = Object.keys(rules).map((k) => [k, rules[k](data[k] ?? "")]);
  errors.forEach(([k, msg]) => { $(errorIds[k]).textContent = msg; });
  if (errors.some(([, msg]) => msg)) return;

  const added = readStore(KEYS.added);
  const id = Date.now();
  const record = { id, ...data, distanceKm: Number(data.distanceKm) };
  writeStore(KEYS.added, [...added, record]);
  state.records = [...state.records, record];
  e.target.reset();
  render();
});

// ---- startup ----
const fillCategories = () => {
  $("category").insertAdjacentHTML("beforeend", CATEGORIES.map((c) => `<option>${c}</option>`).join(""));
  $("fCategory").innerHTML = `<option value="">Choose...</option>` + CATEGORIES.map((c) => `<option>${c}</option>`).join("");
};

const init = async () => {
  fillCategories();
  state.favs = readStore(KEYS.favs);
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const base = await response.json();
    state.records = [...base, ...readStore(KEYS.added)];
    render();
  } catch (err) {
    showMessage("Sorry, the list of centers could not be loaded. Check your connection and refresh the page.");
  }
};
init();
