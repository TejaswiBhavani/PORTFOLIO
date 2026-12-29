// Writes the HTML pages from data.mjs. No packages needed: node src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { SITE, ME, PROJECTS, SKILLS, JOURNEY, INTERESTS } from './data.mjs';

const root = new URL('../', import.meta.url);
const icon = (name) => {
  const path = readFileSync(new URL(`src/icons/${name}.svg`, root), 'utf8').match(/ d="([^"]+)"/)[1];
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
};
const MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v1.500l-10 6.300L2 6.500zM2 8.800l10 6.300 10-6.300V19H2z"/></svg>';
const ICONS = Object.fromEntries(Object.values(SKILLS).flat());
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const ext = 'target="_blank" rel="noopener"';

const NAV = [['Home', '/'], ['About', '/about/'], ['Projects', '/projects/'], ['Skills', '/skills/'], ['Education', '/education/'], ['Contact', '/contact/']];
const social = (cls) => `<p class="${cls}">
  <a href="${ME.linkedin}" ${ext}>${icon('linkedin')}LinkedIn</a>
  <a href="${ME.github}" ${ext}>${icon('github')}GitHub</a>
  <a href="mailto:${ME.email}">${MAIL}Email</a>
</p>`;
const resume = ME.resume ? `<a class="btn ghost" href="${ME.resume}">Résumé</a>` : '';
const portrait = `<div class="portrait" data-tilt="14"><div>${ME.photo ? `<img src="${ME.photo}" alt="${ME.name}">` : '<span aria-hidden="true">TB</span>'}</div></div>`;

