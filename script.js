const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Pattern tiles based on tibeb weaving, coiled baskets, adey abeba daisies and mudcloth.
const shapes = [
  (b, c, a) => step(50, 50, 15, b) + step(50, 50, 8, c) + step(50, 50, 3, a),
  (b, c) => daisy(50, 50, 48, b, c),
  (b, c, a) => woven(50, 50, 46, [b, c], a),
  (b, c) => `<path d="M0 34 25 9l25 25L75 9l25 25v18L75 27 50 52 25 27 0 52z" fill="${b}"/><path d="M0 82l25-25 25 25 25-25 25 25v18L75 75 50 100 25 75 0 100z" fill="${c}"/>`,
  (b, c) => times(4, (i) => gem(25 + (i % 2) * 50, 25 + (i >> 1) * 50, 24, b) + gem(25 + (i % 2) * 50, 25 + (i >> 1) * 50, 10, c)),
  (b, c) => `<path d="M0 100 50 0l50 100z" fill="${b}"/><path d="M25 100 50 50l25 50z" fill="${c}"/><circle cx="12" cy="16" r="7" fill="${c}"/><circle cx="88" cy="16" r="7" fill="${c}"/>`,
];
const tile = (n, a, b, c) => bg(C[a]) + shapes[n](C[b], C[c], C[a]);
const combos = [
  ['plum', 'petal', 'coral'], ['petal', 'leaf', 'coral'], ['leaf', 'sun', 'petal'], ['paper', 'plum', 'coral'],
  ['iris', 'plum', 'paper'], ['sage', 'plum', 'paper'], ['coral', 'plum', 'petal'], ['sky', 'leaf', 'coral'], ['plum', 'iris', 'sun'],
];
const pick = (n) => Math.floor(Math.random() * n);
function pattern(cols, rows, next = pick) {
  let out = '', last = -1;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    let s = next(shapes.length);
    if (s === last) s = (s + 1) % shapes.length;
    last = s;
    out += `<g transform="translate(${x * 100} ${y * 100})">${tile(s, ...combos[next(combos.length)])}</g>`;
  }
  return out;
}
// A fixed starting point, so the first pattern is the same for everyone.
let seed = 11;
const fixed = (n) => { seed = (seed * 16807) % 2147483647; return seed % n; };
$('#pattern').innerHTML = pattern(6, 4, fixed);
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
