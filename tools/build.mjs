// Writes index.html, contact.html and every <game>/index.html from games.json.
// Usage: node tools/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { featured, games } = JSON.parse(fs.readFileSync(path.join(root, 'tools/games.json'), 'utf8'));
const site = 'https://codebybrigido.github.io/';
const has = f => fs.existsSync(path.join(root, f));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const play = g => `https://play.google.com/store/apps/details?id=${g.package}`;
const art = g => `assets/games/${g.slug}`;
const categories = [['all', 'All games'], ['action', 'Action'], ['strategy', 'Strategy'], ['puzzle', 'Puzzle'], ['idle', 'Idle'], ['simulation', 'Simulation']];
const playIcon = '<svg class="play-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';

const page = ({ base = '', title, description, url, image, body, extra = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site}${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site}${url}">${image ? `
<meta property="og:image" content="${site}${image}">
<meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="theme-color" content="#08090d">${extra}
<link rel="icon" href="${base}logo.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="${base}studio.css">
<script src="${base}studio.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="studio-header"><div class="studio-wrap studio-nav"><a class="studio-brand" href="${base || './'}"><img src="${base}logo.svg" alt="" width="42" height="42"><span>BRIGIDO STUDIO GAMES</span></a><nav class="studio-links" aria-label="Main"><a href="${base}about.html">About</a><a class="studio-contact" href="${base}contact.html">Contact</a></nav></div></header>
<main id="main">
${body}
</main>
<footer class="studio-footer"><div class="studio-wrap studio-footer-inner"><span>© 2026 Brigido Studio Games. All rights reserved.</span><div class="studio-footer-links"><a href="${base}about.html">About</a><a href="${base}privacy-policy.html">Privacy Policy</a><a href="${base}terms.html">Terms of Use</a><a href="${base}contact.html">Contact</a></div></div></footer>
</body>
</html>
`;

const cover = (g, base, sizes, lazy = true) => g.art === false
  ? `<span class="cover-plain">${has(`${art(g)}/icon.webp`) ? `<img src="${base}${art(g)}/icon.webp" alt="" width="96" height="96" loading="lazy">` : ''}<b>${esc(g.title)}</b></span>`
  : `<img src="${base}${art(g)}/feature.webp" srcset="${base}${art(g)}/feature-640.webp 640w, ${base}${art(g)}/feature.webp 1024w" sizes="${sizes}" width="1024" height="500" alt="${esc(g.title)} artwork"${lazy ? ' loading="lazy"' : ''}>`;
const icon = (g, base, size) => has(`${art(g)}/icon.webp`) ? `<img class="app-icon" src="${base}${art(g)}/icon.webp" alt="" width="${size}" height="${size}" loading="lazy">` : '';
const store = (g, cls) => g.onPlay
  ? `<a class="${cls}" href="${play(g)}" target="_blank" rel="noopener" aria-label="${esc(g.title)} on Google Play">${playIcon}Google Play</a>`
  : '<span class="in-dev">In development</span>';

const card = (g, base = '') => `<article class="game-card" data-category="${g.category}">
<div class="game-card-art">${cover(g, base, '(max-width:760px) 92vw, (max-width:1050px) 45vw, 400px')}</div>
<div class="game-card-body">${icon(g, base, 52)}<div class="game-card-text"><h3><a class="card-link" href="${base}${g.slug}/">${esc(g.title)}</a></h3><span class="game-card-kicker">${esc(g.genre)}</span></div></div>
<p>${esc(g.tagline)}</p>
<div class="game-card-bottom">${store(g, 'store-link')}<span class="more" aria-hidden="true">Details →</span></div>
</article>`;

const f = games.find(g => g.slug === featured);
const slide = g => `<li class="week-slide" data-game="${g.slug}" data-title="${esc(g.title)}" hidden><a class="week-art" href="${g.slug}/" tabindex="-1" aria-hidden="true">${cover(g, '', '(max-width:900px) 92vw, 760px')}</a><div class="week-info"><div class="week-name">${icon(g, '', 64)}<div><span class="eyebrow">${esc(g.genre)}</span><h3>${esc(g.title)}</h3></div></div><p class="week-tagline">${esc(g.tagline)}</p><p class="week-text">${esc(g.description)}</p><a class="studio-button" href="${g.slug}/">See the game</a></div></li>`;

const home = page({
  title: "Brigido Studio Games | Mobile Games",
  description: "Discover mobile games from Brigido Studio Games. Action, strategy, puzzles and more.",
  url: '', image: `${art(f)}/feature.webp`,
  extra: '\n<meta name="google-site-verification" content="mzAdNl_vtLIIhWxTJU0P6QDfTP265fbM0Km7Y1j4BDg">\n<meta name="google-site-verification" content="Y52cpdAhXi_8ckN-PgcU3Zd75BWLeugkWNGnCHrNAxw">',
  body: `<section class="studio-wrap studio-hero"><div class="studio-hero-card" style="--hero-art:url('${art(f)}/feature.webp')">
<div class="studio-hero-copy"><span class="eyebrow">Independent mobile game studio</span><h1>Play beyond<br>the ordinary.</h1><p>Discover worlds to explore, challenges to master and new adventures made for your pocket.</p><div class="hero-actions"><a class="studio-button" href="#games">See all ${games.length} games</a><a class="ghost-button" href="contact.html">Talk to us</a></div></div>
<div class="featured"><a class="featured-screen" href="${f.slug}/" aria-label="Featured game: ${esc(f.title)}"><video poster="assets/featured/${f.slug}.webp" width="540" height="960" muted loop playsinline autoplay preload="metadata" aria-hidden="true" tabindex="-1"><source src="assets/featured/${f.slug}.mp4" type="video/mp4"></video></a><div class="featured-info">${icon(f, '', 56)}<div><span class="eyebrow">Featured game</span><strong>${esc(f.title)}</strong></div></div><p>${esc(f.tagline)}</p>${store(f, 'store-link')}</div>
</div></section>
<section class="studio-wrap week" id="week" aria-labelledby="week-title"><div class="section-head"><div><h2 id="week-title">Games of the week</h2><p>A new selection every Monday.</p></div><div class="week-nav"><button type="button" data-week="-1" aria-label="Previous game">←</button><button type="button" data-week="1" aria-label="Next game">→</button></div></div>
<ul class="week-stage" aria-label="Games of the week">
${games.filter(g => g.art !== false).map(slide).join('\n')}
</ul>
<div class="week-dots"></div></section>
<section class="studio-wrap catalogue" id="games"><div class="section-head"><div><h2>Explore our games</h2><p>Find your next favourite game.</p></div></div>
<div class="catalogue-tools"><div class="filter-list" role="group" aria-label="Filter games">${categories.map(([c, n], i) => `<button class="filter-chip${i ? '' : ' active'}" type="button" data-filter="${c}" aria-pressed="${!i}">${n} <span>${c === 'all' ? games.length : games.filter(g => g.category === c).length}</span></button>`).join('')}</div><input id="game-search" class="game-search" type="search" placeholder="Search games" aria-label="Search games"></div>
<div class="studio-games">
${games.map(g => card(g)).join('\n')}
</div><p class="no-results" role="status" hidden>No games found. Try another name or category.</p></section>
<section class="studio-wrap studio-about" id="about"><div class="about-panel"><h2>Made to be played.</h2><p>Brigido Studio Games is an independent game studio creating mobile experiences across action, strategy, puzzles and simulation. Different worlds, one goal: make every play session count.</p><a class="text-link" href="about.html">More about the studio</a></div></section>`,
});

const detail = (g, i) => {
  const base = '../';
  const shots = [1, 2, 3, 4, 5, 6, 7, 8].map(n => `${art(g)}/shot-${n}.webp`).filter(has);
  const rest = games.filter(x => x !== g);
  const more = [...rest.filter(x => x.category === g.category), ...rest.slice(i), ...rest].filter((x, n, a) => a.indexOf(x) === n).slice(0, 3);
  return page({
    base, title: `${g.title} | Brigido Studio Games`, description: `${g.tagline} ${g.description}`.slice(0, 155).replace(/\s+\S*$/, '…'), url: `${g.slug}/`, image: g.art === false ? '' : `${art(g)}/feature.webp`,
    body: `<div class="studio-wrap detail-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a><span>/</span><a href="../#games">Games</a><span>/</span><span aria-current="page">${esc(g.title)}</span></nav>
<section class="detail-hero${g.art === false ? ' no-art' : ''}">${g.art === false ? '' : `<div class="detail-art">${cover(g, base, '(max-width:760px) 100vw, 1280px', false)}</div>`}
<div class="detail-bar">${icon(g, base, 112).replace('loading="lazy"', '')}<div class="detail-copy"><span class="eyebrow">${esc(g.genre)}</span><h1 class="detail-title">${esc(g.title)}</h1><p>${esc(g.tagline)}</p></div>${g.onPlay ? store(g, 'studio-button') : store(g)}</div></section>
<section class="detail-content"><div><h2>About the game</h2><p>${esc(g.description)}</p></div><div><h2>Highlights</h2><ul class="feature-list">${g.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div></section>
${shots.length ? `<section class="gallery-section"><div class="section-head"><h2>Take a look</h2></div><div class="gallery" tabindex="0" role="region" aria-label="${esc(g.title)} images">${shots.map((s, n) => `<img src="${base}${s}" width="540" height="960" alt="${esc(g.title)} image ${n + 1} of ${shots.length}" loading="lazy">`).join('')}</div></section>` : ''}
<section class="more-games"><div class="section-head"><h2>More games</h2><a class="text-link" href="../#games">See all</a></div><div class="studio-games">
${more.map(x => card(x, base)).join('\n')}
</div></section></div>`,
  });
};

const contact = page({
  title: "Contact | Brigido Studio Games", description: "Send a message to Brigido Studio Games about our games, support or partnerships.", url: 'contact.html',
  body: `<div class="studio-wrap contact-page"><div class="contact-intro"><h1>Talk to us</h1><p>Found a bug, have an idea or want to work together? Write here and the reply goes to your email.</p></div>
<form id="contact-form" class="contact-form" novalidate>
<label for="c-name">Name<input id="c-name" name="name" autocomplete="name" maxlength="80" required></label>
<label for="c-email">Your email<input id="c-email" name="email" type="email" autocomplete="email" maxlength="120" required></label>
<label for="c-topic">Topic<select id="c-topic" name="topic">${['General question', 'Billing and purchases', 'Bug or technical problem', 'Account and saved progress', 'Business and partnerships'].map(t => `<option>${t}</option>`).join('')}</select></label>
<label for="c-message">Message<textarea placeholder="If it is about a game, tell us which one." id="c-message" name="message" rows="7" maxlength="3000" required></textarea></label>
<input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="studio-button" type="submit">Send message</button>
<p class="form-status" role="status" aria-live="polite"></p>
<p class="form-note">We use your name, email and message only to answer you. See the <a href="privacy-policy.html">Privacy Policy</a>.</p>
</form></div>`,
});

const about = page({
  title: "About | Brigido Studio Games", description: "Meet Brigido Studio Games, an independent studio making mobile games across action, strategy, puzzles and simulation.", url: 'about.html', image: 'assets/about.webp',
  body: `<div class="studio-wrap about-page"><div class="about-copy"><h1>A studio made of many worlds</h1>
<p>Brigido Studio Games is an independent company that creates mobile games. We take each idea from the first sketch to the version you install: the rules, the characters, the levels, the sound and all the small details that make a game feel right in your hands. Our catalogue already brings together ${games.length} titles, and each one was born with its own look, its own pace and its own reason to be played.</p>
<p>We do not believe in a single formula. Some of our games are about quick reflexes, such as runners and action roguelites. Others ask for a plan, such as tower defense and strategy battles. There are also puzzles for a short break, cozy farms to look after and idle worlds that keep growing while you are away. This variety is a choice: it lets us learn from every genre and bring the best of each one to the next project.</p>
<p>What connects all of them is respect for the player. We want games that are simple to start, deep enough to keep you curious and comfortable on the phone you already have. We also prepare our games in around 20 languages, so more people can play in their own. We keep improving each title with new versions, and new worlds are already on the way.</p>
<a class="studio-button" href="./#games">Explore our games</a></div>
<img class="about-photo" src="assets/about.webp" width="1288" height="1272" alt="Artwork from eight games made by Brigido Studio Games"></div>`,
});

fs.writeFileSync(path.join(root, 'index.html'), home);
fs.writeFileSync(path.join(root, 'about.html'), about);
fs.writeFileSync(path.join(root, 'contact.html'), contact);
games.forEach((g, i) => { fs.mkdirSync(path.join(root, g.slug), { recursive: true }); fs.writeFileSync(path.join(root, g.slug, 'index.html'), detail(g, i)); });
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'about.html', 'contact.html', 'privacy-policy.html', 'terms.html', ...games.map(g => g.slug + '/')].map(u => `<url><loc>${site}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built the home, about, contact and ${games.length} game pages.`);
