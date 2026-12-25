(() => {
const S = window.SITE, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const get = p => p.split('.').reduce((o, k) => o[k], S);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };

/* ---------- content ---------- */
for (const [k, v] of Object.entries(S.colors)) document.documentElement.style.setProperty('--' + k, v);
document.title = S.brand;
$$('[data-t]').forEach(e => e.textContent = get(e.dataset.t));
for (let i = 0; i < 6; i++) S.marquee.forEach(w => $('#marquee').append(el('span', w + '  ✦')));
S.ingredients.items.forEach(it => {
  const li = el('li'), m = el('div', null, 'meter'), bar = el('i');
  bar.style.setProperty('--w', it.level + '%'); m.append(bar);
  li.append(el('strong', it.name), el('div', it.note), m); $('#ingredients').append(li);
});
S.features.forEach((f, i) => {
  const c = el('article', null, 'card');
  c.append(el('b', '0' + (i + 1)), el('h3', f.title), el('p', f.text)); $('#features').append(c);
});
const rows = [0, 1, 2, 3].map(r => {
  const row = el('div', null, 'row'), track = el('div', null, 'track2');
  for (let copy = 0; copy < 2; copy++) {
    const set = el('div', null, 'set');
    for (let n = 0; n < Math.max(6, S.faq.length); n++) {
      const f = S.faq[(n + r) % S.faq.length], p = el('button', null, 'pill');
      p.type = 'button'; p.setAttribute('aria-expanded', 'false');
      p.append(el('span', f.q, 'q'), el('span', f.a, 'a'));
      // har sawaal keyboard/screen reader ko sirf ek baar milta hai
      if (copy || r || n >= S.faq.length) { p.tabIndex = -1; p.setAttribute('aria-hidden', 'true'); }
      p.onclick = () => {
        const open = !p.classList.contains('open');
        $$('.pill.open').forEach(o => { o.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); });
        p.classList.toggle('open', open); p.setAttribute('aria-expanded', open);
        if (open) {   // khula hua button screen ke beech mein aa jaata hai
          const r = p.getBoundingClientRect();
          o.track.style.transition = calm ? '' : 'transform .5s';
          o.x += r.left + r.width / 2 - innerWidth / 2;
          setTimeout(() => o.track.style.transition = '', 550);
        }
      };
      set.append(p);
    }
    track.append(set);
  }
  row.append(track); $('#faqs').append(row);
  const o = { row, track, dir: r % 2 ? 1 : -1, x: r * 170, hold: false };
  row.onpointerenter = e => o.hold = e.pointerType === 'mouse';
  row.onpointerleave = () => o.hold = false;
  return o;
});
if (!S.reviews.items.length) $('#reviews').remove();
else S.reviews.items.forEach(v => {
  const slot = el('div', null, 'slot'), c = el('article', null, 'review');
  if (v.sample) c.append(el('em', 'SAMPLE'));
  c.append(el('div', '★'.repeat(v.stars) + '☆'.repeat(5 - v.stars), 'stars'), el('p', v.text), el('strong', v.name));
  slot.append(c); $('#cards').append(slot);
});
// card screen par aate hi pop hota hai, bahar jaane par dobara ready
const popper = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: .3 });
$$('.slot').forEach(e => popper.observe(e));
$('#mail').textContent = S.contact; $('#mail').href = 'mailto:' + S.contact;
$('#buy').onclick = () => S.cta.link ? window.open(S.cta.link, '_blank', 'noopener') : ($('#soon').textContent = S.cta.soon);

