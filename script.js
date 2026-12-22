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

// Footer: a narrow strip of African textile motifs. Kente blocks, tibeb diamonds and mudcloth marks.
const kente = (x, a, b) => `<g transform="translate(${x})"><rect width="44" height="44" fill="${a}"/>${[4, 14, 24, 34].map((y) => `<rect y="${y}" width="44" height="6" fill="${b}"/>`).join('')}</g>`;
const tibeb = (x, a, b, c) => `<g transform="translate(${x})"><rect width="66" height="44" fill="${a}"/><path d="M27 4h12v6h7v6h7v12h-7v6h-7v6H27v-6h-7v-6h-7V16h7v-6h7z" fill="${b}"/><path d="M29 16h8v4h4v4h-4v4h-8v-4h-4v-4h4z" fill="${c}"/></g>`;
const mud = (x) => `<g transform="translate(${x})"><rect width="66" height="44" fill="#1A0A1B"/><path d="M5 38 19 8l14 30 14-30 14 30" fill="none" stroke="${C.paper}" stroke-width="3.500"/><path d="M19 24v12M47 24v12M33 6v12" stroke="${C.paper}" stroke-width="3.500"/></g>`;
$('#cloth').innerHTML = `<defs><pattern id="cl" width="484" height="44" patternUnits="userSpaceOnUse">${kente(0, C.sun, C.leaf) + tibeb(44, C.berry || '#4B1D47', C.petal, C.coral) + mud(110) + kente(176, C.coral, C.plum) + tibeb(220, C.leaf, C.sun, C.plum) + mud(286) + kente(352, C.iris, C.plum) + tibeb(396, C.petal, C.plum, C.sun)}<rect x="462" width="22" height="44" fill="${C.coral}"/><path d="M473 6l8 16-8 16-8-16z" fill="${C.sun}"/></pattern></defs><rect width="100%" height="44" fill="url(#cl)"/>`;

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
