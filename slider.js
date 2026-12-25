/* Beech wala card slider: har card ka apna animation (canvas par) */
(() => {
const S = window.SITE, items = S.inside.items, $ = q => document.querySelector(q);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = S.colors, TAU = Math.PI * 2, N = items.length, slider = $('#slider');
const ease = v => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);

function txt(g, s, x, y, size, color = '#fff', weight = 700, max = 520) {
  g.fillStyle = color; g.font = `${weight} ${size}px ui-monospace, Menlo, Consolas, monospace`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, max);
}
function pill(g, x, y, w, h, color, alpha = 1) {
  const r = Math.min(w, h) / 2;
  g.globalAlpha = alpha; g.fillStyle = color; g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); g.globalAlpha = 1;
}
function bottle(g, x, y, s, color, alpha) {
  pill(g, x - s / 2, y, s, s * 2.1, color, alpha);
  pill(g, x - s * .22, y - s * .42, s * .44, s * .55, color, alpha);
}
function drop(g, x, y, r, color) {
  g.fillStyle = color; g.beginPath(); g.moveTo(x, y - r * 1.8);
  g.bezierCurveTo(x + r * .5, y - r * 1.1, x + r, y - r * .6, x + r, y);
  g.arc(x, y, r, 0, Math.PI);
  g.bezierCurveTo(x - r, y - r * .6, x - r * .5, y - r * 1.1, x, y - r * 1.8); g.fill();
}

/* g = canvas (600x600), t = card active hue kitne second hue, it = config item */
const VISUALS = {
  scan(g, t, it) {                                   // bottles ek-ek karke jalti hain, scan line ke saath
    const total = Math.min(48, it.value || 24), done = ease(t / 3.2) * total, rows = Math.ceil(total / 8), gap = 450 / rows;
    txt(g, `${Math.round(done)} / ${total}`, 300, 45, 34);
    for (let i = 0; i < total; i++)
      bottle(g, 90 + (i % 8) * 60, 125 + Math.floor(i / 8) * gap, Math.min(30, gap / 3), i < done ? '#fff' : C.drink, i < done ? 1 : .55);
    if (done < total) { const y = 100 + done / total * 440; g.fillStyle = C.accent; g.shadowColor = C.accent; g.shadowBlur = 30; g.fillRect(30, y, 540, 5); g.shadowBlur = 0; }
  },
  bars(g, t, it) {                                   // ek ek karke highlight
    const total = it.value || 12, on = Math.floor(t * 1.6) % total;
    for (let i = 0; i < total; i++) {
      const x = 75 + (i % 6) * 90, y = 80 + Math.floor(i / 6) * 180;
      pill(g, x - 14, y, 28, 140, i === on ? C.accent : '#fff', i === on ? 1 : .35);
    }
    txt(g, `+${on + 1}`, 300, 500, 90, C.accent);
  },
  pair(g, t, it) {                                   // do glass, baari baari
    const w = it.words, i = Math.floor(t / 2) % w.length, cold = i === 0, fill = ease((t % 2) / .9);
    g.save(); g.beginPath(); g.moveTo(190, 80); g.lineTo(410, 80); g.lineTo(380, 370); g.lineTo(220, 370); g.closePath(); g.clip();
    g.fillStyle = C.drink; g.fillRect(150, 370 - 250 * fill, 300, 260);
    for (let n = 0; n < 9; n++) {
      const up = (t * 60 + n * 47) % 240;
      if (cold) pill(g, 215 + (n * 53) % 150, 150 + (n * 31) % 160 + Math.sin(t * 2 + n) * 8, 34, 34, '#fff', .55);
      else pill(g, 225 + (n * 41) % 145, 360 - up, 12, 12, '#fff', .8);
    }
    g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.moveTo(190, 80); g.lineTo(220, 370); g.lineTo(380, 370); g.lineTo(410, 80); g.stroke();
    txt(g, w[i], 300, 470, 70);
  },
  mix(g, t, it) {                                    // recipe bar ke hisse bharte hain
    const k = ease(t / 2), parts = [[.46, C.drink], [.24, C.accent], [.18, '#fff'], [.12, C.primary]];
    g.save(); g.beginPath(); pill(g, 50, 200, 500, 90, '#ffffff22'); g.clip();
    let x = 50; parts.forEach(([p, c]) => { g.fillStyle = c; g.fillRect(x, 200, 500 * p * k - 4, 90); x += 500 * p * k; });
    g.restore();
    const at = 50 + 150 * k + Math.sin(t * 1.5) * 90;
    g.strokeStyle = C.accent; g.lineWidth = 5; g.strokeRect(at, 185, 80, 120);
    txt(g, String(it.value), 300, 450, 90);
  },
  lens(g, t, it) {                                   // lehron par ghoomta magnifying glass
    const wave = (phase, color, zoom) => {
      g.strokeStyle = color; g.lineWidth = 5; g.beginPath();
      for (let x = 0; x <= 600; x += 6) g.lineTo(x, 250 + Math.sin(x / 48 + t * 2 + phase) * 65 * zoom);
      g.stroke();
    };
    const lines = z => { wave(0, '#fff', z); wave(Math.PI, C.drink, z); for (let x = 12; x < 600; x += 24) { const h = Math.sin(x / 48 + t * 2) * 65 * z; g.fillStyle = '#ffffff55'; g.fillRect(x, 250 - Math.abs(h), 3, Math.abs(h) * 2); } };
    lines(1);
    const cx = 300 + Math.sin(t * .9) * 170;
    g.save(); g.beginPath(); g.arc(cx, 250, 105, 0, TAU); g.fillStyle = C.ink; g.fill(); g.clip(); lines(1.45); g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(cx, 250, 105, 0, TAU); g.moveTo(cx + 74, 324); g.lineTo(cx + 135, 385); g.stroke();
    txt(g, String(it.value), 300, 500, 66);
  },
  letters(g, t, it) {                                // akshar ke beech shabd chamakta hai
    const w = it.words, word = w[Math.floor(t / 1.8) % w.length], abc = 'AEHIKMNORSTUVZ';
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      const start = Math.floor((9 - word.length) / 2), hit = r === 4 && c >= start && c < start + word.length;
      const seed = (r * 31 + c * 17 + Math.floor(t * 3 + (r + c) % 4)) % abc.length;
      if (hit) pill(g, 42 + c * 60 - 4, 62 + r * 58 - 4, 52, 52, C.accent);
      txt(g, hit ? word[c - start] : abc[seed], 64 + c * 60, 84 + r * 58, 34, hit ? C.ink : '#ffffff66');
    }
  },
  drops(g, t, it) {                                  // chhoti boond vs badi boond + lehrein
    const k = ease(t / 1.4);
    for (let n = 0; n < 3; n++) {
      const p = (t / 2.2 + n / 3) % 1;
      g.strokeStyle = C.accent; g.globalAlpha = (1 - p) * .7; g.lineWidth = 4; g.beginPath(); g.arc(415, 290, 90 + p * 110, 0, TAU); g.stroke(); g.globalAlpha = 1;
    }
    drop(g, 160, 290, 62, '#ffffff33'); drop(g, 415, 290, 50 + 55 * k, C.drink);
    txt(g, it.words[0], 160, 470, 38, '#ffffffaa', 700, 200); txt(g, it.words[1], 415, 470, 46, '#fff', 800, 260);
  },
  count(g, t, it) {                                  // dots ka ghera aur ginti
    const k = ease(t / 3);
    for (let r = 0; r < 19; r++) for (let c = 0; c < 19; c++) {
      const x = 48 + c * 28, y = 48 + r * 28, d = Math.hypot(x - 300, y - 300);
      if (d < 105) continue;
      const lit = d < 105 + k * 190;
      pill(g, x - 5, y - 5, 10, 10, lit ? '#fff' : C.drink, lit ? .9 : .3);
    }
    g.strokeStyle = C.accent; g.lineWidth = 5; g.beginPath(); g.arc(300, 300, 88, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.stroke();
    txt(g, String(Math.round((it.value || 100) * k)), 300, 300, 70, '#fff', 700, 150);
  }
};