/* ---------- side mein chalne wale product cards ---------- */
function art(it, i) {
  const box = el('div', null, 'art'); box.style.setProperty('--p', it.color);
  const auto = () => { box.textContent = ''; box.append(el('span', it.title, 'big'), el('i', null, 'mini m1'), el('i', null, 'mini m2'), el('i', null, 'mini m3')); };
  if (!it.image) { auto(); return box; }
  const img = el('img'); img.src = it.image; img.alt = it.title; img.onerror = auto; box.append(img);
  return box;
}
function card(it, i) {
  const c = el('button', null, 'proj'); c.type = 'button';
  const meta = el('span', null, 'meta'), words = el('span');
  words.append(el('small', it.tag), el('strong', it.title));
  meta.append(words, el('span', '↗', 'go'));
  c.append(art(it, i), el('span', String(i + 1).padStart(2, '0'), 'num'), meta);
  c.onclick = () => it.link ? window.open(it.link, '_blank', 'noopener') : openModal(it, i);
  return c;
}
const modal = $('#modal');
function openModal(it, i) {
  const body = $('#modalBody'); body.textContent = '';
  if (it) body.append(art(it, i), el('h3', it.title), el('p', it.text));
  else { const g = el('div', null, 'grid'); S.work.items.forEach((x, n) => g.append(card(x, n))); body.append(el('h3', S.work.allLabel), g); }
  modal.classList.toggle('all', !it);
  if (!modal.open) modal.showModal();
}
modal.querySelector('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
S.work.items.forEach((it, i) => $('#projects').append(card(it, i)));
$('#allBtn').textContent = `${S.work.allLabel} (${S.work.items.length}) ↗`;
$('#allBtn').onclick = () => openModal();

const work = $('#work'), strip = $('#projects');
let travel = 0, stripX = 0;
function sizeWork() {
  travel = Math.max(0, strip.scrollWidth - strip.parentElement.clientWidth);
  work.style.height = innerHeight + travel * 1.15 + 'px';
}
sizeWork(); addEventListener('resize', sizeWork); addEventListener('load', sizeWork);
// keyboard se card par aane par wahan tak scroll ho
[...strip.children].forEach(c => c.addEventListener('focus', () => {
  if (!c.matches(':focus-visible') || !travel) return;
  const to = clamp((c.offsetLeft - innerWidth * .2) / travel);
  scrollTo(0, work.offsetTop + to * (work.offsetHeight - innerHeight));
}));
function drawWork(ease) {
  const box = work.getBoundingClientRect();
  if (box.top > innerHeight || box.bottom < 0) return;
  const p = progressOf(work);
  stripX = calm ? p * travel : lerp(stripX, p * travel, ease);
  strip.style.transform = `translate3d(${-stripX}px,0,0)`;
  $('#workBar').style.transform = `scaleX(${p})`;
  // daayein se aane wala card pehle halka aur tirchha, andar aate hi seedha aur saaf
  for (const c of strip.children) {
    const out = calm ? 0 : clamp((c.offsetLeft - stripX + c.offsetWidth - innerWidth) / c.offsetWidth);
    c.style.opacity = 1 - out * .65;
    c.style.transform = `perspective(1100px) rotateY(${-22 * out}deg) scale(${1 - out * .06})`;
  }
}

/* ---------- dots wala steps section ---------- */
const STEPS = S.steps.items;
let stepNow = -1;
STEPS.forEach((st, i) => {
  const b = el('button', st.title); b.type = 'button';
  b.onclick = () => { const s = $('#steps'); scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * i / (STEPS.length - 1), behavior: calm ? 'auto' : 'smooth' }); };
  $('#stepNav').append(b);
});
function showStep(i) {
  if (i === stepNow) return;
  stepNow = i;
  const t = $('#stepText');
  t.querySelector('b').textContent = String(i + 1).padStart(2, '0');
  t.querySelector('h2').textContent = STEPS[i].title;
  t.querySelector('p').textContent = STEPS[i].text;
  t.classList.remove('swap'); void t.offsetWidth; t.classList.add('swap');
  $$('#stepNav button').forEach((b, n) => b.classList.toggle('on', n === i));
}
showStep(0);

/* ---------- reveal, cursor, magnetic ---------- */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .2 });
$$('.reveal').forEach(e => io.observe(e));
const mouse = { x: 0, y: 0, px: -100, py: -100 }, cur = { x: -100, y: -100 };
addEventListener('pointermove', e => {
  mouse.px = e.clientX; mouse.py = e.clientY;
  mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5;
  $('.cursor').classList.toggle('big', !!e.target.closest('a,button,summary,.card,.review'));
});
$$('.magnetic').forEach(b => {
  b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.x - r.width / 2) * .25}px,${(e.clientY - r.y - r.height / 2) * .4}px)`; };
  b.onpointerleave = () => b.style.transform = '';
});
$$('.card').forEach(c => {
  c.onpointermove = e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(800px) rotateY(${((e.clientX - r.x) / r.width - .5) * 10}deg) rotateX(${-((e.clientY - r.y) / r.height - .5) * 10}deg)`; };
  c.onpointerleave = () => c.style.transform = '';
});

