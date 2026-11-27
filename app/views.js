// Rendering: the deal cards, the detail page and the header stats. No
// network, no images — every card is built from the deal data alone, so what
// the screenshots show is exactly what the code renders.

import { discountPercent, savedAmount, verdictFor, money, checkedLabel } from "./verdict.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function verdictPill(deal) {
  const v = verdictFor(deal);
  return `<span class="verdict v${v.rank}">${v.label}</span>`;
}

export function cardHTML(deal) {
  const pct = discountPercent(deal);
  const v = verdictFor(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <p class="prices"><span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">save ${money(savedAmount(deal))}</span></p>
    <p class="verdict-line">${verdictPill(deal)} <span class="blurb">${esc(v.blurb)}</span></p>
    <p class="note">${esc(deal.note)}</p>
    <p class="meta">Checked ${checkedLabel(deal.checked)}</p>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}

export function listHTML(list) {
  if (!list.length) {
    return `<p class="empty">No deals match that search. Try clearing a filter — every deal on this board was checked today.</p>`;
  }
  return `<div class="grid">${list.map(cardHTML).join("")}</div>`;
}

export function detailHTML(deal) {
  const pct = discountPercent(deal);
  const v = verdictFor(deal);
  return `<article class="detail">
    <p class="crumbs"><a href="#/">← All deals</a> · ${esc(deal.category)} · ${esc(deal.store)}</p>
    <h2>${esc(deal.title)}</h2>
    <p class="prices big"><span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}%</span></p>
    <p class="save-line">You save ${money(savedAmount(deal))} off the usual price of ${money(deal.was)}.</p>
    <p class="verdict-line big">${verdictPill(deal)} <span class="blurb">${esc(v.blurb)}</span></p>
    <h3>Why this verdict</h3>
    <p class="note">${esc(deal.note)}</p>
    <h3>How it was checked</h3>
    <p class="meta">Price read ${checkedLabel(deal.checked)} at ${esc(deal.source)}.
    The store link below goes to the product search at ${esc(deal.store)} — prices move fast on
    Black Friday, so confirm the price there before you buy.</p>
    <p><a class="buy big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a></p>
  </article>`;
}

export function statsHTML(c) {
  return `<div class="stats">
    <div><strong>${c.deals}</strong><span>verified deals</span></div>
    <div><strong>${c.stores}</strong><span>stores</span></div>
    <div><strong>${c.categories}</strong><span>categories</span></div>
    <div><strong>${c.newLows}</strong><span>record lows</span></div>
    <div><strong>${money(c.totalSaved)}</strong><span>total savings if you bought one of each</span></div>
  </div>`;
}
