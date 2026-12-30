/* LoveSeal Wrapped: the drawings. No words live here, so there is nothing to edit for content. */
window.ART = (() => {
const TAU = Math.PI * 2;
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const at = (cols, t) => { t = Math.min(.9999, Math.max(0, t)) * (cols.length - 1); const i = t | 0, a = hex(cols[i]), b = hex(cols[i + 1]); return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * (t - i)))})`; };

const IRIS = ['#0D0820', '#2B1BE0', '#2FA4FF', '#3FE08A', '#F4FF52', '#FF9A2B', '#FF3B52', '#7A1FC4'];
const FIRE = ['#6A12C8', '#FF2E63', '#FF8A1F', '#FFE94A', '#FFF7C2'];
const ICE = ['#1B0B6E', '#3B2BFF', '#54C8FF', '#D8F6FF', '#C9B8FF'];
const LIME = ['#0B3D2E', '#19A35B', '#8BF06A', '#F1FF6B'];
const STEEL = ['#4B4F58', '#9BA1AB', '#F7F9FB', '#7C828C', '#FFFFFF'];

/* smooth line through points [x, y] */
const curve = (pts, shut) => {
  const p = new Path2D(), n = pts.length, q = i => shut ? pts[(i + n) % n] : pts[Math.min(n - 1, Math.max(0, i))];
  p.moveTo(...pts[0]);
  for (let i = 0; i < (shut ? n : n - 1); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); }
  return p;
};
/* an iridescent tube: one line stroked many times, each thinner, nudged towards the light */
const tube = (g, pts, w, cols = IRIS, shut = false, lean = .2) => {
  const p = curve(pts, shut); g.save(); g.lineCap = g.lineJoin = 'round';
  for (let i = 0, n = 34; i < n; i++) { const t = i / (n - 1), k = -w * lean * t; g.save(); g.translate(k * .7, k); g.lineWidth = Math.max(.15, w * (1 - t * .96)); g.strokeStyle = at(cols, t); g.stroke(p); g.restore(); }
  g.restore();
};
const chrome = (g, pts, w, shut) => tube(g, pts, w, STEEL, shut, .16);
/* chunky pixel line */
const pixel = (g, pts, w, col, shut, cell = 1.15) => {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = w * 2 + 14, x0 = Math.floor((Math.min(...xs) - pad) / cell) * cell, y0 = Math.floor((Math.min(...ys) - pad) / cell) * cell;
  const W = Math.ceil((Math.max(...xs) + pad - x0) / cell), H = Math.ceil((Math.max(...ys) + pad - y0) / cell);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const k = c.getContext('2d', { willReadFrequently: true });
  k.scale(1 / cell, 1 / cell); k.translate(-x0, -y0); k.lineCap = k.lineJoin = 'round'; k.lineWidth = w; k.strokeStyle = col; k.stroke(curve(pts, shut));
  const d = k.getImageData(0, 0, W, H); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; k.putImageData(d, 0, 0);
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, x0, y0, W * cell, H * cell); g.restore();
};
const flower = (x, y, r, n = 7) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; o.push([x + Math.cos(a - .16) * r * .28, y + Math.sin(a - .16) * r * .28], [x + Math.cos(a - .2) * r * .86, y + Math.sin(a - .2) * r * .86], [x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a + .2) * r * .86, y + Math.sin(a + .2) * r * .86], [x + Math.cos(a + .16) * r * .28, y + Math.sin(a + .16) * r * .28]); } return o; };
const burst = (g, x, y, r, n, cols = ['#F6FF52', '#48E07F', '#FF8A1F', '#7414D8'], seed = 1) => {
  const f = g.createRadialGradient(x, y, 0, x, y, r); cols.forEach((c, i) => f.addColorStop(i / (cols.length - 1), c));
  g.fillStyle = f; g.beginPath();
  for (let i = 0; i <= n; i++) { const a = i / n * TAU, l = r * (.58 + .42 * Math.abs(Math.sin(i * 2.4 + seed))), b = a + TAU / n / 2; if (!i) g.moveTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    else g.quadraticCurveTo(x + Math.cos(a - TAU / n * .32) * r * .3, y + Math.sin(a - TAU / n * .32) * r * .3, x + Math.cos(a) * l, y + Math.sin(a) * l);
    if (i < n) g.quadraticCurveTo(x + Math.cos(a + TAU / n * .3) * r * .3, y + Math.sin(a + TAU / n * .3) * r * .3, x + Math.cos(b) * r * .24, y + Math.sin(b) * r * .24); }
  g.closePath(); g.fill();
};
const block = (g, x, y, w, h, cols, turn = .6) => {
  const cx = x + w / 2, cy = y + h / 2, l = Math.hypot(w, h) / 2, f = g.createLinearGradient(cx - Math.cos(turn) * l, cy - Math.sin(turn) * l, cx + Math.cos(turn) * l, cy + Math.sin(turn) * l);
  cols.forEach((c, i) => f.addColorStop(i / (cols.length - 1), c)); g.fillStyle = f; g.fillRect(x, y, w, h);
};
/* a gradient broken into pixels at its edge */
const mosaic = (g, x, y, w, h, cols, cell = 3, edge = 'b') => {
  for (let i = 0; i < w / cell; i++) for (let j = 0; j < h / cell; j++) {
    const u = i * cell / w, v = j * cell / h, d = edge === 'b' ? v : edge === 't' ? 1 - v : u, noise = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1;
    if (d > .45 && noise < (d - .45) * 1.9) continue;
    g.fillStyle = at(cols, (u + v) / 2 + (noise - .5) * .1); g.fillRect(x + i * cell, y + j * cell, cell + .06, cell + .06);
  }
};
const ball = (g, x, y, r, cols = STEEL) => { const f = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r); [...cols].reverse().forEach((c, i, a) => f.addColorStop(i / (a.length - 1), c)); g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const discs = (g, x, y, r, a, b, n = 13) => { for (let i = 0; i < n; i++) { const R = r * (1 - i / n), f = g.createLinearGradient(x - R, y - R, x + R, y + R); f.addColorStop(0, a); f.addColorStop(1, b); g.fillStyle = f; g.beginPath(); g.arc(x + i * r * .035, y + i * r * .03, R, 0, TAU); g.fill(); } };
const rings = (g, x, y, r, col, n = 5) => { g.save(); g.strokeStyle = col; g.lineWidth = r / n * .42; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x, y, r * (1 - i / n), 0, TAU); g.stroke(); } g.restore(); };
const EMBER = ['#2A0606', '#7A1512', '#D8382F', '#FF8A1F', '#FFD36B', '#FFF4D0'], SUNNY = ['#FFF4D0', '#FFD36B', '#FF8A1F', '#D8382F'];
const heartPts = (x, y, s, n = 24) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU; return [x + s * 16 * Math.sin(t) ** 3 / 16, y - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]; });

/* ---- each slide's collage. Coordinates: 100 wide, H tall. back = behind, front = nearer ---- */
const SCENES = {
  emberA: { back(g, H) { rings(g, 92, 26, 62, '#8C1D1A'); burst(g, 98, 10, 34, 16, SUNNY); mosaic(g, -4, H - 24, 30, 30, ['#F5B84D', '#FF8A1F', '#D8382F'], 3, 't'); },
    front(g, H) { tube(g, [[58, H + 6], [70, H - 6], [86, H - 2], [98, H - 14], [112, H - 8]], 7, EMBER); } },
  emberB: { back(g, H) { rings(g, 96, 18, 66, '#EBA338'); discs(g, 100, 6, 24, '#D8382F', '#7A1512'); block(g, -5, H - 12, 34, 20, ['#A52824', '#FF8A1F'], 0); },
    front(g, H) { tube(g, [[112, 34], [98, 28], [100, 42], [90, 48], [112, 60]], 6, EMBER); pixel(g, [[-4, H - 26], [5, H - 22], [2, H - 14], [12, H - 10]], 2.2, '#A52824'); } },
  emberD: { back(g, H) { rings(g, 92, 26, 62, '#8C1D1A'); burst(g, 98, 10, 34, 16, SUNNY); }, front(g, H) { tube(g, [[62, H + 6], [74, H - 4], [88, H], [98, H - 9], [112, H - 5]], 6, EMBER); } },
  emberC: { back(g, H) { rings(g, 90, 14, 64, '#331413'); block(g, 84, -5, 24, 26, ['#D8382F', '#FF8A1F', '#F5B84D'], 1.2); mosaic(g, 70, H - 18, 36, 24, ['#D8382F', '#FF8A1F', '#F5B84D'], 3, 't'); },
    front(g, H) { chrome(g, [[70, -4], [80, 8], [92, 4], [92, 18], [108, 24]], 3.2); } },
  hello: { back(g, H) { block(g, -5, -5, 34, 40, ['#FF3B8D', '#FF9A2B', '#F4FF52', '#54C8FF']); burst(g, 100, H * .44, 46, 16); mosaic(g, 62, H - 34, 42, 40, ['#7A1FC4', '#2B1BE0', '#2FA4FF', '#3FE08A'], 3, 't'); },
    front(g, H) { tube(g, [[-12, H * .62], [14, H * .5], [22, H * .68], [2, H * .82], [30, H * .94], [70, H * .88], [112, H + 6]], 13); pixel(g, [[62, -4], [74, 9], [90, 4], [96, 17], [84, 25], [104, 34]], 2.6, '#F4FF52'); chrome(g, [[4, 20], [20, 8], [31, 17], [18, 27], [-6, 26]], 2.6); ball(g, 88, H * .74, 4); } },
  numbers: { back(g, H) { discs(g, 98, 22, 42, '#8A2BE2', '#2A0660'); mosaic(g, -4, H - 46, 40, 52, ['#FF3B8D', '#FF8A1F', '#F4FF52'], 3, 't'); },
    front(g, H) { tube(g, [[112, 12], [84, 30], [100, 52], [78, 72], [108, 90]], 11); pixel(g, flower(4, H * .43, 17, 6), 2.2, '#7CFF6B', true); chrome(g, [[66, H + 6], [72, H - 14], [88, H - 8], [84, H - 24], [108, H - 30]], 2.8); } },
  persona: { back(g, H) { block(g, 66, -5, 40, 50, ['#3B2BFF', '#54C8FF', '#F4FF52', '#FF8A1F'], 1.2); burst(g, 0, H * .3, 30, 12, ['#FFF7C2', '#FF8A1F', '#FF2E63', '#6A12C8']); },
    front(g, H) { tube(g, [[-10, H * .5], [10, H * .42], [6, H * .6], [-12, H * .66]], 10, FIRE); pixel(g, [[104, H * .36], [90, H * .4], [97, H * .47], [86, H * .53], [106, H * .59]], 2.4, '#3B2BFF'); chrome(g, [[-6, 12], [8, 5], [16, 14], [4, 22], [-8, 20]], 2.4); } },
  sayings: { back(g, H) { block(g, 70, -5, 36, 30, ['#FF2E63', '#7A1FC4', '#2B1BE0']); discs(g, 4, H + 2, 26, '#FF8A1F', '#E0112B'); },
    front(g, H) { chrome(g, [[60, 10], [70, 0], [82, 6], [78, 18], [92, 24], [106, 14]], 3.4); pixel(g, [[104, H * .5], [94, H * .46], [97, H * .55], [90, H * .6], [105, H * .64]], 2.2, '#E0112B'); chrome(g, [[70, H + 4], [66, H - 9], [78, H - 14], [86, H - 4], [98, H - 12], [108, H - 6]], 3.2); } },
  calendar: { back(g, H) { mosaic(g, 58, -4, 46, 36, ['#FF9A2B', '#FF3B8D', '#7A1FC4', '#2B1BE0'], 3, 'b'); block(g, -5, H - 20, 40, 26, ['#3FE08A', '#54C8FF', '#3B2BFF']); },
    front(g, H) { tube(g, [[108, 6], [90, 16], [98, 32], [84, 40], [110, 54]], 8, FIRE); pixel(g, [[-4, 62], [7, 56], [12, 66], [3, 74], [-4, 72]], 2.2, '#3B2BFF'); } },
  songs: { back(g, H) { burst(g, 84, 34, 62, 22, ['#FFF7C2', '#F4FF52', '#FF8A1F', '#FF2E63']); block(g, -5, H - 16, 50, 24, ['#7A1FC4', '#FF3B8D', '#FF9A2B'], 0); },
    front(g, H) { tube(g, [[-10, H - 13], [8, H - 9], [22, H - 1], [50, H + 6]], 9); } },
  where: { back(g, H) { discs(g, 96, 8, 40, '#FF9A2B', '#FF3B8D'); mosaic(g, -4, H - 30, 34, 36, ['#7A1FC4', '#2B1BE0', '#2FA4FF', '#3FE08A'], 3, 't'); },
    front(g, H) { tube(g, [[112, 20], [92, 26], [98, 44], [84, 56], [112, 66]], 9); } },
  word: { back(g, H) { block(g, 72, -5, 34, 34, ['#7A1FC4', '#FF3B8D', '#FF9A2B', '#F4FF52'], 1.2); burst(g, 100, 34, 28, 14, ['#FFF7C2', '#F4FF52', '#FF8A1F', '#FF2E63']); },
    front(g, H) { pixel(g, [[-4, H - 24], [6, H - 30], [12, H - 18], [2, H - 10], [16, H - 3]], 2.4, '#F4FF52'); chrome(g, [[74, -4], [82, 9], [94, 5], [92, 20], [108, 24]], 3); } },
  without: { back(g, H) { burst(g, 98, 12, 44, 18, ['#FFFFFF', '#F4FF52', '#FF8FC2', '#7A1FC4']); mosaic(g, 66, H - 34, 40, 40, ['#54C8FF', '#3FE08A', '#F4FF52'], 3, 't'); },
    front(g, H) { tube(g, [[-10, H - 30], [14, H - 24], [34, H - 34], [62, H - 20], [84, H - 28], [112, H - 14]], 9); } },
  teams: { back(g, H) { burst(g, 92, 22, 34, 16); }, front(g, H) { tube(g, [[60, -8], [74, 8], [90, 6], [92, 24], [112, 32]], 9); } },
  bloopers: { back(g, H) { block(g, -5, -5, 30, 24, ['#2B1BE0', '#54C8FF', '#3FE08A']); burst(g, 98, 4, 34, 14); },
    front(g, H) { pixel(g, [[104, H * .56], [94, H * .6], [98, H * .67], [88, H * .71], [104, H * .76]], 2.4, '#3B0A72'); } },
  yours: { back(g, H) { discs(g, 88, 36, 40, '#FF9A2B', '#FF3B8D'); },
    front(g, H) { tube(g, [[40, H + 8], [54, H - 5], [72, H - 2], [86, H - 9], [112, H - 4]], 7); } },
  closer: { back() {}, front(g, H) { tube(g, [[-12, H * .3], [10, H * .22], [6, H * .1], [30, 4], [60, -6]], 11); pixel(g, [[104, 22], [90, 30], [98, 40], [86, 48], [106, 56]], 2.4, '#F4FF52'); tube(g, [[70, H + 8], [84, H - 8], [100, H - 4], [112, H - 22]], 10, FIRE); } },
  cta: { back(g, H) { rings(g, 50, H * .5, 74, '#FF9CC4', 6); block(g, 74, -5, 32, 22, ['#FF8A1F', '#FF3B8D', '#7A1FC4'], 1.3); mosaic(g, -4, H - 20, 30, 26, ['#F4FF52', '#FF9A2B', '#FF3B8D'], 3, 't'); },
    front(g, H) { tube(g, heartPts(93, 13, 9), 4.4, IRIS, true); pixel(g, heartPts(5, H * .36, 7), 1.8, '#E0112B', true); tube(g, heartPts(97, H * .68, 6), 3, FIRE, true); } },
  loved: { back(g, H) { block(g, 80, -5, 26, 18, ['#FF3B8D', '#FF9A2B', '#F4FF52'], 1.2); mosaic(g, 66, H - 16, 40, 22, ['#FF3B8D', '#FF8A1F', '#F4FF52'], 3, 't'); },
    front(g, H) { tube(g, heartPts(94, 13, 10), 5, IRIS, true); tube(g, [[-10, H - 4], [10, H - 8], [30, H + 6]], 7, FIRE); } }
};

/* ---- persona portraits, 300 by 300 ---- */
const gr = (id, cols, turn = 90) => `<linearGradient id="${id}" gradientTransform="rotate(${turn} .5 .5)">${cols.map((c, i) => `<stop offset="${i / (cols.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const DEFS = gr('skin', ['#C9703F', '#8A3F22', '#5A1F1C'], 60) + gr('skin2', ['#E08A4A', '#93431F'], 90) + gr('sun', ['#FFF36B', '#FF9A2B', '#FF2E63']) + gr('vio', ['#8D3BFF', '#2B1BE0', '#14063F']) + gr('ice', ['#E9FBFF', '#54C8FF', '#3B2BFF']) + gr('hot', ['#FF9A2B', '#FF2E63', '#7A1FC4'], 60) + gr('lime', ['#F4FF52', '#3FE08A', '#0E7A5A']) + gr('nite', ['#1B0B4E', '#5A17B8', '#FF3B8D']) + gr('ink', ['#2C1450', '#0F0620']) + gr('met', ['#FFFFFF', '#9BA1AB', '#F7F9FB', '#5B6069'], 60);
const poly = (cx, cy, n, r0, r1, off = 0) => Array.from({ length: n * 2 }, (_, i) => { const a = i / n / 2 * TAU + off, r = i % 2 ? r0 : r1; return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`; }).join(' ');
const rays = (cx, cy, n, r, fill) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, b = a + TAU / n / 2; return `<path d="M${cx} ${cy}L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}L${cx + Math.cos(b) * r} ${cy + Math.sin(b) * r}Z" fill="${fill}"/>`; }).join('');
const limb = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand = (x, y, turn, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip} 1)" fill="none" stroke="#C9703F" stroke-linecap="round"><path d="M-9 -6L-14 -34M-2 -8L-4 -42M6 -8L7 -40M13 -5L17 -31" stroke-width="8.5"/><path d="M-10 6L-25 -10" stroke-width="9"/><circle cx="1" cy="2" r="16" fill="#C9703F" stroke="none"/><path d="M-8 4q9 8 18 0" stroke="#7A3520" stroke-width="2.4"/></g>`;
const curls = (cx, cy, r, n, c) => Array.from({ length: n }, (_, i) => { const a = Math.PI + i / (n - 1) * Math.PI; return `<circle cx="${cx + Math.cos(a) * r}" cy="${cy + Math.sin(a) * r}" r="${r * .36}" fill="${c}"/>`; }).join('') + `<circle cx="${cx}" cy="${cy}" r="${r * 1.02}" fill="${c}"/>`;
const POSTERS = {
  worship: `<rect width="300" height="300" fill="url(#hot)"/><g opacity=".9">${rays(150, 128, 18, 300, 'url(#sun)')}</g><circle cx="150" cy="122" r="88" fill="#FFF36B"/><circle cx="150" cy="122" r="74" fill="url(#sun)"/>
    ${limb('M92 262Q38 214 46 122', 32, 'url(#vio)')}${limb('M208 262Q262 214 254 122', 32, 'url(#vio)')}${limb('M46 128L46 108', 19, '#A8542F')}${limb('M254 128L254 108', 19, '#A8542F')}${hand(46, 88, -10, -1)}${hand(254, 88, 10)}
    <path d="M70 300Q74 222 124 214L176 214Q226 222 230 300Z" fill="url(#vio)"/><path d="M126 214L150 262L174 214Z" fill="#F4FF52"/><rect x="134" y="184" width="32" height="42" rx="14" fill="#7A3520"/>
    <g transform="rotate(-7 150 150)">${curls(150, 118, 50, 9, 'url(#ink)')}<ellipse cx="150" cy="144" rx="41" ry="49" fill="url(#skin)"/><path d="M121 140q11 10 22 0M157 140q11 10 22 0" fill="none" stroke="#1C0A1E" stroke-width="4.5" stroke-linecap="round"/><path d="M119 124q12 -9 24 -3M157 121q12 -6 24 3" fill="none" stroke="#1C0A1E" stroke-width="4" stroke-linecap="round"/><path d="M150 144q-7 12 1 15" fill="none" stroke="#5A1F1C" stroke-width="3.5" stroke-linecap="round"/><path d="M130 168q20 24 40 0Z" fill="#2A0A18"/><path d="M134 169h32l-4 5h-24Z" fill="#fff"/><path d="M185 148q7 11 0 15q-7 -4 0 -15Z" fill="#54C8FF"/></g>`,
  runner: `<rect width="300" height="300" fill="url(#ice)"/><path d="M0 236L300 214V300H0Z" fill="url(#ink)"/><path d="M0 250L300 228" stroke="#F4FF52" stroke-width="5" stroke-dasharray="26 18"/>
    <g fill="none" stroke-linecap="round" stroke-width="9"><path d="M8 122H92" stroke="#fff"/><path d="M-6 150H66" stroke="#F4FF52"/><path d="M12 178H82" stroke="#FF3B8D"/></g>
    <circle cx="238" cy="66" r="54" fill="#14063F"/><circle cx="238" cy="66" r="47" fill="#fff"/><g stroke="#14063F" stroke-width="4" stroke-linecap="round"><path d="M238 26v6M238 100v6M198 66h6M272 66h6"/></g><path d="M238 66L221 89" stroke="#14063F" stroke-width="8" stroke-linecap="round"/><path d="M238 66L232 100" stroke="#FF2E63" stroke-width="5" stroke-linecap="round"/><circle cx="238" cy="66" r="6" fill="#14063F"/>
    ${limb('M142 188L96 210L62 192', 25, '#2B1BE0')}<path d="M70 172L50 214Q36 208 40 192L52 166Z" fill="url(#hot)"/>
    ${limb('M158 126L118 134L104 166', 17, '#8A3F22')}
    <path d="M150 102Q186 98 192 122L172 196Q148 206 130 188Z" fill="url(#lime)"/>
    ${limb('M156 190L200 200L196 244', 27, '#3B2BFF')}<path d="M182 240H210Q236 246 238 260H182Z" fill="url(#hot)"/><path d="M182 260H238V267H182Z" fill="#fff"/>
    ${limb('M178 124L206 156L240 142', 18, '#C9703F')}<rect x="232" y="116" width="30" height="38" rx="3" transform="rotate(16 247 135)" fill="#14063F"/><path d="M247 122v24M239 130h16" transform="rotate(16 247 135)" stroke="#F4FF52" stroke-width="4"/>
    <path d="M176 106Q146 112 116 96L122 114Q150 126 178 116Z" fill="#FF2E63"/>
    ${curls(192, 62, 29, 8, 'url(#ink)')}<ellipse cx="197" cy="76" rx="26" ry="30" fill="url(#skin)"/><circle cx="195" cy="71" r="4.2" fill="#fff"/><circle cx="214" cy="71" r="4.2" fill="#fff"/><circle cx="196.500" cy="71" r="2.4"/><circle cx="215.500" cy="71" r="2.4"/><ellipse cx="207" cy="90" rx="6" ry="8" fill="#2A0A18"/><path d="M168 52q-10 14 0 18q10 -4 0 -18ZM154 74q-7 10 0 13q7 -3 0 -13Z" fill="#fff"/>`,
  ghost: `<rect width="300" height="300" fill="#0F0620"/><rect y="0" width="300" height="300" fill="url(#nite)" opacity=".75"/>
    ${[[14, 24, 'hot'], [110, 14, 'lime'], [206, 24, 'ice']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="80" height="54" rx="5" fill="#0F0620"/><rect x="${x + 5}" y="${y + 5}" width="70" height="44" rx="2" fill="url(#${f})"/>`).join('')}<path d="M120 42h10l6 -14l9 28l8 -20l5 6h22" fill="none" stroke="#0F0620" stroke-width="4" stroke-linejoin="round"/><circle cx="54" cy="46" r="8" fill="#0F0620"/><path d="M36 72q18 -30 36 0Z" fill="#0F0620"/><path d="M238 40l20 11l-20 11Z" fill="#0F0620"/>
    <path d="M76 258V164a74 74 0 0 1 148 0v94Z" fill="url(#ice)"/><path d="M92 258V166a58 58 0 0 1 60 -58Q104 128 112 258Z" fill="#fff" opacity=".75"/>
    <path d="M80 156a70 70 0 0 1 140 0" fill="none" stroke="#0F0620" stroke-width="13"/><path d="M80 154a70 70 0 0 1 140 0" fill="none" stroke="url(#met)" stroke-width="5"/><rect x="58" y="142" width="32" height="58" rx="15" fill="url(#hot)"/><rect x="210" y="142" width="32" height="58" rx="15" fill="url(#hot)"/>
    <ellipse cx="126" cy="164" rx="11" ry="15" fill="#0F0620"/><ellipse cx="174" cy="164" rx="11" ry="15" fill="#0F0620"/><circle cx="130" cy="158" r="4" fill="#fff"/><circle cx="178" cy="158" r="4" fill="#fff"/><path d="M138 188q12 11 24 0" fill="none" stroke="#0F0620" stroke-width="5" stroke-linecap="round"/><ellipse cx="106" cy="184" rx="9" ry="5" fill="#FF3B8D" opacity=".6"/><ellipse cx="194" cy="184" rx="9" ry="5" fill="#FF3B8D" opacity=".6"/>
    <path d="M0 236L22 218H278L300 236V300H0Z" fill="#241046"/><path d="M0 236H300V242H0Z" fill="#8D3BFF"/>${Array.from({ length: 9 }, (_, i) => { const x = 26 + i * 31, y = 256 + (i * 37 % 22); return `<path d="M${x} 252V292" stroke="#0F0620" stroke-width="5" stroke-linecap="round"/><rect x="${x - 8}" y="${y}" width="16" height="10" rx="2" fill="${['#F4FF52', '#FF3B8D', '#54C8FF'][i % 3]}"/><circle cx="${x}" cy="229" r="4" fill="${['#3FE08A', '#FF9A2B', '#3FE08A'][i % 3]}"/>`; }).join('')}
    <ellipse cx="92" cy="246" rx="17" ry="13" fill="#E9FBFF"/><ellipse cx="208" cy="246" rx="17" ry="13" fill="#E9FBFF"/>`,
  smile: `<rect width="300" height="300" fill="url(#lime)"/><g fill="#0E7A5A" opacity=".45">${Array.from({ length: 36 }, (_, i) => i % 2 === (i / 6 | 0) % 2 ? `<rect x="${i % 6 * 50}" y="${(i / 6 | 0) * 50}" width="50" height="50"/>` : '').join('')}</g>
    <path d="M44 300Q46 226 112 212H188Q254 226 256 300Z" fill="url(#ink)"/><path d="M116 212L150 268L184 212Z" fill="#fff"/><path d="M112 212L90 240L112 246L104 300H150V268ZM188 212L210 240L188 246L196 300H150V268Z" fill="url(#vio)"/><rect x="132" y="182" width="36" height="40" rx="14" fill="#7A3520"/>
    <path d="M150 230L118 212V248ZM150 230L182 212V248Z" fill="url(#hot)"/><circle cx="150" cy="230" r="8" fill="#F4FF52"/><path d="M192 266h26v14h-26Z" fill="#F4FF52"/>
    <path d="M94 104Q92 50 150 48Q208 50 206 104Z" fill="url(#ink)"/><path d="M95 104h110v12H95Z" fill="#1B0B3E"/><ellipse cx="94" cy="136" rx="10" ry="15" fill="#8A3F22"/><ellipse cx="206" cy="136" rx="10" ry="15" fill="#8A3F22"/><path d="M98 100Q150 78 202 100V136Q200 202 150 204Q100 202 98 136Z" fill="url(#skin)"/>
    <path d="M112 128q13 -15 26 0M162 128q13 -15 26 0" fill="none" stroke="#1C0A1E" stroke-width="6" stroke-linecap="round"/><path d="M110 108q14 -9 27 -2M163 106q14 -7 27 2" fill="none" stroke="#1C0A1E" stroke-width="5" stroke-linecap="round"/><path d="M150 128q-9 17 2 19" fill="none" stroke="#5A1F1C" stroke-width="4" stroke-linecap="round"/><path d="M110 152Q150 164 190 152Q186 194 150 194Q114 194 110 152Z" fill="#2A0A18"/><path d="M114 155Q150 166 186 155Q184 172 150 173Q116 172 114 155Z" fill="#fff"/><path d="M130 158v12M143 161v12M157 161v12M170 158v12" stroke="#D8DCE4" stroke-width="2"/>
    <path d="M187 160l4 -13l4 13l13 4l-13 4l-4 13l-4 -13l-13 -4Z" fill="#fff"/>
    ${limb('M58 290Q22 250 44 206', 32, '#1B0B3E')}<g transform="translate(46 176) rotate(-8)" fill="none" stroke="#fff" stroke-linecap="round"><path d="M-10 -8L-16 -38M0 -10L-1 -46M10 -8L14 -40M17 -2L28 -26M-13 6L-30 -8" stroke-width="12"/><circle r="19" fill="#fff" stroke="none"/><path d="M-14 22H16" stroke="#F4FF52" stroke-width="10"/></g>`,
  door: `<rect width="300" height="300" fill="url(#lime)"/><g fill="#0E7A5A" opacity=".4">${Array.from({ length: 36 }, (_, i) => i % 2 === (i / 6 | 0) % 2 ? `<rect x="${i % 6 * 50}" y="${(i / 6 | 0) * 50}" width="50" height="50"/>` : '').join('')}</g>
    <path d="M0 262H300V300H0Z" fill="url(#ink)"/><rect x="76" y="26" width="148" height="240" rx="6" fill="#14063F"/><rect x="88" y="38" width="124" height="228" rx="3" fill="url(#hot)"/><rect x="102" y="128" width="96" height="54" rx="4" fill="none" stroke="#7A1FC4" stroke-width="5"/><rect x="102" y="196" width="96" height="54" rx="4" fill="none" stroke="#7A1FC4" stroke-width="5"/>
    <g transform="rotate(-6 150 84)"><path d="M150 44L122 62M150 44L178 62" stroke="#14063F" stroke-width="3"/><rect x="100" y="60" width="100" height="46" rx="8" fill="#F4FF52"/><text x="150" y="90" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-weight="900" font-size="18" fill="#14063F">OCCUPIED</text></g><circle cx="198" cy="190" r="9" fill="url(#met)"/>
    <g transform="translate(252 236)"><path d="M-4 0Q10 28 34 20V-26H-4Z" fill="#fff"/><ellipse cx="-4" cy="-13" rx="20" ry="26" fill="#fff"/><ellipse cx="-4" cy="-13" rx="20" ry="26" fill="none" stroke="#B3ADFF" stroke-width="3"/><ellipse cx="-4" cy="-13" rx="7" ry="10" fill="#7A1FC4"/></g>
    <path d="M40 60l5 -15l5 15l15 5l-15 5l-5 15l-5 -15l-15 -5ZM250 90l4 -11l4 11l11 4l-11 4l-4 11l-4 -11l-11 -4Z" fill="#fff"/>`,
  scream: `<rect width="300" height="300" fill="#FF2E63"/>${[290, 248, 206, 168].map((r, i) => `<polygon points="${poly(150, 156, 18, r * .74, r, i * .12)}" fill="${['#7A1FC4', '#FF9A2B', '#F4FF52', '#FF2E63'][i]}"/>`).join('')}
    <path d="M56 300Q60 246 118 236H182Q240 246 244 300Z" fill="url(#ice)"/><path d="M120 236Q150 258 180 236L176 262Q150 274 124 262Z" fill="#3B2BFF"/>
    ${Array.from({ length: 13 }, (_, i) => { const a = -Math.PI * (.04 + i / 12 * .92), x = 150 + Math.cos(a) * 58, y = 116 + Math.sin(a) * 58; return limb(`M${x} ${y}Q${150 + Math.cos(a) * 88} ${116 + Math.sin(a) * 88} ${150 + Math.cos(a - .16) * 112} ${116 + Math.sin(a - .16) * 112}`, 15, i % 2 ? '#1B0B3E' : '#2C1450') + `<circle cx="${150 + Math.cos(a - .16) * 112}" cy="${116 + Math.sin(a - .16) * 112}" r="8" fill="${i % 2 ? '#F4FF52' : '#54C8FF'}"/>`; }).join('')}
    <path d="M86 126Q88 58 150 56Q212 58 214 126V166Q210 252 150 254Q90 252 86 166Z" fill="url(#skin)"/><path d="M88 118Q92 60 150 58Q208 60 212 118Q150 82 88 118Z" fill="#1B0B3E"/>
    <path d="M106 112L138 126L108 136M194 112L162 126L192 136" fill="none" stroke="#1C0A1E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M104 178Q104 148 150 148Q196 148 196 178Q196 242 150 242Q104 242 104 178Z" fill="#2A0A18"/><path d="M110 168Q114 153 150 153Q186 153 190 168Q150 178 110 168Z" fill="#fff"/><path d="M118 220Q134 200 150 212Q166 200 182 220Q172 238 150 238Q128 238 118 220Z" fill="#FF3B8D"/><path d="M150 212V232" stroke="#B0124A" stroke-width="3" stroke-linecap="round"/><path d="M144 170q-3 18 6 20q9 -2 6 -20Z" fill="#FF6B8A"/>
    <g fill="#fff"><path d="M16 118l30 -20l-7 18l22 2l-32 24l7 -20ZM284 118l-30 -20l7 18l-22 2l32 24l-7 -20Z"/></g>`
};
const poster = k => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 300 300"><defs>${DEFS}</defs>${POSTERS[k] || POSTERS.worship}</svg>`);

