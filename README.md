# Brigido's Studio — public website

Official website for Brigido's Studio, published with GitHub Pages at https://codebybrigido.github.io/.

## Structure
- `index.html`: dark studio homepage and game catalogue.
- `studio.css`: shared dark theme and responsive layout.
- `studio.js`: game detail renderer and catalogue filters.
- `<game>/index.html`: individual game pages using the shared renderer and game data in `studio.js`.
- `privacy-policy.html` and `terms.html`: studio-wide legal documents for all games.
- Legacy `<game>/privacy-policy.html` and `<game>/terms.html` URLs redirect to the central documents. Keep these redirects because existing Google Play listings may still reference them.
- `assets/games/`: store feature graphics and screenshots copied from the individual game repositories.
- `app-ads.txt`: AdMob authorised sellers file. Keep it at the site root.
- `logo.svg`: studio logo.

## Adding a game
1. Add the game's icon and detail page folder.
2. Add its entry to `gameData` in `studio.js`.
3. Add a card to the catalogue in `index.html`.
4. Add store artwork under `assets/games/<slug>/` when available.
5. Update the studio-wide Privacy Policy or Terms if the new game introduces different data practices or purchase features.

Keep the legal documents accurate for the actual features shipped in each game. Update their "Last updated" date whenever they change.
