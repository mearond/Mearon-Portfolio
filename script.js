const C = { plum: '#2D0F2E', petal: '#F7C9D4', coral: '#F2583E', leaf: '#0D5C55', iris: '#B9A5F0', sun: '#FFC53A', paper: '#FCFAFD' };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero pattern tiles. They turn when tapped or hovered.
const tiles = [
  `<rect width="100" height="100" fill="${C.leaf}"/><path d="M0 100A100 100 0 0 1 100 0V100Z" fill="${C.petal}"/><path d="M50 100A50 50 0 0 1 100 50V100Z" fill="${C.coral}"/>`,
  `<rect width="100" height="100" fill="${C.sun}"/><path d="M0 0Q50 0 50 50Q0 50 0 0ZM100 0Q100 50 50 50Q50 0 100 0ZM100 100Q50 100 50 50Q100 50 100 100ZM0 100Q0 50 50 50Q50 100 0 100Z" fill="${C.plum}"/><circle cx="50" cy="50" r="12" fill="${C.coral}"/>`,
  `<rect width="100" height="100" fill="${C.iris}"/><path d="M50 0 100 50 50 100 0 50Z" fill="${C.plum}"/><path d="M50 27 73 50 50 73 27 50Z" fill="${C.sun}"/>`,
];
$$('[data-tile]').forEach((slot) => {
  slot.innerHTML = `<svg viewBox="0 0 100 100">${tiles[slot.dataset.tile]}</svg>`;
  slot.setAttribute('aria-hidden', 'true');
  let turn = 0;
  const spin = () => slot.style.setProperty('--turn', ++turn);
  slot.addEventListener('pointerenter', spin);
  slot.addEventListener('click', spin);
});

// Entrances: each element plays once, when it (or the group it belongs to) scrolls into view.
const groups = new Map();
const enter = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  groups.get(e.target).forEach((el) => {
    el.classList.add('seen');
    setTimeout(() => el.classList.add('done'), 1800);
  });
  enter.unobserve(e.target);
}), { rootMargin: '0px 0px -12% 0px' });
$$('.week > rect').forEach((r, i) => r.style.setProperty('--n', i));
$$('[data-in], .badges, .week').forEach((el) => {
  const watchFor = el.closest('.phones, .posters ul, .fan, .brand, .scene, .aqua figure') || (el.dataset.in === 'wipe' ? el.parentElement : el);
  groups.set(watchFor, [...(groups.get(watchFor) || []), el]);
});
groups.forEach((_, el) => enter.observe(el));

// Reading progress, and a light drift on the row of phones.
const phones = $$('.phones img');
const wide = matchMedia('(min-width: 721px)');
let queued = false;
function onScroll() {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
  if (calm) return;
  const box = $('.phones').getBoundingClientRect();
  const t = Math.max(-1, Math.min(1, (box.top + box.height / 2 - innerHeight / 2) / innerHeight));
  phones.forEach((p, i) => { p.style.translate = wide.matches ? `0 ${(t * (i % 2 ? 34 : -22)).toFixed(1)}px` : ''; });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// Screens tilt toward the pointer.
if (!calm && matchMedia('(hover: hover)').matches) $$('.tilt').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; });
});

// Button groups where one choice is active.
function wire(group, onPick) {
  group.hidden = false;
  group.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', group).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    onPick(b.dataset);
  });
}
const shot = $('#cadence');
const views = {
  en: ['images/cadence-dash-en.webp', shot.alt],
  am: ['images/cadence-dash-am.webp', 'Cadence dashboard in Amharic, with the Ethiopian calendar date shown first'],
};
wire($('.cadence .switch'), ({ lang }) => { [shot.src, shot.alt] = views[lang]; });
wire($('.room .switch'), ({ view }) => { $('.room').dataset.room = view; });
wire($('.era'), ({ era }) => { $('.brand').dataset.era = era; });
wire($('.dots'), ({ shoe }) => {
  const img = $('#shoe');
  img.src = `images/shoe-${shoe}.webp`;
  img.alt = `Sneaker post in ${shoe}`;
  if (!calm) img.animate([{ transform: 'scale(.94)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 350, easing: 'ease-out' });
});

// Posters open larger.
const zoom = $('#zoom');
$$('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
  $('img', zoom).src = b.dataset.zoom;
  $('img', zoom).alt = $('img', b).alt;
  zoom.showModal();
}));
zoom.addEventListener('click', () => zoom.close());

// Conference badges swing when touched.
$$('.badges li').forEach((li) => {
  const sway = () => { li.classList.remove('sway'); void li.offsetWidth; li.classList.add('sway'); };
  $('button', li).addEventListener('click', sway);
  li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && li.parentElement.classList.contains('done')) sway(); });
});