/* bloopers */
const BLOOP = {
  mic: `<svg viewBox="0 0 120 120" aria-hidden="true"><defs>${DEFS}</defs><g transform="rotate(38 60 60)"><path d="M47 50h26l-5 58q-8 5 -16 0Z" fill="url(#ink)"/><rect x="43" y="44" width="34" height="10" rx="4" fill="url(#met)"/><circle cx="60" cy="26" r="21" fill="url(#met)"/><path d="M42 16h36M39 26h42M42 36h36M50 8v37M60 5v42M70 8v37" stroke="#4B4F58" stroke-width="1.8"/><rect x="55" y="64" width="10" height="16" rx="5" fill="#FF2E63"/></g><path d="M23 94Q8 104 14 116" fill="none" stroke="#1B0B3E" stroke-width="5" stroke-linecap="round"/><g class="zap" stroke="#F4FF52" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M98 40l12 6l-8 8l14 6M66 12l4 -10"/></g></svg>`,
  lights: `<svg viewBox="0 0 120 120" aria-hidden="true"><defs>${DEFS}</defs><path d="M60 0v24" stroke="#9BA1AB" stroke-width="4"/><circle class="glow" cx="60" cy="72" r="46" fill="#F4FF52" opacity=".35"/><rect x="47" y="20" width="26" height="22" rx="4" fill="url(#met)"/><path d="M47 28h26M47 35h26" stroke="#5B6069" stroke-width="2.500"/><path d="M48 42q-22 14 -22 36a34 34 0 0 0 68 0q0 -22 -22 -36Z" fill="#54407E"/><path class="glow" d="M48 42q-22 14 -22 36a34 34 0 0 0 68 0q0 -22 -22 -36Z" fill="url(#sun)"/><path d="M50 82l5 -14l5 12l5 -12l5 14" fill="none" stroke="#1B0B3E" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 74q2 -14 12 -22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`,
  rug: `<svg viewBox="0 0 120 120" aria-hidden="true"><defs>${DEFS}</defs><g stroke="#FFF7C2" stroke-width="3" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => `<path d="M${15 + i * 5} ${98 - i * .4}l-3 11M${70 + i * 5} ${96 + i * .6}l3 11"/>`).join('')}</g><path d="M14 26L58 22L52 38L62 50L50 62L60 76L52 88L56 97L10 100Z" fill="url(#hot)"/><path d="M68 22L108 28L112 102L66 96L62 87L70 76L60 62L72 50L62 38Z" fill="url(#hot)"/><path d="M22 36L48 33L45 42L50 50L42 62L49 75L44 87L20 89ZM76 34L99 37L102 91L76 86L80 76L71 62L82 50L73 40Z" fill="none" stroke="#F4FF52" stroke-width="4" stroke-linejoin="round"/><path d="M33 52l9 11l-9 11l-9 -11ZM90 52l9 11l-9 11l-9 -11Z" fill="#54C8FF"/></svg>`
};
return { TAU, at, IRIS, FIRE, ICE, LIME, STEEL, tube, chrome, pixel, flower, burst, block, mosaic, ball, discs, heartPts, SCENES, POSTERS, poster, BLOOP, DEFS };
})();
