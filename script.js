const C = { plum: '#2D0F2E', petal: '#F7C9D4', coral: '#F2583E', leaf: '#0D5C55', iris: '#B9A5F0', sun: '#FFC53A', paper: '#FCFAFD' };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Each shape is drawn in a 100 by 100 square: a = background, b = main color, c = detail color.
const shapes = [
  (b, c) => `<path d="M0 100A100 100 0 0 1 100 0V100Z" fill="${b}"/><path d="M50 100A50 50 0 0 1 100 50V100Z" fill="${c}"/>`,
  (b, c) => `<path d="M0 0H100A50 50 0 0 1 0 0ZM0 50H100A50 50 0 0 1 0 50Z" fill="${b}"/><circle cx="50" cy="16" r="9" fill="${c}"/>`,
  (b, c) => `<path d="M50 0 100 50 50 100 0 50Z" fill="${b}"/><path d="M50 27 73 50 50 73 27 50Z" fill="${c}"/>`,
  (b, c) => `<path d="M0 0Q50 0 50 50Q0 50 0 0ZM100 0Q100 50 50 50Q50 0 100 0ZM100 100Q50 100 50 50Q100 50 100 100ZM0 100Q0 50 50 50Q50 100 0 100Z" fill="${b}"/><circle cx="50" cy="50" r="12" fill="${c}"/>`,
  (b, c) => `<circle cx="50" cy="50" r="50" fill="${b}"/><circle cx="50" cy="50" r="30" fill="${c}"/><circle cx="50" cy="50" r="11" fill="${b}"/>`,
  (b, c) => `<path d="M0 0H100L0 100Z" fill="${b}"/><path d="M100 100H50L100 50Z" fill="${c}"/>`,
  (b, c) => `<path d="M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z" fill="${b}"/><circle cx="82" cy="18" r="11" fill="${c}"/><circle cx="18" cy="82" r="11" fill="${c}"/>`,
];
const tile = (n, a, b, c, turn = 0) =>
  `<g transform="rotate(${turn * 90} 50 50)"><rect width="100.4" height="100.4" fill="${C[a]}"/>${shapes[n](C[b], C[c])}</g>`;

// Hero: three pattern tiles between the illustrated ones.
[[0, 'leaf', 'petal', 'coral', 0], [3, 'sun', 'plum', 'coral', 0], [2, 'iris', 'plum', 'sun', 0]].forEach((t, i) => {
  const slot = $(`[data-tile="${i}"]`);
  slot.innerHTML = `<svg viewBox="0 0 100 100">${tile(...t)}</svg>`;
  slot.setAttribute('aria-hidden', 'true');
});

const combos = [
  ['plum', 'petal', 'coral'], ['petal', 'coral', 'plum'], ['coral', 'plum', 'petal'], ['leaf', 'petal', 'coral'],
  ['paper', 'leaf', 'coral'], ['petal', 'leaf', 'paper'], ['plum', 'iris', 'coral'], ['paper', 'plum', 'coral'],
  ['coral', 'paper', 'leaf'], ['leaf', 'iris', 'plum'], ['plum', 'coral', 'sun'],
];
const pick = (n) => Math.floor(Math.random() * n);
function pattern(cols, rows, next = pick) {
  let out = '', last = -1;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    let s = next(shapes.length);
    if (s === last) s = (s + 1) % shapes.length;
    last = s;
    out += `<g transform="translate(${x * 100} ${y * 100})">${tile(s, ...combos[next(combos.length)], next(4))}</g>`;
  }
  return out;
}
// A fixed starting point, so the first pattern is the same for everyone.
let seed = 11;
const fixed = (n) => { seed = (seed * 16807) % 2147483647; return seed % n; };
$('#pattern').innerHTML = pattern(6, 4, fixed);
$('#strip').innerHTML = pattern(16, 2, fixed);
$('#shuffle').onclick = () => { $('#pattern').innerHTML = pattern(6, 4); };

// Two-way switches.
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

// Events: bunting and the round table.
const party = [C.coral, C.petal, C.sun, C.iris];
$('#bunting').innerHTML = Array.from({ length: 20 }, (_, i) => {
  const at = (t) => 6 + 108 * t * (1 - t);
  const x = i * 60 + 8, y1 = at(x / 1200), y2 = at((x + 44) / 1200);
  return `<path d="M${x} ${y1}L${x + 44} ${y2}L${x + 22} ${(y1 + y2) / 2 + 50}Z" fill="${party[i % 4]}"/>`;
}).join('');
const ring = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n} 200 200)">${f(i)}</g>`).join('');
$('#seats').innerHTML = ring(12, (i) => `<rect x="174" y="14" width="52" height="46" rx="16" fill="${party[i % 4]}"/><circle cx="200" cy="44" r="15" fill="${C.plum}"/>`);
$('#places').innerHTML = ring(12, (i) => `<rect x="188" y="82" width="24" height="32" fill="${C.petal}"/><rect x="188" y="82" width="24" height="7" fill="${party[(i + 1) % 4] === C.petal ? C.leaf : party[(i + 1) % 4]}"/>`);
$('#flower').innerHTML = ring(8, (i) => `<ellipse cx="200" cy="172" rx="11" ry="20" fill="${i % 2 ? C.coral : C.petal}"/>`);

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