/* ---------- 3D bottle ---------- */
function labelTexture() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 900;
  const g = c.getContext('2d');
  g.fillStyle = S.colors.primary; g.fillRect(0, 0, 2048, 900);
  g.fillStyle = S.colors.accent; g.fillRect(0, 700, 2048, 70);
  g.textAlign = 'center';
  // aage: brand naam
  g.fillStyle = '#fff'; let size = 170;
  do { g.font = `900 ${size}px Trebuchet MS, sans-serif`; size -= 6; } while (g.measureText(S.brand).width > 620);
  g.fillText(S.brand, 512, 430);
  g.fillStyle = S.colors.accent; g.font = '700 70px Trebuchet MS, sans-serif';
  g.fillText(S.hero.kicker.toUpperCase(), 512, 570);
  // peeche: ingredients aur barcode jaisa design (ghumane par dikhta hai)
  g.fillStyle = '#fff'; g.fillRect(1216, 90, 640, 560);
  g.fillStyle = S.colors.ink; g.font = '900 56px Trebuchet MS, sans-serif';
  g.fillText(S.ingredients.title.toUpperCase(), 1536, 180, 580);
  g.font = '44px Trebuchet MS, sans-serif';
  S.ingredients.items.slice(0, 4).forEach((it, i) => g.fillText(it.name, 1536, 270 + i * 62, 580));
  for (let x = 1340, i = 0; x < 1730; i++) { const w = 4 + (i * 7) % 11; g.fillRect(x, 510, w, 100); x += w + 7; }
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
  return t;
}
const tex = () => {
  const t = labelTexture();
  if (S.labelImage) new THREE.ImageLoader().load(S.labelImage, img => { t.image = img; t.needsUpdate = true; },
    undefined, () => console.warn('Label image load nahi hui. Local server use karo.'));
  return t;
};
function makeBottle(map) {
  const b = new THREE.Group();
  const lathe = (pts, mat) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 64), mat);
  const std = o => new THREE.MeshStandardMaterial(o);
  const liquid = lathe([[0,-1.72],[.66,-1.72],[.74,-1.62],[.74,.62],[.68,.85],[.4,1.15],[.33,1.3],[.33,1.42],[0,1.42]],
    std({ color: new THREE.Color(S.colors.drink).convertSRGBToLinear(), roughness: .35 }));
  const glass = lathe([[0,-1.8],[.7,-1.8],[.8,-1.68],[.8,.66],[.73,.92],[.45,1.22],[.39,1.35],[.39,1.72],[.42,1.76]],
    std({ color: 0xffffff, transparent: true, opacity: .22, roughness: .05, metalness: .4, depthWrite: false }));
  const label = new THREE.Mesh(new THREE.CylinderGeometry(.812, .812, 1.55, 64, 1, true, -Math.PI / 2),
    std({ map, roughness: .55 }));
  label.position.y = -.55;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .34, 48), std({ color: 0xc9ccd1, metalness: .85, roughness: .28 }));
  cap.position.y = 1.88;
  b.add(liquid, label, glass, cap);
  return b;
}
function world(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputEncoding = THREE.sRGBEncoding;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.z = 12;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x665577, .95));
  const d = new THREE.DirectionalLight(0xffffff, .8); d.position.set(4, 5, 6); scene.add(d);
  const d2 = new THREE.DirectionalLight(0xffffff, .35); d2.position.set(-6, 1, 2); scene.add(d2);
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  return { r, scene, cam };
}
let hero, ringW, bottle, ring = [];
try {
  const map = tex();
  hero = world($('#stage')); bottle = makeBottle(map); hero.scene.add(bottle);
  ringW = world($('#ring'));
  for (let i = 0; i < (innerWidth > 800 ? 12 : 9); i++) { const b = makeBottle(map); ring.push(b); ringW.scene.add(b); }
} catch (e) { console.warn('WebGL available nahi:', e); hero = null; }

