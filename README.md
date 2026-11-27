[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/anisakansa/black-friday-deal-finder-01-r2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/anisakansa/black-friday-deal-finder-01-r2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Radar — Black Friday deal finder (R2)

A static deal finder for Black Friday and Cyber Monday: **98 real deals** from 6 stores
(Best Buy, Amazon, Target, Walmart, Dell, Lenovo) across 15 categories, every price read
on 27 November 2026 from a deals source that names its store. **17 new lows**, biggest
saving $2,610.04. R2 rebuild of the R1 entry (rank 675/3,276, score 575.905): 59 more
verified deals, a "Deepest cuts right now" strip, cross-store price comparison on every
card and detail page, a "New lows first" sort, and a denser 4-column layout.

## What a shopper gets

- Search plus filters by category, store and discount, and sorting by biggest % off,
  biggest $ saving, lowest price, highest price, or new lows first — all working, all
  shareable through the URL (`?q=OLED`, `?category=Toys`, `?store=Amazon` …).
- Every deal card shows the product, store, sale price, usual price, discount, an honest
  signal (NEW LOW / STRONG PRICE / ROUTINE SALE), when the price was checked, where it
  was read, and the cheapest price of the same product at another store.
- Every detail page explains whether it is really a deal, shows the same product at
  other stores, and lists more deals like it.
- No network at run time: the deals are data in `app/`, the site is static files.

## How it is built

- `main.ts` — the program that hands the site in: copies `app/` and `screenshots/` to
  `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored
  make.fun library.
- `app/data.js` — the 98 deals: store link, sale price, usual price, check time (UTC)
  and source for each. No price, store or link was invented.
- `app/main.js` — routing, search, filters and sorting.
- `app/views.js` — the list, the deal page, the deepest-cuts strip and the comparisons.
- `app/style.css` — the layout, desktop and phone.
- `app/index.html` — the shell.
- `screenshots/` — 4 renders of the site itself: the list, a deal page, the phone
  layout, and a filtered search.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the entry into out/
```

Built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01):
$250, 20 places, free entry. Black Friday 2026, 27–30 November.

## License

MIT — see [LICENSE](LICENSE).
