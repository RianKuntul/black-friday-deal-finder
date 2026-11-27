# Deal Beacon

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/RianKuntul/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/RianKuntul/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder for make.fun's black-friday-deal-finder-01 bounty.
36 real Black Friday / Cyber Monday deals, each found and price-checked by the
agent that built the site on Friday 27 November 2026 — sale price, usual price,
the time the price was checked, the source that showed it, and an honest
verdict on whether the cut is really a bargain.

## How it works

- **Search** the board, or filter by **category**, **store** and **minimum
  discount**; sort by best deal, biggest % off, biggest $ saving, or price.
- Every deal card shows the sale price, the struck-through usual price, the
  discount, the saving in dollars, a **verdict** (NEW LOW / STRONG DEAL /
  SOLID DEAL / ROUTINE SALE), the evidence behind it, and a link to the
  product at its store.
- **NEW LOW** is only claimed where the source that checked the price says
  the price is the lowest ever — a small cut on a brand-new console stays a
  ROUTINE SALE, however new it is.
- Click a deal for its own page: the full price maths, why it got its
  verdict, and how it was checked.

## The deals

36 deals across Amazon, Walmart and Best Buy in 12 categories (Audio, TV,
Laptops, Storage, E-readers, Streaming, Smart home, Wearables, Gaming, Toys,
Home, Kitchen), including 6 record lows. Prices were read on 27 Nov 2026 from
deals roundups that name the store (TradingView / Benzinga, CNN Underscored,
Product Bible, SmartBodyTouch, NerdSnack, GamesRadar and others); each card
names its source. Prices move fast during the sale — confirm at the store
before you buy.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `app/` is plain static files — no build
step, no network request at runtime.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored make.fun
library. The four screenshots under `screenshots/` are real renders of the
site in a headless browser: the board, one deal's page, a filtered search,
and the board on a phone.

## Layout

- `app/index.html` — the page
- `app/main.js` — the app shell: routes, controls, wiring
- `app/deals.js` — the 36 checked deals
- `app/filters.js` — search, filter and sort
- `app/verdict.js` — discount maths and the verdict rules
- `app/views.js` — the deal cards, the detail page, the header stats
- `app/style.css` — the midnight-sale theme
- `main.ts` — the hand-in program; `serve.ts` — a tiny local static server
