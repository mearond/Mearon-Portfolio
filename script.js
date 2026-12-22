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

// Footer: a frieze of African motifs. Each panel is 96 by 96; the geometric bands between them are 48 wide.
const africa = 'M59.0 43.6Q58.8 43.8 58.6 44.5Q58.4 45.1 58.4 45.4Q58.4 45.7 58.8 45.9Q59.1 46.1 59.1 46.2Q59.1 46.3 59.0 46.6Q58.8 46.9 58.8 47.1Q58.9 47.3 58.8 47.5Q58.8 47.7 59.0 48.0Q59.2 48.4 59.4 48.9Q59.6 49.4 59.8 49.5Q60.0 49.6 60.0 49.9Q60.1 50.1 60.1 50.6Q60.1 51.1 60.2 51.5Q60.2 52.0 60.3 52.8Q60.3 53.6 60.4 53.9Q60.5 54.1 60.3 54.5Q60.1 54.9 59.9 55.3Q59.7 55.6 59.4 55.9Q59.1 56.2 58.7 56.4Q58.2 56.6 57.6 56.9Q57.0 57.1 56.4 57.7Q55.8 58.2 55.6 58.3Q55.4 58.4 55.0 58.8Q54.7 59.1 54.5 59.2Q54.3 59.3 54.3 59.7Q54.2 60.1 54.5 60.5Q54.7 60.9 54.8 61.2Q54.9 61.5 54.9 61.6Q54.9 61.8 55.0 61.8Q55.1 61.7 55.1 62.2Q55.1 62.7 55.0 63.0Q54.9 63.2 55.0 63.3Q55.1 63.4 55.0 63.6Q55.0 63.8 54.8 64.0Q54.6 64.2 54.2 64.3Q53.7 64.5 53.1 64.8Q52.5 65.1 52.3 65.3Q52.0 65.5 52.0 65.7Q52.1 65.9 52.3 66.0Q52.4 66.0 52.3 66.3Q52.3 66.5 52.1 66.8Q52.0 67.2 52.0 67.7Q51.9 68.1 51.8 68.3Q51.6 68.6 51.3 68.8Q50.9 69.1 50.8 69.2Q50.7 69.2 50.5 69.5Q50.3 69.7 50.1 70.0Q50.0 70.3 49.7 70.7Q49.4 71.0 48.8 71.5Q48.3 72.1 47.9 72.4Q47.5 72.7 47.1 73.0Q46.8 73.2 46.3 73.4Q45.7 73.6 45.5 73.6Q45.2 73.6 45.1 73.8Q45.0 73.9 44.7 73.8Q44.4 73.7 44.1 73.8Q43.9 73.9 43.3 73.8Q42.8 73.7 42.5 73.8Q42.2 73.9 42.0 73.8Q41.7 73.8 41.2 74.0Q40.7 74.2 40.3 74.3Q39.8 74.4 39.5 74.6Q39.2 74.8 39.0 74.8Q38.7 74.8 38.5 74.6Q38.3 74.4 38.1 74.4Q37.9 74.4 37.7 74.2Q37.5 73.9 37.5 74.0Q37.4 74.1 37.3 73.9Q37.3 73.8 37.3 73.5Q37.3 73.2 37.1 72.8Q37.0 72.5 37.1 72.4Q37.3 72.3 37.3 71.9Q37.3 71.5 37.0 71.0Q36.6 70.6 36.4 70.2Q36.1 69.7 36.1 69.7Q36.1 69.7 35.7 69.1Q35.3 68.4 35.0 68.0Q34.6 67.6 34.4 67.2Q34.2 66.8 34.0 66.3Q33.9 65.9 33.8 65.5Q33.7 65.1 33.5 64.3Q33.3 63.5 33.3 62.9Q33.3 62.3 33.3 62.0Q33.2 61.7 33.0 61.5Q32.8 61.3 32.5 60.9Q32.2 60.5 32.0 59.9Q31.7 59.2 31.6 58.9Q31.5 58.6 31.1 58.1Q30.6 57.6 30.6 57.2Q30.6 56.8 30.6 56.5Q30.5 56.2 30.6 55.7Q30.6 55.2 30.8 54.8Q31.0 54.3 31.0 54.1Q31.0 53.9 31.2 53.4Q31.4 52.9 31.5 52.7Q31.6 52.5 31.9 52.1Q32.2 51.8 32.4 51.6Q32.5 51.4 32.5 51.0Q32.6 50.6 32.6 50.3Q32.6 50.0 32.5 49.9Q32.3 49.7 32.1 49.4Q32.0 49.1 31.9 48.8Q31.8 48.4 31.8 48.3Q31.8 48.2 32.0 48.0Q32.1 47.8 32.0 47.3Q31.8 46.8 31.7 46.5Q31.6 46.1 31.4 45.8Q31.1 45.5 31.1 45.4Q31.2 45.3 31.1 45.1Q31.0 45.0 30.9 44.6Q30.8 44.2 30.4 43.7Q29.9 43.1 29.4 42.6Q28.9 42.1 28.5 41.7Q28.2 41.2 27.9 40.7Q27.6 40.2 27.6 40.0Q27.6 39.8 27.7 39.6Q27.8 39.5 28.0 39.1Q28.1 38.8 28.2 38.4Q28.3 38.0 28.2 37.9Q28.1 37.8 28.3 37.3Q28.4 36.7 28.5 36.3Q28.6 35.9 28.4 35.5Q28.2 35.2 27.9 35.1Q27.7 35.0 27.6 34.8Q27.5 34.6 27.4 34.5Q27.2 34.4 27.3 34.3Q27.3 34.1 26.8 34.3Q26.2 34.5 26.0 34.5Q25.8 34.4 25.6 34.5Q25.4 34.7 25.0 34.7Q24.6 34.6 24.3 34.3Q24.0 34.0 23.9 33.6Q23.7 33.3 23.4 33.0Q23.0 32.6 22.6 32.6Q22.2 32.6 21.8 32.6Q21.3 32.6 20.9 32.7Q20.4 32.7 20.0 32.8Q19.6 32.9 18.8 33.2Q18.0 33.5 17.7 33.7Q17.4 33.9 16.9 34.0Q16.5 34.2 16.1 34.0Q15.6 33.9 15.3 33.9Q15.1 33.9 14.8 33.8Q14.4 33.7 14.1 33.7Q13.7 33.7 13.1 33.8Q12.5 33.9 12.2 34.0Q11.8 34.2 11.3 34.4Q10.8 34.6 10.7 34.5Q10.6 34.5 10.4 34.5Q10.3 34.6 9.8 34.4Q9.3 34.1 8.8 33.7Q8.3 33.3 7.9 33.0Q7.4 32.7 7.1 32.4Q6.7 32.1 6.6 32.0Q6.5 32.0 6.1 31.8Q5.7 31.6 5.5 31.3Q5.2 31.0 5.1 30.8Q5.0 30.6 5.0 30.3Q4.9 29.9 4.7 29.6Q4.4 29.3 4.2 29.1Q4.0 28.9 3.9 28.8Q3.8 28.7 3.6 28.6Q3.5 28.5 3.5 28.3Q3.4 28.1 3.3 28.0Q3.2 27.9 3.1 27.8Q3.0 27.7 2.7 27.5Q2.4 27.3 2.2 27.3Q2.0 27.2 1.9 27.0Q1.7 26.9 1.7 26.8Q1.7 26.7 1.5 26.6Q1.4 26.5 1.4 26.4Q1.4 26.3 1.3 25.9Q1.2 25.5 1.3 25.3Q1.3 25.1 1.1 24.7Q0.9 24.3 0.7 24.1Q0.4 23.9 0.6 23.8Q0.8 23.7 1.1 23.4Q1.3 23.0 1.5 22.8Q1.6 22.5 1.6 22.2Q1.5 21.9 1.6 21.6Q1.8 21.4 1.9 20.9Q1.9 20.4 1.9 19.9Q1.8 19.4 1.8 19.1Q1.7 18.9 1.8 18.6Q1.8 18.4 1.6 18.1Q1.5 17.9 1.3 17.7Q1.0 17.5 1.0 17.3Q1.0 17.0 1.1 16.8Q1.1 16.6 1.3 16.5Q1.4 16.3 1.6 16.0Q1.8 15.7 1.8 15.6Q1.7 15.4 1.9 15.1Q2.1 14.7 2.4 14.3Q2.6 14.0 2.8 13.9Q3.0 13.8 3.1 13.5Q3.3 13.2 3.3 12.9Q3.3 12.7 3.5 12.4Q3.7 12.1 4.0 11.9Q4.3 11.7 4.7 11.1Q5.0 10.6 5.0 10.6Q5.0 10.6 5.3 10.4Q5.5 10.2 6.0 10.1Q6.5 10.1 6.9 9.8Q7.3 9.4 7.5 9.3Q7.8 9.1 8.3 8.7Q8.7 8.3 8.6 7.7Q8.4 7.0 8.6 6.5Q8.8 6.1 8.9 5.8Q8.9 5.6 9.3 5.3Q9.6 4.9 10.1 4.7Q10.6 4.4 11.0 4.2Q11.4 4.0 11.8 3.5Q12.1 2.9 12.3 2.6Q12.4 2.3 12.8 2.3Q13.2 2.3 13.5 2.5Q13.8 2.7 14.3 2.7Q14.8 2.7 15.3 2.8Q15.8 2.9 16.1 2.9Q16.3 2.9 16.8 2.6Q17.3 2.3 17.9 2.3Q18.4 2.2 18.7 2.0Q19.0 1.7 19.5 1.5Q20.0 1.4 20.9 1.3Q21.8 1.2 22.6 1.2Q23.5 1.2 23.8 1.3Q24.0 1.3 24.5 1.1Q25.0 0.9 25.6 0.9Q26.1 0.9 26.3 1.0Q26.5 1.1 26.9 1.1Q27.2 1.1 27.8 0.9Q28.3 0.7 28.6 0.8Q29.0 0.8 29.0 1.1Q29.0 1.3 29.4 1.1Q29.9 0.9 29.9 1.0Q29.9 1.1 29.6 1.4Q29.4 1.6 29.4 1.9Q29.4 2.1 29.6 2.3Q29.8 2.4 29.7 2.8Q29.6 3.3 29.3 3.5Q29.0 3.8 29.1 4.0Q29.2 4.3 29.4 4.3Q29.7 4.3 29.8 4.5Q29.9 4.8 30.1 4.9Q30.3 5.0 30.9 5.2Q31.5 5.3 31.8 5.3Q32.0 5.3 32.4 5.3Q32.8 5.4 33.5 5.7Q34.2 5.9 34.5 6.3Q34.7 6.8 35.2 6.9Q35.6 7.0 36.3 7.2Q37.0 7.4 37.5 7.7Q38.1 7.9 38.4 7.8Q38.6 7.7 38.9 7.5Q39.1 7.2 39.0 6.8Q38.9 6.4 39.0 6.2Q39.2 5.9 39.6 5.7Q40.0 5.4 40.4 5.3Q40.7 5.3 41.4 5.4Q42.1 5.5 42.3 5.8Q42.4 6.0 42.6 6.0Q42.8 6.0 43.0 6.0Q43.1 6.1 43.6 6.2Q44.1 6.3 44.3 6.4Q44.4 6.6 45.1 6.6Q45.8 6.6 46.3 6.8Q46.8 6.9 47.3 7.1Q47.8 7.2 48.0 7.3Q48.3 7.3 48.6 7.2Q49.0 7.0 49.3 6.8Q49.5 6.7 50.0 6.7Q50.4 6.6 50.8 6.7Q51.1 6.7 51.3 7.0Q51.4 7.3 51.5 7.1Q51.6 6.9 52.0 7.1Q52.4 7.2 52.8 7.2Q53.3 7.2 53.5 7.1Q53.8 7.0 54.0 7.8Q54.3 8.5 54.3 8.6Q54.4 8.7 54.3 8.9Q54.1 9.1 54.0 9.5Q53.9 9.9 53.8 10.2Q53.6 10.5 53.5 10.6Q53.4 10.6 53.3 10.4Q53.1 10.3 52.9 10.1Q52.6 9.8 52.3 9.1Q51.9 8.4 51.8 8.4Q51.8 8.5 52.0 9.0Q52.2 9.5 52.5 10.1Q52.8 10.6 53.2 11.4Q53.6 12.2 53.8 12.4Q54.0 12.7 54.1 13.0Q54.3 13.3 54.8 13.9Q55.2 14.5 55.1 14.6Q55.0 14.6 55.0 14.9Q55.1 15.3 55.7 15.8Q56.3 16.2 56.3 16.3Q56.4 16.4 56.6 16.9Q56.8 17.4 56.6 17.5Q56.5 17.6 56.6 18.1Q56.7 18.7 56.9 19.3Q57.1 19.9 57.3 20.0Q57.5 20.2 57.8 20.4Q58.0 20.5 58.3 21.1Q58.6 21.7 58.8 22.2Q58.9 22.7 59.2 22.9Q59.5 23.2 60.2 23.6Q60.9 24.1 61.1 24.4Q61.4 24.7 61.7 25.0Q62.0 25.3 62.1 25.5Q62.3 25.7 62.5 25.9Q62.8 26.0 63.0 26.1Q63.1 26.3 63.0 26.5Q63.0 26.7 62.8 26.9Q62.5 27.0 62.7 27.1Q62.9 27.3 63.0 27.4Q63.2 27.4 63.3 27.6Q63.4 27.9 63.6 28.1Q63.9 28.3 64.2 28.3Q64.4 28.3 64.9 28.1Q65.4 28.0 66.0 27.9Q66.5 27.9 67.0 27.8Q67.4 27.6 67.7 27.6Q67.9 27.5 68.1 27.4Q68.3 27.3 68.6 27.3Q68.9 27.3 69.1 27.3Q69.2 27.3 69.5 27.2Q69.7 27.1 70.0 27.1Q70.2 27.0 70.5 26.9Q70.7 26.7 70.9 26.7Q71.1 26.7 71.1 26.9Q71.1 27.0 71.0 27.3Q71.0 27.6 71.0 27.9Q71.0 28.1 70.9 28.3Q70.8 28.5 70.7 29.1Q70.5 29.6 70.3 30.1Q70.0 30.7 69.7 31.4Q69.4 32.0 69.0 32.8Q68.5 33.5 68.0 34.1Q67.6 34.7 67.0 35.4Q66.4 36.1 65.9 36.5Q65.4 36.9 64.6 37.4Q63.8 37.9 63.3 38.3Q62.9 38.7 62.3 39.4Q61.8 40.0 61.6 40.3Q61.5 40.5 61.4 40.6Q61.3 40.8 61.0 41.0Q60.6 41.2 60.5 41.4Q60.3 41.6 60.1 41.7Q59.9 41.7 59.8 42.0Q59.8 42.4 59.6 42.6Q59.5 42.8 59.4 43.1Q59.3 43.5 59.0 43.6ZM69.3 51.6Q69.5 51.8 69.6 52.0Q69.7 52.3 69.8 52.6Q70.0 52.9 70.1 53.5Q70.2 54.2 70.3 54.5Q70.4 54.7 70.3 55.0Q70.3 55.2 70.2 55.4Q70.1 55.5 69.9 55.2Q69.8 54.9 69.7 55.0Q69.6 55.2 69.7 55.5Q69.8 55.9 69.8 56.1Q69.7 56.4 69.6 56.5Q69.4 56.6 69.4 57.0Q69.4 57.5 69.2 58.1Q69.0 58.7 68.7 59.4Q68.4 60.1 68.1 61.0Q67.8 62.0 67.6 62.8Q67.4 63.5 67.2 64.0Q67.0 64.6 66.5 64.8Q66.1 64.9 65.7 65.1Q65.2 65.3 64.9 65.2Q64.6 65.1 64.2 64.9Q63.8 64.7 63.6 64.4Q63.5 64.1 63.5 63.6Q63.5 63.2 63.3 62.8Q63.1 62.4 63.0 62.0Q63.0 61.7 63.1 61.3Q63.2 60.9 63.5 60.8Q63.7 60.8 63.7 60.6Q63.7 60.4 64.0 60.0Q64.2 59.6 64.3 59.3Q64.3 59.0 64.2 58.8Q64.0 58.5 63.9 58.2Q63.8 57.9 63.8 57.4Q63.7 56.9 63.9 56.6Q64.1 56.3 64.2 56.0Q64.2 55.7 64.5 55.7Q64.7 55.6 65.0 55.5Q65.3 55.4 65.5 55.3Q65.7 55.2 66.0 55.2Q66.2 55.2 66.5 54.9Q66.7 54.6 67.2 54.3Q67.6 54.0 67.8 53.8Q67.9 53.5 67.8 53.3Q67.7 53.1 68.0 53.2Q68.2 53.2 68.5 52.9Q68.8 52.5 68.8 52.2Q68.8 51.9 68.9 51.6Q69.1 51.4 69.3 51.6Z';
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const ground = (c, w = 96) => `<rect width="${w + 0.5}" height="96" fill="${c}"/>`;
const kite = (x, y, w, h, c) => `<path d="M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z" fill="${c}"/>`;
const clay = '#A8452F', night = '#1A0A1B', skin = '#6B3A25', deep = '#4A2416';
const frieze = {
  // The continent, filled with bands of pattern
  map: () => ground(C.sun) + `<g transform="translate(13 10)"><clipPath id="af"><path d="${africa}"/></clipPath><g clip-path="url(#af)"><rect width="76" height="78" fill="${C.leaf}"/><path d="M0 14H76V24H0Z" fill="${C.coral}"/>${row(10, (i) => kite(4 + i * 8, 19, 3.4, 4, C.paper))}<path d="M0 33H76V46H0Z" fill="${night}"/><path d="M0 43${row(10, (i) => `L${4 + i * 8} 36L${8 + i * 8} 43`)}" fill="none" stroke="${C.sun}" stroke-width="2"/><path d="M0 54H76V62H0Z" fill="${C.petal}"/>${row(12, (i) => `<circle cx="${4 + i * 7}" cy="58" r="2" fill="${C.plum}"/>`)}</g></g>`,
  // Woman in a tall headwrap with hoop earrings and beaded collar
  woman: (a, b, c, hoop = C.sun) => ground(a) + `<path d="M10 96C14 78 32 74 48 74S82 78 86 96Z" fill="${b}"/><path d="M39 58H57V78Q48 86 39 78Z" fill="${deep}"/><ellipse cx="48" cy="50" rx="16" ry="20" fill="${skin}"/><path d="M29 42C22 16 38 3 54 5C76 7 78 28 67 42C56 33 41 33 29 42Z" fill="${c}"/><path d="M31 32C42 20 60 18 73 24M34 20C44 10 58 9 70 14" fill="none" stroke="${b}" stroke-width="3.500" stroke-linecap="round"/><path d="M66 14C76 4 88 8 84 18C80 26 70 24 66 14Z" fill="${c}"/><path d="M38 49Q42 52 45 49M51 49Q54 52 58 49" fill="none" stroke="${night}" stroke-width="1.800" stroke-linecap="round"/><path d="M48 50V57" stroke="${deep}" stroke-width="1.800" stroke-linecap="round"/><path d="M43 62Q48 60 53 62Q48 67 43 62Z" fill="${C.coral}"/><circle cx="30.500" cy="61" r="5" fill="none" stroke="${hoop}" stroke-width="2.400"/><circle cx="65.500" cy="61" r="5" fill="none" stroke="${hoop}" stroke-width="2.400"/><path d="M33 76Q48 90 63 76" fill="none" stroke="${C.sun}" stroke-width="4"/><path d="M28 80Q48 98 68 80" fill="none" stroke="${C.paper}" stroke-width="3.500" stroke-dasharray=".1 5" stroke-linecap="round"/>`,
  // Djembe drum with rope lacing
  drum: () => ground(C.leaf) + `<path d="M22 22H74C74 46 60 52 57 62L64 88H32L39 62C36 52 22 46 22 22Z" fill="${clay}"/><path d="M24 26L31 46L38 26L45 52L52 26L59 50L66 26L72 40" fill="none" stroke="${C.paper}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="48" cy="20" rx="28" ry="8" fill="${C.sun}"/><ellipse cx="48" cy="18.500" rx="24" ry="6" fill="${C.paper}"/><path d="M39 60H57" stroke="${C.sun}" stroke-width="5" stroke-linecap="round"/>${row(3, (i) => kite(39 + i * 9, 77, 3.6, 6, C.sun))}`,
  // Acacia at sunset
  acacia: () => ground(C.coral) + `<circle cx="52" cy="54" r="29" fill="${C.sun}"/><path d="M0 80Q48 70 96 80V96H0Z" fill="${night}"/><path d="M43 82C45 66 44 60 33 46L36 44C42 51 46 54 47 57C50 50 57 46 66 42L68 45C57 51 51 57 51 66L53 82Z" fill="${night}"/><path d="M8 44C12 34 26 36 32 32C40 24 56 26 62 30C72 28 88 34 90 43C74 47 60 43 49 46C36 48 20 48 8 44Z" fill="${night}"/>`,
  // Carved mask
  mask: () => ground(C.iris) + `<path d="M24 26C16 10 26 4 30 12C36 4 60 4 66 12C70 4 80 10 72 26Z" fill="${C.sun}"/><path d="M48 10C68 10 74 26 72 46C70 68 58 90 48 90S26 68 24 46C22 26 28 10 48 10Z" fill="${deep}"/><path d="M48 14V56" stroke="${C.coral}" stroke-width="5" stroke-linecap="round"/><path d="M30 41Q37 33 44 41Q37 47 30 41ZM52 41Q59 33 66 41Q59 47 52 41Z" fill="${C.paper}"/><path d="M33 41H41M55 41H63" stroke="${night}" stroke-width="2.600" stroke-linecap="round"/><path d="M29 32Q37 25 44 31M52 31Q59 25 67 32" fill="none" stroke="${C.sun}" stroke-width="2.600" stroke-linecap="round"/><path d="M42 57Q48 62 54 57L48 48Z" fill="${C.coral}"/><ellipse cx="48" cy="71" rx="8" ry="4.500" fill="${C.coral}"/><path d="M41 71H55" stroke="${night}" stroke-width="2"/>${row(3, (i) => `<circle cx="${31 + i * 1.8}" cy="${53 + i * 6}" r="1.900" fill="${C.paper}"/><circle cx="${65 - i * 1.8}" cy="${53 + i * 6}" r="1.900" fill="${C.paper}"/>`)}${row(3, (i) => `<path d="M${40 - i * 3} ${19 + i * 0.6}L${36 - i * 3} 24M${56 + i * 3} ${19 + i * 0.6}L${60 + i * 3} 24" stroke="${C.paper}" stroke-width="1.800" stroke-linecap="round"/>`)}`,
  // Painted clay pot
  pot: () => ground(C.petal) + `<path d="M36 10H60L56 24C78 32 84 48 78 64C72 80 60 88 48 88S24 80 18 64C12 48 18 32 40 24Z" fill="${clay}"/><clipPath id="po"><path d="M40 24C18 32 12 48 18 64C24 80 36 88 48 88S72 80 78 64C84 48 78 32 56 24Z"/></clipPath><g clip-path="url(#po)"><path d="M0 42H96V60H0Z" fill="${night}"/>${row(8, (i) => kite(6 + i * 12, 51, 5.4, 7, C.sun) + kite(6 + i * 12, 51, 2.2, 3, C.coral))}<path d="M0 72${row(12, (i) => `L${4 + i * 8} 65L${8 + i * 8} 72`)}" fill="none" stroke="${C.paper}" stroke-width="2.200"/><path d="M0 35H96" stroke="${C.paper}" stroke-width="2.600" stroke-dasharray=".1 6" stroke-linecap="round"/></g><path d="M34 10H62" stroke="${C.sun}" stroke-width="5" stroke-linecap="round"/>`,
};
const bands = [
  // Ndebele-style triangles
  () => ground(C.paper, 48) + row(3, (i) => `<path d="M0 ${i * 32}L24 ${i * 32 + 16}L0 ${i * 32 + 32}Z" fill="${C.leaf}"/><path d="M48 ${i * 32}L24 ${i * 32 + 16}L48 ${i * 32 + 32}Z" fill="${C.coral}"/><path d="M0 ${i * 32 + 8}L12 ${i * 32 + 16}L0 ${i * 32 + 24}Z" fill="${C.sun}"/><path d="M48 ${i * 32 + 8}L36 ${i * 32 + 16}L48 ${i * 32 + 24}Z" fill="${C.plum}"/>`),
  // Mudcloth lines
  () => ground(night, 48) + `<g fill="none" stroke="${C.paper}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">${row(3, (i) => `<path d="M7 ${10 + i * 32}L24 ${22 + i * 32}L41 ${10 + i * 32}M7 ${18 + i * 32}L24 ${30 + i * 32}L41 ${18 + i * 32}"/>`)}</g>${row(3, (i) => `<circle cx="24" cy="${10 + i * 32}" r="2.600" fill="${C.sun}"/>`)}`,
  // Diamonds within diamonds
  () => ground(C.plum, 48) + row(2, (i) => kite(24, 24 + i * 48, 24, 24, C.sun) + kite(24, 24 + i * 48, 17, 17, C.leaf) + kite(24, 24 + i * 48, 10, 10, C.petal) + kite(24, 24 + i * 48, 4.5, 4.5, C.coral)),
];
const panels = [frieze.map(), frieze.woman(C.leaf, C.petal, C.coral), frieze.drum(), frieze.acacia(), frieze.mask(), frieze.woman(C.sun, C.plum, C.leaf, C.coral), frieze.pot()];
// The drum sits on berry so it doesn't merge with its neighbour.
panels[2] = panels[2].replace(C.leaf, '#4B1D47');
let fx = 0;
const strip = panels.map((p, i) => { const s = `<g transform="translate(${fx})">${p}</g><g transform="translate(${fx + 96})">${bands[i % 3]()}</g>`; fx += 144; return s; }).join('');
const cloth = $('#cloth');
cloth.setAttribute('preserveAspectRatio', 'xMinYMid slice');
cloth.innerHTML = `<defs><g id="frieze">${strip}</g></defs>` + row(4, (i) => `<use href="#frieze" x="${i * fx}"/>`);
const fit = () => { const h = cloth.clientHeight; cloth.setAttribute('viewBox', `0 0 ${(cloth.clientWidth * 96) / h} 96`); };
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
