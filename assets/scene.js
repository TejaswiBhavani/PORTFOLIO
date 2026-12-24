// One 3D module for the whole site. The home page shows the full desk; other pages show one object from it.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

export async function stage(wrap) {
  const T = await import('three');
  const { RoundedBoxGeometry } = await import('./lib/RoundedBoxGeometry.js');
  const kind = wrap.dataset.scene, desk = kind === 'desk';
  const canvas = wrap.querySelector('canvas');
  const labels = [...wrap.querySelectorAll('a')];

  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // redrawn only when an object lifts
  const scene = new T.Scene(), world = new T.Group();
  scene.add(world);
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 60);

  // Light: white key from the left, pink and cyan rims
  world.add(new T.HemisphereLight(0xcfc4ff, 0x2a1a50, 1.7));
  const sun = new T.DirectionalLight(0xffffff, 2.3);
  sun.position.set(-4, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  sun.shadow.bias = -0.0008;
  world.add(sun, sun.target);
  for (const [colour, x] of [[0xff4f9f, -6], [0x2fd3ff, 6]]) {
    const rim = new T.DirectionalLight(colour, 1.6);
    rim.position.set(x, 2.5, -3);
    scene.add(rim);
  }

  const cache = {};
  const mat = (c) => (cache[c] ||= new T.MeshPhongMaterial({ color: c, shininess: 70, specular: 0x4a4466 }));
  const neon = (c) => (cache['n' + c] ||= new T.MeshBasicMaterial({ color: c }));
  const VIOLET = 0x8a63ff, BLUE = 0x4f8bff, CYAN = 0x2fd3e6, PINK = 0xff5fa8, WHITE = 0xf4f0ff, INK = 0x2c2456, KEYS = 0x4a3d8c;
  const add = (parent, geo, material, x = 0, y = 0, z = 0) => {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, r);
  const paint = (w, h, draw, Kind) => {
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    draw(c.getContext('2d'));
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return new Kind({ map });
  };

  // Each object stands on y = 0. top is where its label goes.
  const OBJECTS = {
    laptop(g) {
      g.userData.top = 2.75;
      add(g, box(3, 0.14, 2, 0.06), mat(INK), 0, 0.09, 0.3);
      add(g, box(2.6, 0.03, 0.95, 0.01), mat(KEYS), 0, 0.17, 0.05);
      add(g, box(0.8, 0.03, 0.5, 0.01), mat(KEYS), 0, 0.17, 0.88);
      const lid = new T.Group();
      lid.position.set(0, 0.14, -0.66);
      lid.rotation.x = -0.22;
      g.add(lid);
      add(lid, box(3, 2, 0.12, 0.06), mat(INK), 0, 1, 0);
      add(lid, new T.PlaneGeometry(2.78, 1.76), paint(560, 354, (c) => {
        const bg = c.createLinearGradient(0, 0, 560, 354);
        bg.addColorStop(0, '#1b1145'); bg.addColorStop(1, '#0b2a4f');
        c.fillStyle = bg; c.fillRect(0, 0, 560, 354);
        const colours = ['#ff7ab8', '#a27bff', '#3fe0f0', '#f4f0ff'];
        [[0, 150, 90], [1, 110, 170, 60], [2, 200, 70], [2, 90, 140, 110], [1, 160, 60], [0, 120], [0, 60, 210]].forEach(([indent, ...bars], row) => {
          let x = 36 + indent * 40;
          bars.forEach((w, i) => { c.fillStyle = colours[(row + i) % 4]; c.beginPath(); c.roundRect(x, 34 + row * 42, w, 18, 9); c.fill(); x += w + 16; });
        });
      }, T.MeshBasicMaterial), 0, 1, 0.065);
    },
    blocks(g) {
      g.userData.top = 2.1;
      const cube = (text, colour, x, y, z, turn) => {
        add(g, new T.BoxGeometry(0.92, 0.92, 0.92), paint(128, 128, (c) => {
          c.fillStyle = colour; c.fillRect(0, 0, 128, 128);
          c.strokeStyle = '#ffffff66'; c.lineWidth = 5; c.strokeRect(4, 4, 120, 120);
          c.fillStyle = '#fff'; c.font = '700 54px Sora, sans-serif';
          c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 64, 68);
        }, T.MeshLambertMaterial), x, y, z).rotation.y = turn;
      };
      cube('Jv', '#7a4dff', -0.52, 0.47, 0, 0.08);
      cube('Py', '#1a86d9', 0.52, 0.47, 0.05, -0.12);
      cube('TS', '#e83e8c', 0, 1.4, 0, 0.2);
    },
    books(g) {
      g.userData.top = 2.05;
      [[1.7, BLUE, 0.05], [1.55, PINK, -0.1], [1.6, CYAN, 0.08]].forEach(([w, c, turn], i) => {
        const b = new T.Group();
        b.position.y = 0.17 + i * 0.32;
        b.rotation.y = turn;
        g.add(b);
        add(b, box(w, 0.3, 1.2, 0.04), mat(c));
        add(b, box(w - 0.08, 0.2, 1.2, 0.02), mat(WHITE), 0.06, 0, 0.03);
      });
      add(g, new T.CylinderGeometry(0.42, 0.46, 0.34, 24), mat(KEYS), 0, 1.13, 0);
      add(g, box(1.3, 0.07, 1.3, 0.02), mat(KEYS), 0, 1.33, 0).rotation.y = 0.6;
      add(g, new T.CylinderGeometry(0.025, 0.025, 0.5), neon(PINK), 0.55, 1.12, 0.62);
      add(g, new T.SphereGeometry(0.08, 12, 12), neon(PINK), 0.55, 0.85, 0.62);
    },
    letter(g) {
      const l = new T.Group();
      l.position.set(0, desk ? 0.34 : 1.05, 0);
      l.rotation.x = desk ? -1 : -0.1;
      if (!desk) l.scale.setScalar(1.5);
      g.add(l);
      add(l, box(1.6, 1.05, 0.12, 0.05), mat(BLUE));
      const flap = new T.Shape([new T.Vector2(-0.76, 0.48), new T.Vector2(0.76, 0.48), new T.Vector2(0, -0.12)]);
      add(l, new T.ExtrudeGeometry(flap, { depth: 0.03, bevelEnabled: false }), mat(CYAN), 0, 0, 0.06);
      add(l, new T.CylinderGeometry(0.13, 0.13, 0.06, 24), neon(PINK), 0, -0.06, 0.1).rotation.x = Math.PI / 2;
    },
    mug(g) {
      const m = new T.Group();
      m.position.set(0.5, 0, 0.1);
      g.add(m);
      add(m, new T.CylinderGeometry(0.34, 0.3, 0.66, 28), mat(VIOLET), 0, 0.34, 0);
      add(m, new T.CylinderGeometry(0.28, 0.28, 0.02, 28), mat(0x3a1f2a), 0, 0.67, 0);
      add(m, new T.TorusGeometry(0.2, 0.055, 10, 24), mat(VIOLET), 0.38, 0.36, 0);
      const p = new T.Group();
      p.position.set(-0.5, 0, -0.1);
      g.add(p);
      add(p, new T.CylinderGeometry(0.34, 0.25, 0.46, 24), mat(PINK), 0, 0.23, 0);
      for (let i = 0; i < 7; i++) {
        const leaf = add(p, new T.SphereGeometry(0.2, 12, 10), mat(i % 2 ? 0x1fa37a : 0x37d3a0), 0, 0.75, 0);
        const a = (i / 6) * Math.PI * 2;
        leaf.scale.set(0.55, 1.9, 0.3);
        if (i < 6) { leaf.position.set(Math.cos(a) * 0.22, 0.7, Math.sin(a) * 0.22); leaf.rotation.set(Math.sin(a) * 0.6, -a, -Math.cos(a) * 0.6); }
      }
    },
  };

  const doors = {};
  const place = (name, x = 0, z = 0, turn = 0) => {
    const g = new T.Group();
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    Object.assign(g.userData, { name, lift: 0 });
    OBJECTS[name](g);
    world.add(g);
    doors[name] = g;
    return g;
  };

  if (desk) {
    camera.position.set(0, 8.7, 15.6);
    camera.lookAt(0, 0.7, 0);
    add(world, box(8.4, 0.34, 5.2, 0.16), mat(0x2a2152), 0, -0.17, 0);
    add(world, box(8.46, 0.07, 5.26, 0.03), neon(CYAN), 0, -0.36, 0);
    add(world, box(8.2, 0.3, 5, 0.14), mat(0x1a1438), 0, -0.52, 0);
    add(world, box(8.1, 0.06, 4.9, 0.03), neon(PINK), 0, -0.69, 0);
    place('laptop', -0.35, -0.35, 0.12);
    place('blocks', 2.75, -1.25, -0.3);
    place('books', -3.05, -0.75, 0.35);
    place('letter', 2.7, 1.45, -0.25);
    place('mug', -2.7, 1.5, 0.1);
  } else {
    camera.position.set(0, 3.1, 8.6);
    camera.lookAt(0, 1.05, 0);
    add(world, new T.CylinderGeometry(2.1, 2.25, 0.22, 64), mat(0x2a2152), 0, -0.13, 0);
    add(world, new T.CylinderGeometry(2.27, 2.27, 0.05, 64), neon(CYAN), 0, -0.26, 0);
    add(world, new T.CylinderGeometry(2.15, 2, 0.16, 64), mat(0x1a1438), 0, -0.37, 0);
    place(kind).scale.setScalar({ laptop: 1, blocks: 1.2, books: 1.4, letter: 1, mug: 1.75 }[kind]);
  }

  // Orbit rings and star dust
  const rings = [[desk ? 5.1 : 2.5, VIOLET, desk ? 0.2 : 0.14], [desk ? 5.4 : 2.7, PINK, desk ? -0.24 : 0.04]].map(([r, c, tilt]) => {
    const ring = new T.Mesh(new T.TorusGeometry(r, desk ? 0.018 : 0.012, 6, 120), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75 }));
    ring.rotation.set(Math.PI / 2 + tilt, desk ? tilt : tilt - 0.09, 0);
    ring.position.y = desk ? 0.2 : 0.15;
    const bead = new T.Mesh(new T.SphereGeometry(desk ? 0.13 : 0.08, 16, 12), neon(c));
    bead.position.x = r;
    ring.add(bead);
    scene.add(ring);
    return ring;
  });
  const spots = new Float32Array(420).map((_, i) => (Math.random() - 0.5) * [15, 9, 9][i % 3] + [0, 1.5, -2][i % 3]);
  const dust = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(spots, 3)), new T.PointsMaterial({ color: 0xb9a8ff, size: 0.045, transparent: true, opacity: 0.8 }));
  scene.add(dust);

  const mouse = { x: 0, y: 0 }, tag = new Map();
  let hot = null, size = { w: 1, h: 1 }, spin = 0, grab = null;
  const ray = new T.Raycaster(), at = new T.Vector3();

  function draw(t = 0) {
    if (!calm) {
      const sway = desk ? mouse.x * 0.5 + Math.sin(t / 2600) * 0.05 : mouse.x * 0.5 + Math.sin(t / 2200) * 0.35 + spin;
      world.rotation.y += (sway - world.rotation.y) * 0.06;
      world.rotation.x += (mouse.y * 0.14 - world.rotation.x) * 0.06;
      world.position.y = Math.sin(t / 1300) * 0.07;
      rings.forEach((r, i) => { r.rotation.z = (t / (i ? -4200 : 3400)); });
      dust.rotation.y = t / 60000;
    } else world.rotation.y = spin;
    for (const [name, g] of Object.entries(doors)) {
      const gap = (desk && name === hot ? 0.38 : 0) - g.userData.lift;
      if (Math.abs(gap) < 0.002) continue;
      g.userData.lift += gap * (calm ? 1 : 0.15);
      g.position.y = g.userData.lift;
      renderer.shadowMap.needsUpdate = true;
    }
    world.updateMatrixWorld();
    for (const a of labels) {
      const g = doors[a.dataset.obj], under = !g.userData.top; // front objects carry their label below
      at.set(0, under ? 0 : g.userData.top, under ? 0.75 : 0).applyMatrix4(g.matrixWorld).project(camera);
      const { w, h } = tag.get(a), half = w / 2;
      const x = Math.min(size.w - half, Math.max(half, (at.x + 1) / 2 * size.w));
      a.style.transform = `translate(${x - half}px, ${(1 - at.y) / 2 * size.h - (under ? 0 : h)}px)`;
      a.classList.toggle('on', a.dataset.obj === hot);
    }
    renderer.render(scene, camera);
  }

  const setHot = (name) => { if (name !== hot) { hot = name; canvas.style.cursor = hot ? 'pointer' : ''; if (calm) draw(); } };
  if (desk) {
    const pick = (e) => {
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
      let o = ray.intersectObjects(Object.values(doors))[0]?.object;
      while (o && !o.userData.name) o = o.parent;
      return o ? o.userData.name : null;
    };
    canvas.addEventListener('pointermove', (e) => setHot(pick(e)));
    canvas.addEventListener('pointerleave', () => setHot(null));
    canvas.addEventListener('click', (e) => { const n = pick(e); if (n) labels.find((a) => a.dataset.obj === n).click(); });
    for (const a of labels) {
      a.addEventListener('pointerenter', () => setHot(a.dataset.obj));
      a.addEventListener('pointerleave', () => setHot(null));
    }
  } else {
    // Single objects can be turned by dragging
    canvas.addEventListener('pointerdown', (e) => { grab = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (grab !== null) { spin += (e.clientX - grab) * 0.012; grab = e.clientX; if (calm) draw(); } });
    for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { grab = null; });
  }
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });

  const measure = () => { for (const a of labels) tag.set(a, { w: a.offsetWidth, h: a.offsetHeight }); };
  const fit = new ResizeObserver(() => {
    size = { w: wrap.clientWidth, h: wrap.clientHeight };
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
    measure();
    renderer.shadowMap.needsUpdate = true;
    draw(performance.now());
  });
  fit.observe(wrap);
  document.fonts?.ready.then(() => { measure(); if (calm) draw(); });
  // Stop drawing when the scene is off screen
  const watch = new IntersectionObserver(([e]) => { if (!calm) renderer.setAnimationLoop(e.isIntersecting ? draw : null); });
  watch.observe(wrap);
  return { renderer, draw };
}

// No 3D on this device? Links stay as plain buttons and everything else still works.
for (const wrap of document.querySelectorAll('.stage')) {
  stage(wrap).catch((err) => {
    console.warn('3D off:', err.message);
    wrap.classList.add('flat');
    for (const a of wrap.querySelectorAll('a')) a.style.transform = '';
  });
}