const shell = ({ path, title, desc, body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#07060f">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Sora:wght@600;700&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script type="importmap">{"imports":{"three":"/assets/lib/three.module.min.js"}}</script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <a class="name" href="/">${ME.name}</a>
  <button class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${NAV.map(([n, h]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
</header>
<main id="main">
${body}
</main>
<footer>
  <p>${ME.name}, ${ME.city}</p>
  ${social('social small')}
</footer>
<script src="/assets/site.js" defer></script>
<script type="module" src="/assets/scene.js"></script>
</body>
</html>
`;

const banner = (kind, h1, text, extra = '') => `<section class="banner">
  <div><h1>${h1}</h1><p class="big">${text}</p>${extra}</div>
  <div class="stage solo" data-scene="${kind}"><canvas aria-hidden="true"></canvas></div>
</section>`;

const cover = (p) => p.img
  ? `<img src="/assets/img/${p.img}.webp" width="1280" height="512" loading="lazy" alt="${p.name} screenshot">`
  : `<div class="cover" aria-hidden="true">${p.tech.slice(0, 4).map((t) => icon(ICONS[t])).join('')}</div>`;

const card = (p) => `<article class="card glow" id="${slug(p.name)}" data-tilt="6" data-tags="${p.tags.join('|')}">
  ${cover(p)}
  <div>
    <h2>${p.name}</h2>
    <p class="meta">${p.year}${p.team ? ', team project' : ''}</p>
    <p>${p.text}</p>
    <ul class="chips">${p.tech.map((t) => `<li>${t}</li>`).join('')}</ul>
    <p class="links">${p.live ? `<a class="btn" href="${p.live}" ${ext} aria-label="${p.name} live demo">Live demo</a>` : ''}${p.code ? `<a class="btn ghost" href="${p.code}" ${ext} aria-label="${p.name} code on GitHub">Code</a>` : ''}</p>
  </div>
</article>`;

// Git is used everywhere, and Vercel is counted from the live demo addresses
const usedIn = (s) => PROJECTS.filter((p) => s === 'Git' || (s === 'Vercel' ? p.live?.includes('.vercel.app') : p.tech.includes(s))).map((p) => p.name);
const live = PROJECTS.filter((p) => p.live).length;
const tags = [...new Set(PROJECTS.flatMap((p) => p.tags))];
const count = (t) => PROJECTS.filter((p) => p.tags.includes(t)).length;

const PAGES = [
  { path: '/', title: `${ME.name} | Full-stack developer`, desc: `${ME.name}, B.Tech Information Technology student in Hyderabad. Full-stack projects in Java, Python and React.`,
    body: `<section class="hero">
  <div class="intro">
    ${portrait}
    <h1><small>Hi, I'm</small> ${ME.name}</h1>
    <p class="role">${ME.role}</p>
    <p class="big">I build full-stack apps in Java, Python and React, and I enjoy turning messy problems into simple tools.</p>
    ${social('social')}
  </div>
  <div class="stage" data-scene="desk">
    <canvas aria-hidden="true"></canvas>
    <a href="/projects/" data-obj="laptop">Projects</a>
    <a href="/skills/" data-obj="blocks">Skills</a>
    <a href="/education/" data-obj="books">Education</a>
    <a href="/contact/" data-obj="letter">Contact</a>
    <a href="/about/" data-obj="mug">About</a>
  </div>
</section>
<section class="glass about-short">
  <h2>About me</h2>
  <div><p>I study Information Technology in Hyderabad. I started with plain HTML pages in 2024, and now I build apps with their own APIs, databases and logins. I like solving problems with other people, and I'm looking for work where I can keep growing.</p>
  <p class="links"><a class="btn" href="/about/">More about me</a><a class="btn ghost" href="/projects/">See my projects</a>${resume}</p></div>
</section>` },

  { path: '/about/', title: `About | ${ME.name}`, desc: `Who ${ME.name} is, what they enjoy building and how they got here.`,
    body: `${banner('mug', 'About me', "I'm an Information Technology student who likes building things people can actually use, on the web and on mobile.", social('social'))}
<section class="split">
  ${portrait}
  <div class="big">
    <p>I work across the whole app: the screens in React, the APIs in Spring Boot, FastAPI or Express, and the database underneath.</p>
    <p>I solve problems early and I enjoy working in a team. Dots and EVStockMaster were both built with other people, and good communication mattered as much as good code.</p>
  </div>
</section>
<section>
  <h2>What I care about</h2>
  <div class="trio">${INTERESTS.map(([t, d, ps]) => `<article class="glass glow" data-tilt="8"><h3>${t}</h3><p>${d}</p><p class="see">${ps.map((p) => `<a href="/projects/#${slug(p)}">${p}</a>`).join('')}</p></article>`).join('')}</div>
</section>
<section>
  <h2>My journey so far</h2>
  <ol class="journey">${JOURNEY.map(([y, t, d]) => `<li><b>${y}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</section>` },

  { path: '/projects/', title: `Projects | ${ME.name}`, desc: `${PROJECTS.length} projects by ${ME.name}, with live demos and code.`,
    body: `${banner('laptop', 'Projects', `${PROJECTS.length} projects, ${live === PROJECTS.length ? 'all' : `${live} of them`} live to try right now.`)}
<section>
  <div class="filters" role="group" aria-label="Filter projects"><button aria-pressed="true" data-tag="">All ${PROJECTS.length}</button>${tags.map((t) => `<button aria-pressed="false" data-tag="${t}">${t} ${count(t)}</button>`).join('')}</div>
  <div class="cards" id="cards">${PROJECTS.map(card).join('\n')}</div>
  <p class="big">There is more on <a href="${ME.github}" ${ext}>my GitHub</a>.</p>
</section>` },

  { path: '/skills/', title: `Skills | ${ME.name}`, desc: `The languages, frameworks and tools ${ME.name} works with, and where each was used.`,
    body: `${banner('blocks', 'Skills', 'Pick any skill to see the projects I used it in. The bar shows how many of my projects use it.')}
<div class="board">
<aside class="glass" id="used" aria-live="polite"><h2>React</h2><div></div></aside>
<div>${Object.entries(SKILLS).map(([g, list]) => `<section><h2>${g}</h2><div class="keys">${list.map(([n, i]) => {
      const u = usedIn(n);
      return `<button class="key" aria-pressed="false" data-name="${n}" data-used="${u.map((p) => `${p}#${slug(p)}`).join('|')}">${icon(i)}<span>${n}</span><i><u style="width:${(u.length / PROJECTS.length) * 100}%"></u></i></button>`;
    }).join('')}</div></section>`).join('')}</div>
</div>` },

  { path: '/education/', title: `Education | ${ME.name}`, desc: `${ME.name} studies B.Tech Information Technology at the Institute of Aeronautical Engineering, Hyderabad.`,
    body: `${banner('books', 'Education', 'Learning in class, then building with it.')}
<section class="degree glass glow">
  <div><p class="now">2023 to present</p><h2>B.Tech in Information Technology</h2><p class="big">Institute of Aeronautical Engineering, Hyderabad, India</p></div>
  <ul><li><b>${PROJECTS.length}</b> projects on this site, built during the degree</li><li><b>${live}</b> of them live</li><li><b>${PROJECTS.filter((p) => p.team).length}</b> built in a team</li></ul>
</section>
<section>
  <h2>What I practised along the way</h2>
  <div class="trio">
    <article class="glass glow" data-tilt="8"><h3>Programming</h3><p>Java, Python, TypeScript and C, with tests in JUnit and pytest.</p></article>
    <article class="glass glow" data-tilt="8"><h3>Databases</h3><p>PostgreSQL behind Sulabh and LoanPredict, plus Firebase and Supabase.</p></article>
    <article class="glass glow" data-tilt="8"><h3>Machine learning</h3><p>LightGBM, scikit-learn and pandas, used to estimate the risk of real loans.</p></article>
  </div>
  <p class="links"><a class="btn" href="/skills/">See all skills</a></p>
</section>` },

  { path: '/contact/', title: `Contact | ${ME.name}`, desc: `Email, LinkedIn and GitHub for ${ME.name}.`,
    body: `${banner('letter', "Let's talk", 'Have a role, a project or a question? I would like to hear about it.')}
<section class="split contact">
  <div class="ways">
    <a class="glass glow" href="mailto:${ME.email}">${MAIL}<span><b>Email</b>${ME.email}</span></a>
    <a class="glass glow" href="${ME.linkedin}" ${ext}>${icon('linkedin')}<span><b>LinkedIn</b>tejaswibhavanih</span></a>
    <a class="glass glow" href="${ME.github}" ${ext}>${icon('github')}<span><b>GitHub</b>TejaswiBhavani</span></a>
  </div>
  <form class="glass" id="form" data-to="${ME.email}">
    <h2>Write a message</h2>
    <label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required>
    <label for="f-subject">Subject</label><input id="f-subject" name="subject" required>
    <label for="f-message">Message</label><textarea id="f-message" name="message" rows="6" required></textarea>
    <button class="btn">Open in my email app</button>
    <p class="meta" id="sent" role="status">Your message opens in your own email app, ready to send.</p>
  </form>
</section>` },
];

for (const p of PAGES) {
  mkdirSync(new URL(`.${p.path}`, root), { recursive: true });
  writeFileSync(new URL(`.${p.path}index.html`, root), shell(p));
}
writeFileSync(new URL('404.html', root), shell({ path: '/404', title: `Page not found | ${ME.name}`, desc: 'This page does not exist.', body: banner('blocks', 'Page not found', 'That link does not lead anywhere.', '<p class="links"><a class="btn" href="/">Go to the home page</a></p>') }));
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGES.map((p) => `<url><loc>${SITE}${p.path}</loc></url>`).join('')}</urlset>\n`);
writeFileSync(new URL('robots.txt', root), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${PAGES.length} pages`);
