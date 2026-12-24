// Paste your links here. Empty ones stay hidden on the page.
const LINKS = {
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
  resume: '',   // put resume.pdf next to index.html, then write 'resume.pdf'
};

const GH = 'https://github.com/TejaswiBhavani/';

// To add a project: save a screenshot in img/ and copy one of these blocks.
const PROJECTS = [
  { name: 'Sulabh', img: 'sulabh', live: 'https://sulabh-exp.vercel.app/', code: 'sulabh-exp',
    text: 'A place for citizens to file complaints and track what happens to them, in English and six Indian languages. The live version runs in demo mode.',
    tech: 'React, TypeScript, Spring Boot, PostgreSQL, JWT' },
  { name: 'LitasDark', img: 'litasdark', live: 'https://litasdark.vercel.app/',
    text: 'PDF tools that run in the browser: dark mode, merge, split, compress and metadata removal. Your files are never uploaded.',
    tech: 'JavaScript, in-browser PDF processing' },
  { name: 'Dots', team: true, img: 'dots', live: 'https://dotss-nine.vercel.app/', code: 'Dotss',
    text: 'A marketplace linking Indian artisans with buyers. Sellers get an AI helper that drafts listings and captions.',
    tech: 'Astro, React, Firebase, Gemini API' },
  { name: 'EVStockMaster', team: true, img: 'evstock', live: 'https://ev-stock-master.vercel.app', code: 'EVStockMaster',
    text: 'Inventory for electric vehicle makers, with a 3D car you can click to look up parts.',
    tech: 'React, Three.js, D3, Firebase' },
  { name: 'NexCos', img: 'nexcos', live: 'https://nexcos.vercel.app/', code: 'NEXCOS1',
    text: 'Neighbours lend tools, share alerts and organise help before an emergency.',
    tech: 'React, TypeScript, Supabase, Firebase' },
  { name: 'Solar System', img: 'solar', live: 'https://solar-rose-gamma.vercel.app', code: 'Solar',
    text: 'A 3D solar system to scroll through or fly around freely.',
    tech: 'React, TypeScript, Three.js' },
];

const MORE = [
  { name: 'Loan Default Prediction', code: 'loan-default-detection', text: 'Scores loan applications one at a time or from a CSV, with a dashboard for loan officers.', tech: 'Python, scikit-learn, Express, PostgreSQL, React' },
  { name: 'CloudNet Monitor', code: 'cloudnet-monitor', text: 'Polls network devices over SNMP and sends live metrics and alerts to a dashboard.', tech: 'Node.js, Express, WebSockets, React' },
  { name: 'Company Research Agent', code: 'company-Research-plan', text: 'Chat with an agent that researches a company and drafts an account plan you can edit.', tech: 'TypeScript, Express, React, Gemini API' },
];

const SKILLS = [
  ['Languages', 'Java, Python, TypeScript, JavaScript, SQL, C', 'Java in Sulabh, Python in Candidate Profile Transformer'],
  ['Backend', 'Spring Boot, Spring Security, FastAPI, Express, REST APIs', 'Sulabh, Candidate Profile Transformer, CloudNet Monitor'],
  ['Frontend', 'React, HTML, CSS, Tailwind, Three.js', 'NexCos, EVStockMaster, Solar System'],
  ['Data and AI', 'PostgreSQL, Firebase, Supabase, scikit-learn, pandas, Gemini API', 'Loan Default Prediction, Dots'],
  ['Testing', 'JUnit, Mockito, pytest', 'Java FSE exercises, Candidate Profile Transformer'],
  ['Tools', 'Git, Docker, Maven, Vite, Vercel, Render', 'Used across these projects'],
];

const $ = (id) => document.getElementById(id);

for (const a of document.querySelectorAll('[data-link]')) {
  const url = LINKS[a.dataset.link];
  if (url) { a.href = url; a.hidden = false; }
}

$('grid').innerHTML = PROJECTS.map((p) => `<article>
  <a class="shot" href="${p.live}"><img src="img/${p.img}.webp" width="1280" height="512" loading="lazy" alt="${p.name} home page"></a>
  <h3>${p.name}</h3><p>${p.text}</p><p class="tech">${p.team ? 'Team project. ' : ''}${p.tech}</p>
  <p class="links"><a href="${p.live}" aria-label="${p.name} live demo">Live demo</a>${p.code ? `<a href="${GH + p.code}" aria-label="${p.name} code">Code</a>` : ''}</p>
</article>`).join('');

$('list').innerHTML = MORE.map((p) => `<li><b>${p.name}</b><span>${p.text}<small>${p.tech}</small></span><a href="${GH + p.code}" aria-label="${p.name} code">Code</a></li>`).join('');

$('skillset').innerHTML = SKILLS.map(([k, v, used]) => `<div><dt>${k}</dt><dd>${v}<small>${used}</small></dd></div>`).join('');

// Hero demo: same rule as eightfold/merge.py and confidence.py in the project repo.
const SOURCES = [['Recruiter CSV', 0.65, 1], ['LinkedIn profile', 0.6, 1], ['Résumé PDF', 0.5, 2]];
const TITLES = ['', 'Backend Engineer', 'Data Analyst', 'Product Manager'];

const agree = (weights) => Math.min(0.98, Math.max(...weights) + 0.15 * (weights.length - 1));

function merge(picks) {
  const groups = {};
  picks.forEach((t, i) => { if (t) (groups[t] ||= []).push(SOURCES[i][1]); });
  const ranked = Object.entries(groups).sort((a, b) => b[1].length - a[1].length);
  if (!ranked.length) return { value: null, score: 0, why: 'No source has a title.' };
  const [value, weights] = ranked[0];
  if (ranked.length === 1) return { value, score: agree(weights), why: weights.length > 1 ? `${weights.length} sources agree.` : 'Only one source, so confidence is limited.' };
  if (weights.length > ranked[1][1].length) return { value, score: agree(weights) * 0.85, why: 'The majority wins, with a penalty for the disagreement.' };
  return { value: null, score: 0, why: 'A true tie. The field is left empty instead of guessing.' };
}

$('sources').innerHTML = SOURCES.map(([n, , d], i) => `<div class="src"><label for="s${i}">${n}</label><select id="s${i}">${TITLES.map((t, j) => `<option value="${t}"${j === d ? ' selected' : ''}>${t || 'Not mentioned'}</option>`).join('')}</select></div>`).join('');

function show() {
  const r = merge(SOURCES.map((_, i) => $('s' + i).value));
  const pct = Math.round(r.score * 100);
  $('result').innerHTML = `<strong>${r.value || 'Unknown'}</strong><div class="bar"><i style="width:${pct}%"></i></div>${pct}% confidence. ${r.why}`;
}
$('sources').addEventListener('change', show);
document.querySelector('.demo').addEventListener('submit', (e) => e.preventDefault());
show();
