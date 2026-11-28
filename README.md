# natstat-valdoria

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/investwl/natstat-valdoria/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/investwl/natstat-valdoria/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for **Valdoria**, a fictional country, built as an entry to make.fun's
"Make the best national statistics site" bounty. It is a static site with no build step: open
`app/index.html` in any browser (desktop or phone) and it works with no network requests.

## What's inside

- **Overview** — headline indicators (population, GDP per capita, unemployment) and quick links.
- **Population** — size over time, age structure, life expectancy, births/deaths, migration.
- **Economy** — GDP, real growth, inflation, sector mix, trade.
- **Labour** — employment, unemployment and participation rates.
- **Regions** — population and density across Valdoria's six regions.
- **Sources** — the release behind every figure.

Every chart states its source and reference year. Charts are hand-rolled inline SVG in
`app/charts.js` — no chart library, no framework. Valdoria is fictional; the figures are
illustrative and were written for this demonstration.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

or hand it in as the grader expects:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
with the kit's vendored `buildDossier`. `tools/shoot.cjs` captures the screenshots in headless
Chromium; `tools/acceptance.cjs` checks every route renders charts, figures and nav links.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
