const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const RED = rgb(css('--red')), LIGHT = rgb(css('--light')); // Six-digit hex colours in style.css.
const TOTAL = PTS.length / 3; // 2,977

// The notice opens on every visit.
const gate = $('#gate');
const start = () => document.body.classList.add('go');
if (gate) {
  gate.addEventListener('close', start);
  $('#enter').addEventListener('click', () => gate.close());
  gate.showModal();
} else start();

// Deterministic noise, so the lights keep the same paths between frames.
const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const dots = Array.from({ length: TOTAL }, (_, i) => ({
  x: PTS[i * 3] / (GRID[0] - 1), y: PTS[i * 3 + 1] / (GRID[1] - 1), v: PTS[i * 3 + 2] / 99,
  a: rnd(i, 1), b: rnd(i, 2), c: rnd(i, 3)
}));

function fit(cv) {
  const d = Math.min(devicePixelRatio || 1, CONFIG.maxPixelRatio), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  return [g, w, h];
}
// How far a tall section has scrolled, 0 to 1.
const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
// Also false when a section has been deleted from the page.
const near = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

const face = $('#face'), morning = $('#morning'), towers = $('#towers');
const title = $('h1'), stamp = $('.stamp'), line = $('.reveal-line');

function drawFace(time) {
  const p = prog(face), [g, w, h] = fit($('#c-face'));
  const H = Math.min(h * .86, w * 1.12), W = H * GRID[0] / GRID[1], cell = H / GRID[1];
  const ox = w > CONFIG.mobileWidth ? w * CONFIG.face.positionX - W / 2 : (w - W) / 2, oy = w > CONFIG.mobileWidth ? h * .07 : h * .1;
  const burn = clamp((p - CONFIG.face.burnStart) / (1 - CONFIG.face.burnStart));
  for (const d of dots) {
    // Lights leave from the top of the face downward.
    const t = ease(clamp((burn - d.y * .35 - d.a * .2) / .45));
    const breathe = calm ? 1 : 1 + .1 * Math.sin(time / 900 + d.x * 5 + d.y * 7);
    const x = ox + d.x * W + t * (d.b - .5) * w * CONFIG.face.scatter;
    const y = oy + d.y * H - t * (h * (.5 + d.c));
    const r = Math.max(.35, cell * .56 * Math.pow(d.v, .8) * breathe * (1 - t * .55));
    // Red while they are his face, white once they are free of it.
    g.fillStyle = `rgb(${RED.map((c, i) => Math.round(c + t * (LIGHT[i] - c)))})`;
    g.globalAlpha = (.25 + .75 * d.v) * (1 - clamp((t - .75) * 4));
    g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
  const out = clamp((p - .12) / .16);
  title.style.opacity = stamp.style.opacity = 1 - out;
  title.style.transform = `translateY(${-out * 60}px)`;
  line.style.opacity = clamp((p - .28) / .08) * (1 - clamp((p - .88) / .1));
}

const times = $$('#morning li'), bgs = $$('.bg'), clock = $('.clock');
const mins = times.map(li => { const [a, b] = li.dataset.t.split(':'); return a * 60 + +b; });
function drawMorning() {
  const f = prog(morning) * times.length, i = Math.min(times.length - 1, Math.floor(f));
  // Hold on each moment, then run the clock to the next.
  const k = i < times.length - 1 ? ease(clamp((f - i - .7) / .3)) : 0;
  const m = Math.round(mins[i] + k * ((mins[i + 1] ?? mins[i]) - mins[i]));
  clock.textContent = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  times.forEach((li, n) => li.classList.toggle('on', n === i && k < .15));
  bgs.forEach(b => { b.classList.toggle('on', b.dataset.s.split(' ').includes(String(i))); if (!calm) b.style.setProperty('--z', 1.02 + f * .025); });
}

function drawTowers(time) {
  const p = calm ? 1 : clamp(prog(towers) / CONFIG.towers.finishAt), [g, w, h] = fit($('#c-towers'));
  const wide = w > CONFIG.mobileWidth, tw = wide ? Math.min(w * .12, h * .17) : w * .2, gap = tw * .55;
  const left = wide ? w * .92 - tw * 2 - gap : (w - tw * 2 - gap) / 2;
  const top = h * .1, th = wide ? h * .84 : h * .5;
  const cols = CONFIG.towers.columns, rows = Math.ceil(TOTAL / 2 / cols);
  let lit = 0;
  for (let i = 0; i < TOTAL; i++) {
    const d = dots[i], side = i % 2, n = i >> 1, col = n % cols, row = Math.floor(n / cols);
    const t = ease(clamp((p - (row / rows) * .68 - d.a * .07) / .25));
    if (t >= 1) lit++;
    if (t <= 0) continue;
    const tx = left + side * (tw + gap) + col / (cols - 1) * tw, ty = top + th - row / (rows - 1) * th;
    const x = tx + (1 - t) * (d.b - .5) * w * .7, y = ty + (1 - t) * h * (.3 + d.c * .5);
    g.globalAlpha = t * (calm ? .9 : .72 + .28 * Math.sin(time / 1100 + d.c * 40));
    g.fillStyle = `rgb(${LIGHT})`;
    g.beginPath(); g.arc(x, y, wide ? 1.9 : 1.35, 0, 6.283); g.fill();
  }
  $('#n').textContent = lit.toLocaleString('en-US');
}

function frame(t) {
  if (near(face)) drawFace(t);
  if (near(morning)) drawMorning();
  if (near(towers)) drawTowers(t);
  if (!calm) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
if (calm) for (const e of ['scroll', 'resize']) addEventListener(e, () => requestAnimationFrame(frame), { passive: true });

// Optional low drone, generated in the browser. Off until the visitor turns it on.
let audio;
$('#sound')?.addEventListener('click', async e => {
  if (!audio) {
    audio = new AudioContext();
    const out = audio.createGain(); out.gain.value = CONFIG.sound.volume; out.connect(audio.destination);
    for (const f of CONFIG.sound.notes) { const o = audio.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const lp = audio.createBiquadFilter(); lp.frequency.value = 130; o.connect(lp).connect(out); o.start(); }
    await audio.resume();
  } else await (audio.state === 'running' ? audio.suspend() : audio.resume());
  const on = audio.state === 'running';
  e.target.textContent = on ? 'Sound on' : 'Sound off';
  e.target.setAttribute('aria-pressed', on);
});
