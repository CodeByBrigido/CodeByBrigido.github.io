# Brigido's Studio: public site

Public website of Brigido's Studio, served with GitHub Pages at https://codebybrigido.github.io/.

- `index.html`: the studio home page, with a card for each game.
- `<game>/`: one folder per game, with its `index.html` (a Google Play button, then the
  links to the policies), `privacy-policy.html` and `terms.html` (linked from that game's
  Google Play listing). For a new game, copy `eternal-assault/`, set its package in the
  Google Play button and add a card on the home page.
  - `eternal-assault/`: **Eternal Assault: Tower Defense**
    (https://codebybrigido.github.io/eternal-assault/privacy-policy.html).
  - `battle-beyond-dawn/`: **Battle Beyond Dawn**
    (https://codebybrigido.github.io/battle-beyond-dawn/privacy-policy.html).
  - `gunmunch/`: **Gunmunch**
    (https://codebybrigido.github.io/gunmunch/privacy-policy.html).
  - `downtown-runner/`: **Downtown Runner**
    (https://codebybrigido.github.io/downtown-runner/privacy-policy.html).
  - `hero-rampage/`: **Hero Rampage**
    (https://codebybrigido.github.io/hero-rampage/privacy-policy.html).
  - `cubelings/`: **Cubelings**
    (https://codebybrigido.github.io/cubelings/privacy-policy.html).
  - `farmbrook/`: **Farm Brook**
    (https://codebybrigido.github.io/farmbrook/privacy-policy.html).
  - `deep-gold/`: **Idle Miner: Deep Gold**
    (https://codebybrigido.github.io/deep-gold/privacy-policy.html).
  - `sudoku-nova/`: **Sudoku Nova**
    (https://codebybrigido.github.io/sudoku-nova/privacy-policy.html).
  - `gear-rampage/`: **Gear Rampage**
    (https://codebybrigido.github.io/gear-rampage/privacy-policy.html).
- `app-ads.txt`: AdMob authorised ad sellers for every game of the studio. It
  must stay at the site root, which is the developer website in Play Console.
- `style.css` and `logo.svg`: shared by every page.

Plain static HTML; no build step. Update a page's "Last updated" date when it changes. A game's
privacy policy must be updated before that game ships anything that collects data (ads,
purchases, analytics).
