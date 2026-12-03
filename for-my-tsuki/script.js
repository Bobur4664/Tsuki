/* For my Tsuki — behaviour
   - scales the fixed 1672x941 composition to any landscape window
   - envelope opening, replay, falling petals and golden sparks */

const DESIGN_W = 1672, DESIGN_H = 941, VELVET_TOP = 560;
const body = document.body;
const root = document.documentElement;
const openButton = document.getElementById('openLetter');
const intro = document.getElementById('intro');
const scene = document.getElementById('letterScene');
const replay = document.getElementById('replay');
const letterContent = document.getElementById('letterContent');
const stageQuery = window.matchMedia('(min-width:1100px) and (min-aspect-ratio:6/5)');

let opened = false, petalTimer = null, sparkTimer = null;
const timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

/* ---------- layout ---------- */
function fitLetter() {
  // shrink the letter text until it fits inside the paper (stage mode only)
  letterContent.style.removeProperty('--fs');
  if (!body.classList.contains('stage-mode')) return;
  let fs = 16.5;
  while (fs > 11 && letterContent.scrollHeight > letterContent.clientHeight + 1) {
    fs -= 0.25;
    letterContent.style.setProperty('--fs', fs + 'px');
  }
}
function layout() {
  const stageMode = stageQuery.matches;
  body.classList.toggle('stage-mode', stageMode);
  if (stageMode) {
    const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
    const top = (window.innerHeight - DESIGN_H * s) / 2;
    root.style.setProperty('--s', s.toFixed(4));
    root.style.setProperty('--vt', (top + VELVET_TOP * s).toFixed(1) + 'px');
  }
  fitLetter();
}
window.addEventListener('resize', layout);
layout();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

/* ---------- atmosphere ---------- */
function makePetal() {
  const el = document.createElement('span');
  const front = Math.random() < 0.22;
  el.className = 'petal-fall' + (front ? ' front' : '');
  const w = 9 + Math.random() * 11;
  el.style.left = `${Math.random() * 100}vw`;
  el.style.width = `${w}px`;
  el.style.height = `${w * 1.45}px`;
  el.style.opacity = front ? `${.3 + Math.random() * .3}` : `${.4 + Math.random() * .5}`;
  el.style.setProperty('--drift', `${-130 + Math.random() * 260}px`);
  const duration = 9 + Math.random() * 10;
  el.style.animationDuration = `${duration}s`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}
function makeSpark() {
  const el = document.createElement('span');
  el.className = 'spark-fall';
  el.style.left = `${Math.random() * 100}vw`;
  el.style.opacity = `${.3 + Math.random() * .7}`;
  el.style.setProperty('--drift', `${-50 + Math.random() * 100}px`);
  const duration = 5 + Math.random() * 7;
  el.style.animationDuration = `${duration}s`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}
function startAtmosphere() {
  if (petalTimer) return;
  for (let i = 0; i < 13; i++) later(makePetal, i * 240);
  for (let i = 0; i < 18; i++) later(makeSpark, i * 160);
  petalTimer = setInterval(makePetal, 900);
  sparkTimer = setInterval(makeSpark, 520);
}
function stopAtmosphere() {
  clearInterval(petalTimer); clearInterval(sparkTimer);
  petalTimer = sparkTimer = null;
  document.querySelectorAll('.petal-fall,.spark-fall,.burst').forEach(el => el.remove());
}

/* petals + sparks flying out of the envelope when it opens */
function burstFromEnvelope() {
  const r = openButton.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height * 0.45;
  for (let i = 0; i < 26; i++) {
    const el = document.createElement('span');
    const petal = i < 14;
    el.className = 'burst ' + (petal ? 'petal' : 'spark');
    if (petal) { const w = 10 + Math.random() * 12; el.style.width = w + 'px'; el.style.height = w * 1.4 + 'px'; }
    const a = Math.random() * Math.PI * 2, d = 110 + Math.random() * 260;
    el.style.left = cx + 'px'; el.style.top = cy + 'px';
    el.style.setProperty('--dx', Math.cos(a) * d + 'px');
    el.style.setProperty('--dy', Math.sin(a) * d * 0.8 - 60 + 'px');
    el.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
    el.style.setProperty('--dur', (1.1 + Math.random() * .9) + 's');
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }
}

/* ---------- open / replay ---------- */
function openLetter() {
  if (opened) return;
  opened = true;
  openButton.classList.add('opened');
  openButton.setAttribute('aria-label', 'Your letter is opening');
  later(burstFromEnvelope, 480);
  later(() => {
    intro.classList.add('hide');
    later(() => {
      intro.hidden = true;
      body.classList.add('opened');
      layout();
      scene.classList.add('show');
      scene.setAttribute('aria-hidden', 'false');
      startAtmosphere();
      window.scrollTo(0, 0);
    }, 650);
  }, 1000);
}
openButton.addEventListener('click', openLetter);

replay.addEventListener('click', () => {
  timers.forEach(clearTimeout); timers.length = 0;
  scene.classList.remove('show');
  scene.setAttribute('aria-hidden', 'true');
  stopAtmosphere();
  body.classList.remove('opened');
  later(() => {
    intro.hidden = false;
    // force reflow so the intro animates back in
    void intro.offsetWidth;
    intro.classList.remove('hide');
    openButton.classList.remove('opened');
    openButton.setAttribute('aria-label', 'Open your letter');
    opened = false;
    layout();
    window.scrollTo(0, 0);
  }, 400);
});
