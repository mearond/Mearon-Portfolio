// All illustrations and section dividers. Colors come from the site's palette.
const C = { plum: '#2D0F2E', petal: '#F6CFD8', coral: '#EE6A50', leaf: '#0D5C55', iris: '#BFAEEF', sun: '#F7BE4B', paper: '#FCFAFD', sage: '#86BB9F', sky: '#CFE8EE', clay: '#A8452F', skin: ['#5B2F1E', '#7A4329', '#96583A'] };
const bg = (c, w = 100, h = 100) => `<rect width="${w + 0.4}" height="${h + 0.4}" fill="${c}"/>`;
const at = (x, y, inner, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const spin = (n, x, y, f) => times(n, (i) => `<g transform="rotate(${(i * 360) / n} ${x} ${y})">${f(i)}</g>`);

// A coiled basket seen from above: rings of alternating colored stitches.
function woven(x, y, r, colors, base = C.paper, n = 12) {
  const rings = 5, w = r / (rings + 0.5);
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${base}"/>` + times(rings, (i) => {
    const q = r - w * (i + 0.5);
    return `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${w * 1.03}" pathLength="${n * 2}" stroke-dasharray="1 1" transform="rotate(${i * 180 / n * 0.5} ${x} ${y})"/>`;
  }) + `<circle cx="${x}" cy="${y}" r="${w * 0.55}" fill="${colors[0]}"/>`;
}
// Adey abeba, the yellow daisy that blooms at Ethiopian New Year.
const daisy = (x, y, r, petal = C.sun, eye = C.clay) => spin(8, x, y, () => `<ellipse cx="${x}" cy="${y - r * 0.6}" rx="${r * 0.21}" ry="${r * 0.42}" fill="${petal}"/>`) + `<circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="${eye}"/>`;
// A stepped diamond, the main figure in tibeb weaving.
const step = (x, y, u, c) => `<path fill="${c}" d="M${x - u / 2} ${y - 3 * u}h${u}v${u}h${u}v${u}h${u}v${u}${''}v${u}h${-u}v${u}h${-u}v${u}h${-u}v${-u}h${-u}v${-u}h${-u}v${-2 * u}h${u}v${-u}h${u}z"/>`;
const gem = (x, y, r, c) => `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" fill="${c}"/>`;
const jebena = (c = C.plum, trim = C.sun) => `<path d="M64 58 84 34l6 5-15 30z" fill="${c}"/><path d="M45 27Q20 32 32 60" fill="none" stroke="${c}" stroke-width="6"/><path d="M43 20h14l4 28H39z" fill="${c}"/><circle cx="50" cy="65" r="23" fill="${c}"/><path d="M36 84h28l4 7H32z" fill="${c}"/><path d="M45 12h10l3 9H42z" fill="${trim}"/><path d="M29 62l6-6 6 6 6-6 6 6 6-6 6 6 6-6" fill="none" stroke="${trim}" stroke-width="3"/>`;
const cup = (x, y, k = 1) => at(x, y, `<path d="M0 0h26q0 18-13 18T0 0z" fill="${C.paper}"/><path d="M1 5h24" stroke="${C.coral}" stroke-width="3"/><path d="M8 18h10v3H8z" fill="${C.paper}"/><ellipse cx="13" rx="13" ry="3" fill="#4A2416"/>`, k);
const mesob = () => `<path d="M50 10 84 42H16z" fill="${C.coral}"/><path d="M38 21h24l7 7H31z" fill="${C.paper}"/><circle cx="50" cy="10" r="5" fill="${C.sun}"/><path d="M12 42h76l-8 14H20z" fill="${C.leaf}"/><path d="M34 56h32l12 34H22z" fill="${C.sun}"/><path d="M31 65h38l3 9H28z" fill="${C.plum}"/>${times(5, (i) => gem(20 + i * 15, 49, 5, C.petal))}`;
const acacia = (c = C.plum) => `<path d="M47 100 49 62 28 40l3-3 19 17 18-19 3 3-17 24 2 38z" fill="${c}"/><ellipse cx="50" cy="32" rx="46" ry="11" fill="${c}"/><ellipse cx="32" cy="22" rx="27" ry="9" fill="${c}"/><ellipse cx="68" cy="20" rx="26" ry="9" fill="${c}"/>`;
const hut = (roof = C.sun, wall = C.clay) => `<path d="M18 52h64v40H18z" fill="${wall}"/><path d="M50 6 94 56H6z" fill="${roof}"/><path d="M50 6 66 24H34zM22 38h56l8 9H14z" fill="#0002"/><path d="M42 92V72a8 8 0 0 1 16 0v20z" fill="${C.plum}"/>`;
const woman = (skin, dress = C.paper) => `<circle cx="50" cy="38" r="31" fill="${C.plum}"/><path d="M12 100q4-28 38-28t38 28z" fill="${dress}"/><path d="M41 56h18v18q-9 10-18 0z" fill="${skin}"/><ellipse cx="50" cy="44" rx="16" ry="20" fill="${skin}"/><path d="M34 74l16 19 16-19" fill="none" stroke="${C.coral}" stroke-width="5"/><path d="M29 75l21 26 21-26" fill="none" stroke="${C.leaf}" stroke-width="3"/><circle cx="32" cy="56" r="5" fill="${C.sun}"/><circle cx="68" cy="56" r="5" fill="${C.sun}"/><path d="M45 54q5 4 10 0" stroke="${C.coral}" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M39 42q3 3 6 0M55 42q3 3 6 0" stroke="${C.plum}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
// One row of tibeb border, `w` wide and 20 high.
const border = (w, a, b, c) => `<rect width="${w}" height="20" fill="${a}"/>` + times(Math.ceil(w / 20), (i) => gem(i * 20 + 10, 10, 8, b) + gem(i * 20 + 10, 10, 3.5, c));

function guests(n, x, y, r, k) {
  const wear = [C.coral, C.paper, C.sun, C.iris, C.paper, C.petal];
  return spin(n, x, y, (i) => at(x, y - r, `<ellipse rx="27" ry="16" fill="${wear[i % 6]}"/>${wear[i % 6] === C.paper ? `<path d="M-19-9V9M19-9V9" stroke="${C.coral}" stroke-width="4"/>` : ''}<circle cy="2" r="13" fill="${C.skin[i % 3]}"/><circle cy="-2" r="${i % 3 ? 13 : 16}" fill="${C.plum}"/>${i % 3 === 1 ? `<circle cy="-15" r="7" fill="${C.plum}"/>` : ''}`, k));
}

const art = {
  web: () => bg(C.coral, 200, 200) + `<rect x="22" y="30" width="156" height="122" fill="${C.plum}"/><rect x="28" y="50" width="144" height="96" fill="${C.petal}"/><circle cx="36" cy="40" r="3.500" fill="${C.coral}"/><circle cx="47" cy="40" r="3.500" fill="${C.sun}"/><circle cx="58" cy="40" r="3.500" fill="${C.sage}"/><circle cx="124" cy="80" r="17" fill="${C.sun}"/><path d="M28 116l22-28h22l10 14 12-10h24l16 22 14-10h24v42H28z" fill="${C.iris}"/><path d="M28 124q60-18 144 2v20H28z" fill="${C.leaf}"/>` + at(36, 74, acacia(), 0.62) + at(126, 96, hut(), 0.38) + at(28, 134, `<svg width="144" height="12" viewBox="0 0 240 20">${border(240, C.plum, C.sun, C.coral)}</svg>`),
  flower: () => bg(C.leaf) + daisy(50, 50, 46, C.petal, C.coral) + [[8, 8], [92, 8], [8, 92], [92, 92]].map(([x, y]) => gem(x, y, 7, C.sun)).join(''),
  basket: () => bg(C.petal) + woven(50, 50, 46, [C.plum, C.coral, C.leaf]),
  weave: () => bg(C.iris) + step(50, 50, 15, C.plum) + step(50, 50, 8, C.sun) + step(50, 50, 3, C.plum) + [[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => step(x, y, 8, C.leaf)).join(''),
  pen: () => bg(C.iris, 100, 200) + at(0, 0, border(100, C.plum, C.petal, C.coral)) + at(0, 20, border(100, C.leaf, C.sun, C.plum)) + `<path d="M50 158 24 104l14-54h24l14 54z" fill="${C.plum}"/><path d="M50 158V100" stroke="${C.iris}" stroke-width="3"/><circle cx="50" cy="96" r="7" fill="${C.iris}"/>${step(50, 72, 3.2, C.sun)}`,
  speaker: () => bg(C.petal, 200, 100) + woven(196, 96, 46, [C.coral, C.iris, C.sun], C.petal, 14) + at(8, 6, woman(C.skin[1]), 0.95) + `<path d="M104 14h64v34h-46l-14 14V48h-4z" fill="${C.leaf}"/>${times(3, (i) => gem(118 + i * 18, 31, 7, C.sun) + gem(118 + i * 18, 31, 3, C.leaf))}`,
  coffee: () => bg(C.sage) + at(6, 2, jebena(), 0.78) + cup(66, 58, 1.1) + `<path d="M74 50q-5-6 0-11t0-11M85 50q-5-6 0-11t0-11" fill="none" stroke="${C.paper}" stroke-width="3" stroke-linecap="round"/>`,
  gathering: () => bg(C.leaf, 200, 200) + at(0, 0, border(200, C.plum, C.coral, C.sun)) + guests(8, 100, 104, 66, 0.78) + woven(100, 104, 46, [C.coral, C.plum, C.sun, C.iris], C.paper, 14),
  table: () => guests(12, 200, 200, 172, 1.12) + `<circle cx="200" cy="200" r="138" fill="${C.paper}"/>` + spin(12, 200, 200, (i) => `<rect x="187" y="70" width="26" height="30" fill="${[C.petal, C.iris, C.sky][i % 3]}"/><path d="M187 74h26" stroke="${C.coral}" stroke-width="5"/>`) + woven(200, 200, 88, [C.coral, C.plum, C.sun, C.leaf, C.iris], C.paper, 18),
  earrings: () => bg(C.plum) + [30, 70].map((x) => `<path d="M${x} 14v12" stroke="${C.sun}" stroke-width="3"/><circle cx="${x}" cy="12" r="4" fill="${C.sun}"/>${step(x, 46, 6, C.sun)}${step(x, 46, 2.5, C.plum)}<path d="M${x - 11} 60v14M${x} 66v16M${x + 11} 60v14" stroke="${C.sun}" stroke-width="2.500"/><circle cx="${x - 11}" cy="76" r="4" fill="${C.coral}"/><circle cx="${x}" cy="85" r="4" fill="${C.coral}"/><circle cx="${x + 11}" cy="76" r="4" fill="${C.coral}"/>`).join(''),
  portrait: () => bg(C.sage) + `<circle cx="50" cy="40" r="42" fill="#fff3"/>` + woman(C.skin[0]),
  jebena: () => bg(C.coral) + at(2, 3, jebena(C.plum, C.petal), 0.86) + cup(68, 68),
  journal: () => bg(C.leaf) + `<rect x="24" y="12" width="54" height="76" fill="${C.petal}"/><rect x="24" y="12" width="9" height="76" fill="${C.plum}"/>${step(56, 50, 5.5, C.coral)}${step(56, 50, 2.2, C.petal)}${[22, 78].map((y) => [42, 56, 70].map((x) => gem(x, y, 4.5, C.leaf)).join('')).join('')}`,
  lipstick: () => bg(C.iris) + `<path d="M40 48V26l20-13v35z" fill="${C.clay}"/><path d="M37 46h26v14H37z" fill="${C.plum}"/><path d="M33 60h34v32H33z" fill="${C.sun}"/>${times(3, (i) => gem(39 + i * 11, 76, 5, C.plum))}`,
  mesob: () => bg(C.sky) + at(4, 3, mesob(), 0.92),
  land: () => `<rect width="1600" height="420" fill="${C.paper}"/><circle cx="1090" cy="170" r="105" fill="${C.coral}"/><path d="M0 290l120-150h170l60 90 80-60h190l90 110 130-70 110-90h150l90 130 120-80h140l90 90 60-40v210H0z" fill="${C.iris}"/><path d="M0 330l200-90h160l130 80 200-60h230l120 60 220-90h170l170 90v110H0z" fill="${C.sage}"/><path d="M0 356q400-70 800-14t800-20v110H0z" fill="${C.leaf}"/>` + at(170, 150, acacia(), 2.1) + at(1240, 118, acacia(), 2.4) + at(560, 262, hut(), 1) + at(665, 284, hut(C.sun, C.coral), 0.75) + at(985, 272, hut(), 0.85) + `<path d="M0 392q500-48 900-8t700-14v52H0z" fill="${C.plum}"/>`,
};
document.querySelectorAll('[data-art]').forEach((el) => {
  el.innerHTML = art[el.dataset.art]();
  if (!el.hasAttribute('preserveAspectRatio')) el.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  if (!el.hasAttribute('role')) el.setAttribute('aria-hidden', 'true');
});

// Living room: woven baskets on the wall, a tibeb rug, a mesob and a coffee pot.
document.getElementById('furniture').innerHTML = [40, 176].map((x) => `<path d="M${x} 40h34v222h-34z" fill="${C.paper}"/>` + at(x, 226, `<svg width="34" height="22" viewBox="0 0 34 22">${border(40, C.coral, C.sun, C.leaf)}</svg>`)).join('') + `<path d="M30 34h190v8H30z" fill="${C.plum}"/>`
  + woven(312, 92, 40, [C.plum, C.coral, C.sun]) + woven(392, 70, 26, [C.leaf, C.sun]) + woven(442, 112, 34, [C.coral, C.iris, C.plum])
  + `<path d="M170 326h360l40 58H130z" fill="${C.clay}"/><path d="M182 334h336l26 42H156z" fill="${C.petal}"/>${times(7, (i) => `<g transform="translate(${190 + i * 53} 355) scale(1 .6)">${step(0, 0, 8, i % 2 ? C.leaf : C.plum)}${step(0, 0, 3, C.sun)}</g>`)}`
  + `<path d="M240 210a22 22 0 0 1 22-22h208a22 22 0 0 1 22 22v60H240z" fill="${C.leaf}"/><path d="M222 240a18 18 0 0 1 36 0v30h216v-30a18 18 0 0 1 36 0v84H222z" fill="#0A4A44"/><rect x="258" y="250" width="216" height="36" rx="8" fill="#137A70"/><path d="M236 324h10v16h-10zM486 324h10v16h-10z" fill="${C.plum}"/>`
  + [[296, -9, C.petal, C.coral], [438, 8, C.sun, C.plum]].map(([x, a, c, d]) => `<g transform="rotate(${a} ${x} 228)"><rect x="${x - 25}" y="203" width="50" height="50" rx="5" fill="${c}"/>${step(x, 228, 6, d)}${step(x, 228, 2.4, c)}</g>`).join('')
  + at(76, 226, mesob(), 1.3) + at(516, 236, `<path d="M4 90h76v10H4zM12 100h8v36h-8zM64 100h8v36h-8z" fill="${C.plum}"/>${jebena('#4A2416', C.sun)}`, 1);

// Section dividers. Each one repeats across the page at a fixed size.
const edges = {
  tibeb: [120, 112, () => bg(C.plum, 120, 112) + `<path d="M0 6h120" stroke="${C.coral}" stroke-width="4"/><path d="M0 106h120" stroke="${C.coral}" stroke-width="4"/><path d="M0 14h120M0 98h120" stroke="${C.sage}" stroke-width="3"/>` + step(60, 56, 11, C.petal) + step(60, 56, 6.5, C.leaf) + step(60, 56, 2.6, C.sun) + step(0, 56, 7, C.iris) + step(120, 56, 7, C.iris) + step(0, 56, 3, C.plum) + step(120, 56, 3, C.plum)],
  steps: [192, 72, (f, t) => `<path d="M0 72V54h24V36h24V18h24V0h48v18h24v18h24v18h24v18z" fill="${t}"/>` + step(96, 44, 6, '#0D5C55') + step(96, 44, 2.6, C.paper)],
  baskets: [130, 66, (f, t) => woven(65, 66, 62, [C.leaf, C.plum, C.coral], C.paper) ],
  waves: [160, 62, (f, t) => `<path d="M0 22q40-34 80 0t80 0v42H0z" fill="#1F7F93"/><path d="M0 40q40-26 80 0t80 0v24H0z" fill="${t}" transform="translate(0 2)"/><path d="M0 16q40-34 80 0t80 0" fill="none" stroke="#6FE0DA" stroke-width="3"/>`],
  coffee: [220, 120, (f, t) => `<rect y="60" width="220" height="61" fill="${t}"/><path d="M0 60q55-16 110 0t110 0" fill="none" stroke="#7A5230" stroke-width="6"/>` + [[30, 54, -40], [85, 56, 35], [140, 64, -145], [195, 62, 150]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q22-24 58 0Q22 24 0 0z" fill="#4FA080"/><path d="M4 0h44" stroke="#1D5A48" stroke-width="2"/></g>`).join('') + [[14, 66], [28, 74], [62, 48], [112, 72], [124, 60], [172, 70], [184, 56]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i % 3 ? '#D8452F' : '#E5B660'}"/>`).join('')],
  mudcloth: [96, 104, (f, t) => `<path d="M0 104 48 40 96 104z" fill="${t}"/><path d="M24 104 48 72l24 32z" fill="${f}"/><path d="M0 74 48 12 96 74M0 88 48 26 96 88" fill="none" stroke="${t}" stroke-width="4"/><circle cx="0" cy="34" r="5" fill="${t}"/><circle cx="96" cy="34" r="5" fill="${t}"/><path d="M-10 14H10M86 14h20" stroke="${t}" stroke-width="4"/>`],
  beads: [240, 138, (f, t) => {
    const line = (n, top, dip, r, cs) => times(n + 1, (i) => { const p = i / n; return `<circle cx="${p * 240}" cy="${top + dip * 4 * p * (1 - p)}" r="${r}" fill="${cs[i % cs.length]}"/>`; });
    return `<rect width="240" height="16" fill="${f}"/><rect y="12" width="240" height="8" fill="${C.plum}"/>` + line(20, 24, 26, 5, [C.leaf, C.sun]) + line(18, 26, 52, 6.5, [C.coral, C.plum, C.paper]) + line(16, 28, 78, 7.5, [C.iris, C.leaf]) + gem(120, 121, 15, C.sun) + gem(120, 121, 7, C.clay);
  }],
  ribbon: [160, 92, () => bg(C.leaf, 160, 92) + `<path d="M0 0h160v10H0zM0 82h160v10H0z" fill="${C.sun}"/><path d="M0 46 40 14l40 32 40-32 40 32-40 32-40-32-40 32z" fill="${C.petal}"/><path d="M12 46l28-22 28 22-28 22zM92 46l28-22 28 22-28 22z" fill="${C.plum}"/>` + gem(40, 46, 11, C.coral) + gem(120, 46, 11, C.iris)],
  fringe: [96, 124, (f) => `<rect width="96" height="20" fill="${f}"/>` + at(0, 16, `<rect width="96" height="34" fill="${C.paper}"/><path d="M0 4h96M0 30h96" stroke="${C.coral}" stroke-width="4"/>` + times(4, (i) => gem(12 + i * 24, 17, 9, C.plum) + gem(12 + i * 24, 17, 4, C.sun))) + times(4, (i) => `<g transform="translate(${12 + i * 24} 50)"><path d="M-9 0H9L0 18z" fill="${C.paper}"/><circle cy="20" r="5" fill="${C.coral}"/><path d="M-5 24H5L8 66H-8z" fill="${C.paper}"/><path d="M-2 28l-1 38M3 28l1 38" stroke="${C.iris}" stroke-width="1.500"/></g>`)],
  domes: [180, 96, (f, t) => `<path d="M0 96V76q90-96 180 0v20z" fill="${t}"/><path d="M0 70q90-96 180 0" fill="none" stroke="${C.petal}" stroke-width="7"/><path d="M0 54q90-96 180 0" fill="none" stroke="${C.sun}" stroke-width="5" stroke-dasharray="10 8"/><circle cx="0" cy="30" r="9" fill="${C.iris}"/><circle cx="180" cy="30" r="9" fill="${C.iris}"/>` + daisy(90, 68, 20, C.paper, C.plum)],
  daisies: [260, 150, (f, t) => `<rect y="130" width="260" height="21" fill="${t}"/>` + [[24, 66, 26], [70, 96, 18], [112, 42, 32], [160, 88, 22], [198, 58, 25], [238, 100, 17]].map(([x, y, r]) => `<path d="M${x} ${y}V132" stroke="${C.leaf}" stroke-width="5"/><path d="M${x} ${y + (132 - y) * 0.75}q14-2 18-15-16 0-18 15" fill="${C.leaf}"/>` + daisy(x, y, r, y % 4 ? C.sun : C.paper, C.plum)).join('')],
};
document.querySelectorAll('[data-edge]').forEach((el, i) => {
  const [w, h, draw] = edges[el.dataset.edge];
  const f = 'var(--from)', t = 'var(--to)';
  el.innerHTML = `<svg height="${h}"><defs><pattern id="edge${i}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${draw(f, t)}</pattern></defs><rect width="100%" height="100%" fill="${['beads', 'fringe'].includes(el.dataset.edge) ? t : f}"/><rect width="100%" height="100%" fill="url(#edge${i})"/></svg>`;
});
