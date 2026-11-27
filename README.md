# Bargain Radar — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/anisakansa/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/anisakansa/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder with **39 real deals**, each price read on
27 November 2026 from a deals source that names its store. Every deal shows its
product, store, sale price, usual price, discount, a store link, when its price was
checked, and an honest signal — **NEW LOW**, **STRONG PRICE** or **ROUTINE SALE** —
with the evidence in one line.

- Search, filter by category / store / discount, and sort by biggest % off, biggest
  $ saving, lowest or highest price — all working, no placeholders.
- The same product compared across stores where two stores list it (AirPods Pro 3,
  Dyson V9, MacBook Air 13).
- Static files under `app/` — no build step, no network at run time. Serve with
  `node serve.ts` and open http://localhost:8080.
- `main.ts` hands the site in: it copies `app/` and `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` and writes `dossier.json` with the vendored make.fun library.

Built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01):
$250, 20 places, free entry. Black Friday 2026, 27–30 November.