/* ---------- mouse / touch se bottle ko 360 ghumao ---------- */
const spin = { y: 0, x: 0, vy: 0, on: false, lx: 0, ly: 0 };
const ray = new THREE.Raycaster();
function overBottle(x, y) {
  if (!hero) return false;
  const under = document.elementFromPoint(x, y);
  if (!under || !under.closest('[data-bottle]') || under.closest('a,button')) return false;
  ray.setFromCamera(new THREE.Vector2(x / $('#stage').clientWidth * 2 - 1, 1 - y / $('#stage').clientHeight * 2), hero.cam);
  return ray.intersectObject(bottle, true).length > 0;
}
addEventListener('pointerdown', e => {
  if (e.button || !overBottle(e.clientX, e.clientY)) return;
  Object.assign(spin, { on: true, lx: e.clientX, ly: e.clientY, vy: 0 });
  document.body.classList.add('dragging');
  if (e.pointerType === 'mouse') e.preventDefault();
});
addEventListener('pointermove', e => {
  if (!spin.on) { document.body.classList.toggle('grab', overBottle(e.clientX, e.clientY)); return; }
  spin.vy = (e.clientX - spin.lx) * .012;
  spin.y += spin.vy;
  spin.x = Math.max(-.8, Math.min(.8, spin.x + (e.clientY - spin.ly) * .006));
  spin.lx = e.clientX; spin.ly = e.clientY;
});
const drop = () => { spin.on = false; document.body.classList.remove('dragging'); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
// phone par bottle pakadne par page scroll na ho
addEventListener('touchstart', e => { const t = e.touches[0]; if (overBottle(t.clientX, t.clientY)) e.preventDefault(); }, { passive: false });

/* ---------- particle shapes: gola, ring, cube, spring, lehar ---------- */
let dots;
try {
  const N = innerWidth > 800 ? 9000 : 4500, TAU = Math.PI * 2, R = Math.random;
  const make = f => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(f(i, i / N), i * 3); return a; };
  const shapes = [
    make((i, u) => { const y = 1 - 2 * u, r = Math.sqrt(1 - y * y), g = i * 2.39996; return [Math.cos(g) * r * 2.3, y * 2.3, Math.sin(g) * r * 2.3]; }),
    make(() => { const a = R() * TAU, b = R() * TAU, r = 1.75 + .68 * Math.cos(b); return [Math.cos(a) * r, Math.sin(b) * .68, Math.sin(a) * r]; }),
    make(i => { const p = [R() * 2 - 1, R() * 2 - 1, R() * 2 - 1], face = i % 3; p[face] = i % 2 ? 1 : -1;
      if (i % 4 === 0) p[(face + 1) % 3] = R() < .5 ? 1 : -1;          // kinaare saaf dikhein
      return p.map(v => v * 1.7); }),
    // 4: spring = chamakti patti + andar bikhre dots
    make(i => {
      const u = R(), a = u * TAU * 7, y = u * 4.6 - 2.3;
      if (i % 5 < 3) return [Math.cos(a) * 1.4 + (R() - .5) * .07, y + (R() - .5) * .07, Math.sin(a) * 1.4 + (R() - .5) * .07];
      const b = R() * TAU, r = Math.sqrt(R()) * 1.35;
      return [Math.cos(b) * r, y + (R() - .5) * .3, Math.sin(b) * r];
    }),
    // 5: lehar = dots ki chaadar + 3 chamakti dhaariyan
    make(i => {
      const x = R() * 6.2 - 3.1, strand = i % 10 < 4;
      const z = strand ? [-1.1, 0, 1.1][i % 3] + Math.sin(x * 1.1 + (i % 3) * 2) * .35 + (R() - .5) * .08 : R() * 3.4 - 1.7;
      const y = Math.sin(x * 1.6 + z * 1.3) * .5 + Math.sin(x * .8 - z * 2.1) * .22;
      return [x, y + (R() - .5) * (strand ? .06 : .14), z];
    })
  ];
  // spring aur lehar mein patti safed-si chamakti hai, baaki dots accent color
  const base = new THREE.Color(S.colors.accent), hi = base.clone().lerp(new THREE.Color(0xffffff), .75), dim = base.clone().multiplyScalar(.85);
  const tints = shapes.map((_, s) => make(i => {
    const c = s === 3 ? (i % 5 < 3 ? hi : dim) : s === 4 ? (i % 10 < 4 ? hi : dim) : base;
    return [c.r, c.g, c.b];
  }));
  const scatter = make(() => [R() - .5, R() - .5, R() - .5]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(tints[0].slice(), 3));
  const mat = new THREE.PointsMaterial({ vertexColors: true, size: .04, transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending });
  const w = world($('#dots')), pts = new THREE.Points(geo, mat);
  w.scene.add(pts);
  dots = { ...w, pts, geo, shapes, tints, scatter, at: 0 };
} catch (e) { console.warn('Dots section WebGL ke bina nahi chalega:', e); }
function drawDots(t, ease) {
  const sec = $('#steps'), box = sec.getBoundingClientRect(), last = STEPS.length - 1;
  const want = progressOf(sec) * last;
  showStep(Math.round(want));
  if (!dots || box.top > innerHeight || box.bottom < 0) return;
  dots.at = calm ? Math.round(want) : lerp(dots.at, want, ease);
  const i = Math.min(Math.floor(dots.at), dots.shapes.length - 2);
  let k = clamp((dots.at - i - .2) / .6); k = k * k * (3 - 2 * k);
  const a = dots.shapes[i], b = dots.shapes[i + 1], burst = Math.sin(k * Math.PI) * 1.3;   // beech mein bikharte hain
  const p = dots.geo.attributes.position.array;
  for (let n = 0; n < p.length; n++) p[n] = a[n] + (b[n] - a[n]) * k + dots.scatter[n] * burst;
  dots.geo.attributes.position.needsUpdate = true;
  const c = dots.geo.attributes.color.array, ca = dots.tints[i], cb = dots.tints[i + 1];
  for (let n = 0; n < c.length; n++) c[n] = ca[n] + (cb[n] - ca[n]) * k;
  dots.geo.attributes.color.needsUpdate = true;
  const wide = innerWidth > 800, vh = 2 * Math.tan(15 * Math.PI / 180) * 12, vw = vh * dots.cam.aspect;
  dots.pts.position.set(wide ? vw * .22 : 0, wide ? 0 : vh * .2, 0);
  dots.pts.scale.setScalar(wide ? Math.min(1, vw / 11.5) : Math.min(.8, vw / 7));
  // jhoolta hai, poora nahi ghoomta, taaki lehar kabhi side se patli na dikhe
  dots.pts.rotation.set(.38 + mouse.y * .4, (calm ? 0 : Math.sin(t / 4000) * .45) + mouse.x * .6, 0);
  dots.r.render(dots.scene, dots.cam);
}

