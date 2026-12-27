# CB Colmenar Viejo — Basketball Club Portal

Official website for **CB Colmenar Viejo**, featuring team rosters, game schedules and results, federated league standings, and venue maps synchronized with the **Federación de Baloncesto de Madrid (FBM)**.

Live site: [https://jbelborja.github.io/basketball/](https://jbelborja.github.io/basketball/)

---

## Tech Stack

- **Static Site Generator:** [Hugo](https://gohugo.io/) (`config.yaml`, `layouts/`, `themes/my-basketball-theme/`)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS
- **Data Sync:** Python 3 (`scripts/scrape_fbm.py`) scraping FBM competitions into `data/` and `content/`
- **CI/CD:** GitHub Actions deploying to GitHub Pages
- **Mobile / Expo App (experimental):** React Native + Expo + NativeWind sources in `src/`

---

## Local Development (Hugo)

### Prerequisites

- **Node.js** 20+ and `npm`
- **Hugo Extended** (CI uses `0.171.0`; tested locally with `0.123.7+extended`)
- **Python 3.12+** (only needed to run the FBM data scraper)

### Setup & Commands

```bash
# Install Node dependencies
npm install

# Build Tailwind CSS for Hugo
npm run build:css

# Watch Tailwind CSS changes during development
npm run watch:css

# Start Hugo local dev server
hugo server -D

# Build production static site into ./public
npm run build:css && hugo --minify
```

---

## Updating FBM Data

The scraper fetches teams, standings, schedules, and match results from the FBM website:

```bash
# Default club (CB Colmenar Viejo)
python3 scripts/scrape_fbm.py
```

It updates:
- `data/` — `teams.json`, `classification.json`, `games.json`, `players.json`
- `content/` — generated Markdown pages under `content/teams/`, `content/games/`, `content/venues/`, and `content/players/`

---

## CI/CD & Deployment

- **Push to `main` (`.github/workflows/deploy.yml`):** Builds CSS with `npm run build:css`, compiles the site with `hugo --minify`, and deploys `./public` to GitHub Pages.
- **Scheduled / Manual Sync (`.github/workflows/scrape-and-deploy.yml`):** Runs daily at `19:00 UTC` (or on `workflow_dispatch`), executes `python scripts/scrape_fbm.py`, commits any changes in `data/` and `content/` with `[skip ci]`, and rebuilds/deploys the Hugo site.

---

## Project Structure

```text
.
├── .github/workflows/       # GitHub Pages deploy & FBM scrape workflows
├── config.yaml              # Hugo site configuration
├── content/                 # Generated Markdown content (teams, games, venues, players)
├── data/                    # Scraped JSON data (club, teams, games, classification, players)
├── layouts/                 # Custom Hugo templates
├── themes/my-basketball-theme/ # Base Hugo theme & Tailwind entry CSS
├── static/                  # Static assets and compiled main.css
├── scripts/scrape_fbm.py    # FBM data extraction script
├── src/                     # Expo / React Native app sources
├── package.json             # npm scripts (build:css, watch:css, Expo scripts)
├── postcss.config.js        # PostCSS configuration
└── tailwind.config.js       # Tailwind CSS configuration
```
