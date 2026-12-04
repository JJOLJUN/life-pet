# lifepet

Grow yourself. Grow your pet. A lightweight, responsive life-growth game that runs without a build step or account.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Korean and English interface, with pet selection and naming on first visit
- Daily quests that award EXP, coins, and category-specific stats
- Leveling and five visual evolution stages
- Local browser saves for progress, custom quests, inventory, and equipped items
- Coin shop, pet collection, activity timeline, and share action
- Responsive desktop and mobile layouts; no account or AI service required

Progress is stored in this browser using `localStorage`. Cloud sync and OS-level widgets are not implemented.
