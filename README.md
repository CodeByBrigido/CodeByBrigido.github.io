# Brigido Studio Games: public website

Official website for Brigido Studio Games, published with GitHub Pages at https://codebybrigido.github.io/.

## Structure
- `tools/games.json`: every game (title, texts, category, Android package) and which one is featured. **Edit this, not the pages.**
- `tools/build.mjs`: writes `index.html`, `about.html`, `contact.html`, `sitemap.xml` and every `<game>/index.html`. Run `node tools/build.mjs` after any change.
- `studio.css` and `studio.js`: styles, catalogue filters, games of the week and contact form.
- `assets/games/<slug>/`: `feature.webp` (1024x500), `feature-640.webp`, `icon.webp` (192x192) and `shot-1.webp` to `shot-8.webp` (540x960), taken from the store art of each game.
- `assets/featured/<slug>.mp4` and `.webp`: silent gameplay loop (540x960) and its poster for the featured game.
- `privacy-policy.html` and `terms.html`: studio-wide legal documents for all games, edited by hand.
- Legacy `<game>/privacy-policy.html` and `<game>/terms.html` URLs redirect to the central documents. Keep them: Google Play listings may still point there.
- `app-ads.txt`: AdMob authorised sellers file. Keep it at the site root.

## Games of the week
`studio.js` picks six games at random from the week number, so everyone sees the same ones and they change by themselves every Monday. No job to run. The carousel shows one game at a time for 3 seconds, or 5 seconds after the visitor last touched it.

## Contact form
Put the Web3Forms access key in `FORM_KEY` (top of `studio.js`). While it is empty, the form opens the visitor's email app instead.

## Adding a game
1. Add its entry to `tools/games.json`. `onPlay: false` shows "In development" instead of the Google Play link; `art: false` means there is no store art yet.
2. Add its images under `assets/games/<slug>/` and `<slug>/icon.png`.
3. Run `node tools/build.mjs`.
4. Update the studio-wide Privacy Policy or Terms if the game introduces different data practices or purchase features.

Keep the legal documents accurate for the actual features shipped in each game. Update their "Last updated" date whenever they change.
