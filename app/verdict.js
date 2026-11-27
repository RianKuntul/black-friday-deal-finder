// Verdicts: the "is this really a deal?" signal. Every verdict is computed
// from the deal's own two prices plus the evidence note its source gave.
// A NEW LOW needs a source that actually says lowest ever / all-time low;
// anything else is ranked by the size of the cut alone, so a small cut on a
// new console can never dress up as a bargain.

export function discountPercent(deal) {
  return Math.round((100 * (deal.was - deal.price)) / deal.was);
}

export function savedAmount(deal) {
  // Whole dollars on the card: "$330" reads better than "$330.04", and the
  // exact prices beside it already carry the cents.
  return Math.round(deal.was - deal.price);
}

// Verdict levels, best first. `rank` drives the default sort.
export function verdictFor(deal) {
  const pct = discountPercent(deal);
  if (deal.low) return { label: "NEW LOW", rank: 0, blurb: "Lowest price ever seen — confirmed by the source that checked it." };
  if (pct >= 45) return { label: "STRONG DEAL", rank: 1, blurb: "A deep cut — nearly half price or better." };
  if (pct >= 25) return { label: "SOLID DEAL", rank: 2, blurb: "A real saving on a current product." };
  return { label: "ROUTINE SALE", rank: 3, blurb: "A modest cut — worth it only if you were buying it anyway." };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC",
  }) + " UTC";
}