/* bottle ki position har section par: x,y (screen ka hissa), tilt, turn, scale */
const poses = {
  hero:   { d: [ .22, -.02, -.32, 0,    1.1],  m: [0,  .18, -.25, 0,    .72] },
  about:  { d: [-.24,  0,    .12, 6.28, 1.15], m: [0,  .18,  .1,  6.28, .72] },
  inside: { d: [ .24, -.02,  .38, 12.57, 1],   m: [0,  .2,   .3,  12.57, .65] }
};
const lerp = (a, b, t) => a + (b - a) * t, clamp = v => Math.min(1, Math.max(0, v));
const pose = { x: 0, y: -.8, z: 0, r: 0, s: 1 };
const progressOf = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
let marqueeX = 0, lastY = scrollY, t0 = 0;

function frame(t) {
  const dt = Math.min(.05, (t - t0) / 1000) || .016; t0 = t;
  const ease = calm ? 1 : 1 - Math.pow(.002, dt);
  const y = scrollY, vel = y - lastY; lastY = y;
  $('.progress').style.transform = `scaleX(${y / (document.body.scrollHeight - innerHeight) || 0})`;

  cur.x = lerp(cur.x, mouse.px, .25); cur.y = lerp(cur.y, mouse.py, .25);
  $('.cursor').style.transform = `translate(${cur.x}px,${cur.y}px)`;

  if (!calm) {
    $$('.blob').forEach(b => b.style.transform = `translateY(${y * b.dataset.speed}px) rotate(${y * .05}deg)`);
    marqueeX -= dt * 60 + Math.abs(vel) * .6;
    const half = $('#marquee').scrollWidth / 2;
    if (-marqueeX > half) marqueeX += half;
    $('#marquee').style.transform = `translateX(${marqueeX}px)`;
  }

  rows.forEach(o => {
    const w = o.track.firstChild.offsetWidth;
    if (!calm && !o.hold && !o.row.querySelector('.open')) o.x += o.dir * (dt * 55 + Math.abs(vel) * .25);
    o.x = ((o.x % w) + w) % w;
    o.track.style.transform = `translateX(${-o.x}px)`;
  });

  const track = $('#features');
  track.style.transform = `translateX(${-progressOf($('#hscroll')) * Math.max(0, track.scrollWidth - innerWidth)}px)`;

  drawWork(ease);
  drawDots(t, ease);

  if (hero) {
    const stops = $$('[data-bottle]'), key = innerWidth > 800 ? 'd' : 'm';
    let i = 0; while (i < stops.length - 1 && y >= stops[i + 1].offsetTop) i++;
    const next = stops[Math.min(i + 1, stops.length - 1)];
    let k = clamp((y - stops[i].offsetTop) / ((next.offsetTop - stops[i].offsetTop) || 1));
    k = k * k * (3 - 2 * k);
    const a = poses[stops[i].dataset.bottle][key], b = poses[next.dataset.bottle][key];
    const [px, py, rz, ry, sc] = a.map((v, n) => lerp(v, b[n], k));
    const vh = 2 * Math.tan(15 * Math.PI / 180) * 12, vw = vh * hero.cam.aspect;
    // aakhri stop ke baad bottle section ke saath upar chali jaati hai
    const after = Math.max(0, y - stops[stops.length - 1].offsetTop) / innerHeight;
    pose.x = lerp(pose.x, px * vw, ease); pose.y = lerp(pose.y, py * vh, ease);
    pose.z = lerp(pose.z, rz, ease); pose.r = lerp(pose.r, ry, ease); pose.s = lerp(pose.s, sc, ease);
    bottle.position.set(pose.x, pose.y + after * vh + (calm ? 0 : Math.sin(t / 900) * .08), 0);
    if (!spin.on) { spin.y += spin.vy; spin.vy *= .94; spin.x *= .96; }
    bottle.rotation.set(spin.x + mouse.y * .15, pose.r + spin.y + (spin.on ? 0 : mouse.x * .3), pose.z);
    bottle.scale.setScalar(pose.s);
    hero.r.render(hero.scene, hero.cam);

    const box = $('#orbit').getBoundingClientRect();
    if (box.top < innerHeight && box.bottom > 0) {
      // text ke chaaron taraf bottles ka ghera, cap bahar ki taraf
      const p = progressOf($('#orbit')), asp = ringW.cam.aspect, tall = asp < .9;
      const vh = 2 * Math.tan(15 * Math.PI / 180) * 12, vw = vh * asp;
      const open = 1.4 - .4 * clamp(p / .3);          // shuru mein bahar se andar aati hain
      const size = tall ? vw / 7.5 : Math.min(vh / 8.6, vw / 14);
      ring.forEach((o, n) => {
        const ang = n / ring.length * Math.PI * 2 + p * Math.PI * 1.6 + (calm ? 0 : t / 12000);
        const s = size * (.5 + .22 * (1 - Math.cos(ang)) / 2);   // neeche wali thodi badi
        o.position.set(Math.sin(ang) * vw * (tall ? .42 : .39) * open,
                       Math.cos(ang) * vh * (tall ? .33 : .31) * open - vh * .025, 0);
        o.rotation.set(0, 0, 0);
        o.rotateZ(-ang);
        o.rotateY(Math.sin(ang * 2 + p * 6) * .7);     // apni jagah par ghoomti hai
        o.scale.setScalar(s);
      });
      $('#orbit h2').style.setProperty('--tilt', (-10 + p * 14) + 'deg');
      ringW.r.render(ringW.scene, ringW.cam);
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
setTimeout(() => $('.loader').classList.add('done'), 500);
})();