// Events: the round table.
const party = [C.coral, C.petal, C.sun, C.iris];
const ring = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n} 200 200)">${f(i)}</g>`).join('');
$('#seats').innerHTML = ring(12, (i) => `<rect x="174" y="14" width="52" height="46" rx="16" fill="${party[i % 4]}"/><circle cx="200" cy="44" r="15" fill="${C.plum}"/>`);
$('#places').innerHTML = ring(12, (i) => `<rect x="188" y="82" width="24" height="32" fill="${C.petal}"/><rect x="188" y="82" width="24" height="7" fill="${[C.coral, C.sun, C.iris, C.leaf][i % 4]}"/>`);
$('#flower').innerHTML = ring(8, (i) => `<ellipse cx="200" cy="172" rx="11" ry="20" fill="${i % 2 ? C.coral : C.petal}"/>`);

// Footer: African textile patterns carried along flowing bands. One wave is 720 wide and repeats.
const W = 720, H = 120, night = '#1A0A1B', berry = '#4B1D47';
const curve = (x) => 11 * Math.sin((x * 2 * Math.PI) / W);
const along = (y) => [-1, ...Array.from({ length: 41 }, (_, i) => i * 18), W + 1].map((x, i) => `${i ? 'L' : 'M'}${x} ${(y + curve(x)).toFixed(2)}`).join('');
const band = (y, w, color) => `<path d="${along(y)}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
// Repeats a motif n times along a band, turned to follow the curve.
const motif = (y, n, draw) => Array.from({ length: n }, (_, i) => {
  const x = ((i + 0.5) * W) / n;
  const turn = (Math.atan((11 * 2 * Math.PI) / W * Math.cos((x * 2 * Math.PI) / W)) * 180) / Math.PI;
  return `<g transform="translate(${x.toFixed(2)} ${(y + curve(x)).toFixed(2)}) rotate(${turn.toFixed(2)})">${draw(i)}</g>`;
}).join('');
const gem = (w, h, c) => `<path d="M0 ${-h}Q${w * 0.28} ${-h * 0.28} ${w} 0Q${w * 0.28} ${h * 0.28} 0 ${h}Q${-w * 0.28} ${h * 0.28} ${-w} 0Q${-w * 0.28} ${-h * 0.28} 0 ${-h}Z" fill="${c}"/>`;
const eye = (w, h, c) => `<path d="M${-w} 0Q0 ${-h * 1.9} ${w} 0Q0 ${h * 1.9} ${-w} 0Z" fill="${c}"/>`;
const wax = [
  band(16, 3, C.sun),
  motif(24, 60, () => `<circle r="1.900" fill="${C.petal}"/>`),
  band(38, 18, C.coral),
  motif(38, 24, (i) => (i % 2 ? `<circle r="3.200" fill="${C.sun}"/>` : eye(12, 6.5, C.paper) + eye(7, 3.8, berry))),
  band(49.5, 3, C.plum), band(63, 24, C.leaf),
  motif(63, 20, () => `<path d="M-18 7Q-9 -15 0 7Q9 -15 18 7" fill="none" stroke="${C.sun}" stroke-width="2.600" stroke-linecap="round"/><path d="M-9 8.500Q-9 3 -9 2.500M9 8.500Q9 3 9 2.500" stroke="${C.petal}" stroke-width="3" stroke-linecap="round"/><circle cy="-5.500" r="2.200" fill="${C.paper}"/>`),
  band(77, 4, C.sun), band(90, 22, C.iris),
  motif(90, 18, (i) => (i % 2 ? gem(13, 9, C.plum) + `<circle r="2.200" fill="${C.sun}"/>` : `<circle r="8" fill="${C.plum}"/><circle r="5.400" fill="${C.petal}"/><circle r="2.700" fill="${C.coral}"/>`)),
  band(102.5, 3, C.plum), band(122, 36, night),
  motif(112, 30, () => `<path d="M-7 -3.500Q0 6 7 -3.500" fill="none" stroke="${C.paper}" stroke-width="2.200" stroke-linecap="round"/><circle cy="-4" r="1.500" fill="${C.sun}"/>`),
].join('');
const cloth = $('#cloth');
cloth.setAttribute('preserveAspectRatio', 'xMinYMid slice');
cloth.innerHTML = `<defs><g id="wax">${wax}</g></defs>` + Array.from({ length: 6 }, (_, i) => `<use href="#wax" x="${i * W}"/>`).join('');
const fit = () => cloth.setAttribute('viewBox', `0 0 ${(cloth.clientWidth * H) / cloth.clientHeight} ${H}`);
fit();
addEventListener('resize', fit);

// Mark the current section in the menu.
const links = $$('.links a');
const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => {
    const on = a.hash === '#' + e.target.id;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}), { rootMargin: '-45% 0px -54% 0px' });
$$('main > section, #contact, .hero').forEach((s) => watch.observe(s));
