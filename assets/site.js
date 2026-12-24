const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

// Phone menu
$('#menu').onclick = () => {
  const open = $('#nav').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', open);
};

// Cards lean towards the mouse and carry a soft light with them
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  for (const el of $$('[data-tilt], .glow')) {
    const max = +el.dataset.tilt || 0;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--x', x * 100 + '%');
      el.style.setProperty('--y', y * 100 + '%');
      if (max) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }
}

// Projects: filter
for (const b of $$('.filters button')) b.onclick = () => {
  const run = () => {
    for (const x of $$('.filters button')) x.setAttribute('aria-pressed', x === b);
    for (const c of $$('.card')) c.hidden = Boolean(b.dataset.tag) && !c.dataset.tags.split('|').includes(b.dataset.tag);
  };
  document.startViewTransition ? document.startViewTransition(run) : run();
};

// Skills: show where each one was used
const pick = (key) => {
  for (const k of $$('.key')) k.setAttribute('aria-pressed', k === key);
  const used = key.dataset.used ? key.dataset.used.split('|').map((u) => u.split('#')) : [];
  $('#used h2').textContent = key.dataset.name;
  const box = $('#used div'), p = document.createElement('p');
  p.textContent = used.length ? `Used in ${used.length} project${used.length > 1 ? 's' : ''}:` : 'Not used in the projects shown here yet.';
  box.replaceChildren(p, ...used.map(([name, id]) => Object.assign(document.createElement('a'), { textContent: name, href: `/projects/#${id}` })));
};
for (const k of $$('.key')) k.onclick = () => pick(k);
if ($('#used')) pick($('[data-name="React"]'));

// Contact: hand the message to the visitor's own email app
$('#form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n${f.get('name')}`;
  location.href = `mailto:${e.target.dataset.to}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`;
  $('#sent').textContent = `Nothing opened? Write to ${e.target.dataset.to} instead.`;
});