const cards = items.map((it, i) => {
  const c = document.createElement('article'); c.className = 'fcard';
  const cv = document.createElement('canvas'); cv.width = cv.height = 600; cv.setAttribute('aria-hidden', 'true');
  const h = document.createElement('h3'), p = document.createElement('p'), tag = document.createElement('small');
  h.textContent = it.title; p.textContent = it.text; tag.textContent = it.tag;
  c.append(cv, h, p, tag); slider.append(c);
  c.onclick = () => { if (!swiped) go(i); };
  const pip = document.createElement('button'); pip.type = 'button'; pip.setAttribute('aria-label', it.title);
  pip.onclick = () => go(i); $('#pips').append(pip);
  return { el: c, g: cv.getContext('2d'), it, pip };
});
function draw(c, t) {
  c.g.clearRect(0, 0, 600, 600);
  (VISUALS[c.it.visual] || VISUALS.count)(c.g, t, c.it);
}
let active = 0, since = 0, raf = 0, seen = false;
function go(n) {
  const before = active;
  active = (n + N) % N;
  cards.forEach((c, i) => {
    let d = ((i - active) % N + N) % N; if (d > N / 2) d -= N;
    const far = Math.abs(d);
    c.el.style.setProperty('--d', d);
    c.el.classList.toggle('on', d === 0);
    c.el.style.opacity = far > 2 ? 0 : [1, .5, .28][far];
    c.el.style.visibility = far > 2 ? 'hidden' : 'visible';
    c.el.setAttribute('aria-hidden', d !== 0);
    c.pip.classList.toggle('on', d === 0);
    if (d !== 0) draw(c, 3.5);
  });
  if (before !== active || !since) since = performance.now();
  draw(cards[active], calm ? 3.5 : 0);
}
function loop(now) {
  if (!calm) draw(cards[active], Math.max(0, now - since) / 1000);
  raf = requestAnimationFrame(loop);
}
// sirf screen par dikhne par chalta hai, aur aate hi animation shuru se
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !seen) { seen = true; since = performance.now(); raf = requestAnimationFrame(loop); }
  else if (!e.isIntersecting && seen) { seen = false; cancelAnimationFrame(raf); }
}, { threshold: .25 }).observe($('#focus'));

$('#prev').onclick = () => go(active - 1);
$('#next').onclick = () => go(active + 1);
$('#focus').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(active - 1); if (e.key === 'ArrowRight') go(active + 1); });
let downX = null, swiped = false;                     // swipe / drag
slider.addEventListener('pointerdown', e => { downX = e.clientX; swiped = false; });
addEventListener('pointerup', e => {
  if (downX === null) return;
  const dx = e.clientX - downX; downX = null;
  if (Math.abs(dx) > 45) { swiped = true; go(active + (dx < 0 ? 1 : -1)); }
});
addEventListener('pointercancel', () => downX = null);
go(0);
})();
