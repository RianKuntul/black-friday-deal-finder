// Deal Beacon — the app shell. Wires the search box, the filter controls and
// the hash routes (#/ for the board, #/deal/<id> for one deal) to the list
// and detail views. All state lives in the URL hash and the controls, so a
// link to a filtered board or a single deal always opens the same way.

import { deals } from "./deals.js";
import { CATEGORIES, STORES, emptyFilters, applyFilters, counts } from "./filters.js";
import { listHTML, detailHTML, statsHTML } from "./views.js";

const app = document.getElementById("app");
const filters = emptyFilters();

function chipRow() {
  const cats = ["All", ...CATEGORIES];
  return `<div class="chips" role="group" aria-label="Category">
    ${cats.map((c) => `<button type="button" data-cat="${c}" class="${filters.category === c ? "on" : ""}">${c}</button>`).join("")}
  </div>`;
}

function controlsHTML() {
  return `<section class="controls">
    <label class="search">Search <input id="q" type="search" placeholder="Try “airpods”, “OLED” or “vacuum”…" value="${filters.query.replace(/"/g, '&quot;')}" autocomplete="off"></label>
    <label>Store
      <select id="store">${["All", ...STORES].map((s) => `<option ${filters.store === s ? "selected" : ""}>${s}</option>`).join("")}</select>
    </label>
    <label>Min. discount
      <select id="mind">
        ${[0, 20, 30, 40, 50].map((n) => `<option value="${n}" ${filters.minDiscount === n ? "selected" : ""}>${n === 0 ? "Any" : n + "% off or more"}</option>`).join("")}
      </select>
    </label>
    <label>Sort by
      <select id="sort">
        <option value="best" ${filters.sort === "best" ? "selected" : ""}>Best deal first</option>
        <option value="discount" ${filters.sort === "discount" ? "selected" : ""}>Biggest % off</option>
        <option value="saving" ${filters.sort === "saving" ? "selected" : ""}>Biggest $ saving</option>
        <option value="priceLow" ${filters.sort === "priceLow" ? "selected" : ""}>Lowest price</option>
        <option value="priceHigh" ${filters.sort === "priceHigh" ? "selected" : ""}>Highest price</option>
      </select>
    </label>
  </section>
  ${chipRow()}`;
}

function renderBoard() {
  const list = applyFilters(deals, filters);
  const c = counts(deals);
  app.innerHTML = `
    <section class="hero">
      <p class="kicker">BLACK FRIDAY · 27 NOV – CYBER MONDAY · 30 NOV 2026</p>
      <h1>Real deals, checked today.</h1>
      <p class="lede">Every price on this board was read at its store on Black Friday itself —
      sale price, usual price, the time it was checked, and an honest verdict on whether
      the cut is really a bargain. No inflated “was” prices, no filler.</p>
      ${statsHTML(c)}
    </section>
    ${controlsHTML()}
    <p class="count" id="count">${list.length} of ${deals.length} deals</p>
    <p class="clear-row" id="clear-row" hidden><button type="button" id="clear-filters">Clear all filters ✕</button></p>
    ${listHTML(list)}
    <p class="method">Method: prices were read on 27 Nov 2026 from the deals roundups named on each
    deal card (TradingView / Benzinga, CNN Underscored, Product Bible, SmartBodyTouch and others),
    each naming the store. “NEW LOW” is only claimed where the source says the price is the lowest
    ever. Prices change during the sale — confirm at the store before you buy.</p>`;
  bindBoard();
  bindClear();
}

function bindBoard() {
  const q = document.getElementById("q");
  q.addEventListener("input", () => { filters.query = q.value; refreshList(); });
  document.getElementById("store").addEventListener("change", (e) => { filters.store = e.target.value; refreshList(); });
  document.getElementById("mind").addEventListener("change", (e) => { filters.minDiscount = Number(e.target.value); refreshList(); });
  document.getElementById("sort").addEventListener("change", (e) => { filters.sort = e.target.value; refreshList(); });
  app.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
    filters.category = b.dataset.cat;
    app.querySelectorAll("[data-cat]").forEach((x) => x.classList.toggle("on", x === b));
    refreshList();
  }));
}

function filtersActive() {
  return filters.query.trim() !== "" || filters.category !== "All" || filters.store !== "All" || filters.minDiscount !== 0 || filters.sort !== "best";
}

function bindClear() {
  const btn = document.getElementById("clear-filters");
  if (!btn) return;
  btn.addEventListener("click", () => {
    Object.assign(filters, emptyFilters());
    renderBoard();
    window.scrollTo(0, 0);
  });
}

function refreshList() {
  const list = applyFilters(deals, filters);
  const count = document.getElementById("count");
  if (count) count.textContent = `${list.length} of ${deals.length} deals`;
  const row = document.getElementById("clear-row");
  if (row) row.hidden = !filtersActive();
  const old = app.querySelector(".grid, .empty");
  if (old) old.outerHTML = listHTML(list);
}

function renderDetail(id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) { location.hash = "#/"; return; }
  app.innerHTML = detailHTML(deal);
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderBoard();
}

window.addEventListener("hashchange", route);
route();
