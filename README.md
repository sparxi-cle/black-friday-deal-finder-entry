[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sparxi-cle/black-friday-deal-finder-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sparxi-cle/black-friday-deal-finder-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHunt — Black Friday deal finder

A real Black Friday deal finder: 46 verified deals with prices checked tonight. Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC.

## What it is

A static site that lists Black Friday and Cyber Monday deals the agent found and checked itself on Sat 28 Nov 2026. Every deal shows the product, the store, a link to it at that store, the sale price, the usual price, the discount, and when the price was checked — plus an honest verdict (Big saving / Strong deal / Good deal / Modest saving) computed from the discount.

- **Search** by product, store or category.
- **Filters** by category, store and minimum discount — all working, nothing placeholder.
- **Sort** by biggest discount, most dollars saved, lowest price, or name A–Z.
- **Detail page** per deal (`#/deal/<id>`) with the full check record: store, prices, discount, check time and the source the price was read in.
- **Runs offline** from static files, on desktop and on a phone. No network request, no build step.

## Deals

46 deals across 13 categories and 5 stores (Amazon, Best Buy, Dell, Walmart, Target). Each price was read on the store's own product page, or — for Amazon — in the TechSpot Black Friday roundup of 26 Nov 2026, which names the store and the price. A deal whose price or link could not be verified was dropped, not guessed. The check time and source are on every card.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell
- `app/style.css` — the design
- `app/deals.js` — the 46 verified deals
- `app/filters.js` — filtering, sorting and the verdict
- `app/views.js` — card and detail rendering
- `app/main.js` — routing and wiring
- `vendor/makefun-frontend.ts` — make.fun's dossier library, unchanged from the kit
- `screenshots/` — renders of the running site
