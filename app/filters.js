// Filtering and sorting: everything the search box and the filter controls
// do. Pure functions over the deal list, so the list view and the counts in
// the header always agree.

import { discountPercent, verdictFor } from "./verdict.js";

export const CATEGORIES = ["Audio", "TV", "Laptops", "Storage", "E-readers", "Streaming", "Smart home", "Wearables", "Gaming", "Toys", "Home", "Kitchen"];
export const STORES = ["Amazon", "Walmart", "Best Buy"];

export function emptyFilters() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: "best" };
}

export function applyFilters(all, f) {
  const q = f.query.trim().toLowerCase();
  let out = all.filter((d) => {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountPercent(d) < f.minDiscount) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    best: (a, b) => verdictFor(a).rank - verdictFor(b).rank || discountPercent(b) - discountPercent(a),
    discount: (a, b) => discountPercent(b) - discountPercent(a),
    saving: (a, b) => (b.was - b.price) - (a.was - a.price),
    priceLow: (a, b) => a.price - b.price,
    priceHigh: (a, b) => b.price - a.price,
  };
  return out.sort(by[f.sort] ?? by.best);
}

export function counts(all) {
  const stores = new Set(all.map((d) => d.store)).size;
  const categories = new Set(all.map((d) => d.category)).size;
  const totalSaved = all.reduce((s, d) => s + (d.was - d.price), 0);
  const newLows = all.filter((d) => d.low).length;
  return { deals: all.length, stores, categories, totalSaved: Math.round(totalSaved), newLows };
}
