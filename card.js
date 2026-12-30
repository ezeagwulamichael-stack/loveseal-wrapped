/* The personal card: a 1080 by 1920 picture, ready for a story.
   Three colours each, no more: background, one pale, one loud. */
window.CARD = (() => {
/* band: the ribbon. pop: the year on it, and the small headings. text: the answers. */
const LOOKS = [
  { name: 'Red carpet',   bg: '#08040A', band: '#FFCCD9', pop: '#FF2440', text: '#FFD9E3', tint: ['#0C0306', '#E0112B', '#FFD0DA'] },
  { name: 'Grape lemon',  bg: '#25064F', band: '#F4FF52', pop: '#8A2BE2', head: '#F4FF52', text: '#F1EAFF', tint: ['#16032F', '#8A2BE2', '#FBFFC4'] },
  { name: 'Mint glow',    bg: '#04271B', band: '#C2FFDF', pop: '#12A562', head: '#3FE08A', text: '#DDFFEE', tint: ['#021A11', '#12A562', '#DDFFEE'] },
  { name: 'Royal lemon',  bg: '#F4FF52', band: '#3B2BFF', pop: '#F4FF52', head: '#3B2BFF', text: '#120718', tint: ['#0B0640', '#3B2BFF', '#FBFFC4'] }
];
const load = async src => {
  if (!/^(data|blob):/.test(src)) try { const q = await fetch(src); if (q.ok) src = URL.createObjectURL(await q.blob()); } catch {}   // keeps the canvas readable wherever the page is hosted
  return show(src);
};
const show = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));

/* the picture, cropped square and recoloured from dark to light in the card's own colours */
const duo = (pic, S, tint) => {
  const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }), m = Math.min(pic.width, pic.height);
  g.drawImage(pic, (pic.width - m) / 2, (pic.height - m) * .4, m, m, 0, 0, S, S);
  const d = g.getImageData(0, 0, S, S), p = d.data, lum = new Uint8Array(S * S), n = new Uint32Array(256), T = tint.map(rgb);
  for (let i = 0; i < lum.length; i++) n[lum[i] = p[i * 4] * .3 + p[i * 4 + 1] * .59 + p[i * 4 + 2] * .11 | 0]++;
  const cut = f => { let k = 0, t = 0; while (k < 255 && (t += n[k]) < lum.length * f) k++; return k; }, lo = cut(.02), hi = Math.max(lo + 40, cut(.98));
  for (let i = 0; i < lum.length; i++) { const t = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo))) * 2, a = t < 1 ? 0 : 1; for (let k = 0; k < 3; k++) p[i * 4 + k] = T[a][k] + (T[a + 1][k] - T[a][k]) * (t - a); }
  g.putImageData(d, 0, 0); return c;
};

/* a wide flat ribbon that twists, with the year printed along it.
   pts: [x, y, width]; a small width is a twist. */
const ribbon = (g, pts, words, L) => {
  const q = i => pts[Math.min(pts.length - 1, Math.max(0, i))], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const P = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 90; k++) { const t = k / 90, [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)], pin = Math.min(b[2], c[2]) < 90, e = pin ? (b[2] < c[2] ? Math.sin(t * Math.PI / 2) : 1 - Math.cos(t * Math.PI / 2)) : t * t * (3 - 2 * t); P.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t), b[2] + (c[2] - b[2]) * e]); }
  let len = 0; const E = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / h * p[2] / 2, ny = (b[0] - a[0]) / h * p[2] / 2; if (i) len += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); return [p[0] - nx, p[1] - ny, p[0] + nx, p[1] + ny, len]; });
  const H = 300, s = document.createElement('canvas'); s.width = Math.ceil(len) + 4; s.height = H; const k = s.getContext('2d');
  k.fillStyle = L.pop; k.font = '800 372px Figtree,system-ui,sans-serif'; k.textBaseline = 'alphabetic'; for (let x = 24, i = 0; x < s.width; i++) { const ch = words[i % words.length]; k.fillText(ch, x, 282); x += k.measureText(ch).width + 6; }
  for (let i = 1; i < E.length; i++) { const a = E[i - 1], b = E[i];
    g.fillStyle = g.strokeStyle = L.band; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(b[2], b[3]); g.lineTo(a[2], a[3]); g.closePath(); g.fill(); g.stroke(); }
  for (let i = 1; i < E.length; i++) { const a = E[i - 1], b = E[i], w = b[4] - a[4]; if (w < .01) continue;
    /* two triangles per slice, so neighbouring slices meet exactly */
    for (const up of [1, 0]) {
      g.save(); g.beginPath(); const e = .6, ux = (b[0] - a[0]) / w * e, uy = (b[1] - a[1]) / w * e;
      if (up) { g.moveTo(a[0] - ux, a[1] - uy); g.lineTo(b[0] + ux, b[1] + uy); g.lineTo(a[2] - ux, a[3] - uy); } else { g.moveTo(b[0] + ux, b[1] + uy); g.lineTo(b[2] + ux, b[3] + uy); g.lineTo(a[2] - ux, a[3] - uy); }
      g.closePath(); g.clip();
      const dx = up ? b[0] - a[0] : b[2] - a[2], dy = up ? b[1] - a[1] : b[3] - a[3], vx = up ? a[2] - a[0] : b[2] - b[0], vy = up ? a[3] - a[1] : b[3] - b[1], ox = up ? a[0] : b[0] - dx, oy = up ? a[1] : b[1] - dy;
      g.transform(dx / w, dy / w, vx / H, vy / H, ox, oy); const sx = Math.max(0, a[4] - 2), sw = Math.min(s.width - sx, w + 4); g.drawImage(s, sx, 0, sw, H, sx - a[4], 0, sw, H); g.restore();
    }
  }
};

const draw = async ({ look, photo, blocks, love = [], spare, year, tagline }) => {
  try { await Promise.all(['900', '800', '700'].map(w => document.fonts.load(`${w} 60px Figtree`))); } catch {}
  const L = LOOKS[look] || LOOKS[0], head = L.head || L.pop, c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  const g = c.getContext('2d'), pic = await load(photo);
  g.fillStyle = L.bg; g.fillRect(0, 0, 1080, 1920);
  ribbon(g, [[-160, 330, 300], [60, 190, 300], [262, 92, 26], [500, 20, 230], [800, 40, 270], [960, 250, 290], [975, 470, 250], [936, 628, 26], [780, 800, 250], [470, 790, 270], [180, 650, 270], [-160, 700, 290]], String(year), L);
  const S = 588, x0 = 246, y0 = 196;
  if (pic) g.drawImage(duo(pic, S, L.tint), x0, y0); else { g.fillStyle = head; g.fillRect(x0, y0, S, S); }

  /* type: small loud heading, pale answer, and plenty of air */
  const set = (size, weight) => { g.font = `${weight} ${size}px Figtree,system-ui,sans-serif`; g.letterSpacing = `${-size * .03}px`; };
  const clip = (s, w) => { s = String(s); if (g.measureText(s).width <= w) return s; while (s && g.measureText(s + '…').width > w) s = s.slice(0, -1); return s.trimEnd() + '…'; };
  const wrap = (s, w) => { const o = ['']; for (const t of String(s).split(/[ \n]+/)) { const n = (o.at(-1) + ' ' + t).trim(); if (g.measureText(n).width <= w || !o.at(-1)) o[o.length - 1] = n; else o.push(t); } return o; };
  /* the biggest size that fits: on one line down to `one`, then on up to `max` lines */
  const fit = (s, w, big, one, small, max) => {
    for (let z = big; z >= one; z -= 2) { set(z, 800); if (g.measureText(s).width <= w) return { z, l: [String(s)] }; }
    for (let z = one + 12; z >= small; z -= 2) { set(z, 800); const l = wrap(s, w); if (l.length <= max && l.every(t => g.measureText(t).width <= w)) return { z, l }; }
    set(small, 800); const l = wrap(s, w); return { z: small, l: l.length > max ? [...l.slice(0, max - 1), l.slice(max - 1).join(' ')] : l };
  };
  const X = [73, 561], full = b => b.items ? b.items.length : b.value !== '' && b.value != null;
  const on = blocks.filter(full), extra = spare.filter(full); while (on.length < 4 && extra.length) on.push(extra.shift());
  on.sort((a, b) => !!b.items - !!a.items);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  if (!on.length) { g.fillStyle = L.text; const f = fit(tagline, 930, 130, 130, 90, 4); set(f.z, 800); f.l.forEach((t, i) => g.fillText(t, X[0], 1190 + i * f.z)); }
  const rows = on.length > 1 ? [on.slice(0, 2), on.slice(2)] : [on];
  const kin = love.length > 0; let y = kin ? 1030 : 1100;   // names of the people who made their year need a third row
  for (const r of rows) {
    const w = r.length === 1 ? 930 : 446; let low = 0;
    let lz = 44; for (; lz > 38; lz--) { set(lz, 700); if (r.every(b => !b.items || b.items.slice(0, 5).every(t => g.measureText(t).width <= w - 72))) break; }   // both lists share one size
    r.forEach((b, i) => {
      set(44, 700); g.fillStyle = head; g.fillText(clip(b.name, w), X[i], y); g.fillStyle = L.text;
      if (b.items) { const it = b.items.slice(0, 5); it.forEach((t, k) => { set(lz, 700); g.fillText('#' + (k + 1), X[i], y + 80 + k * 57); g.fillText(clip(t, w - 72), X[i] + 72, y + 80 + k * 57); }); low = Math.max(low, 80 + (it.length - 1) * 57); }
      else { const f = fit(b.value, w, 88, 62, 40, 2); set(f.z, 800); f.l.forEach((t, k) => g.fillText(clip(t, w), X[i], y + 30 + Math.max(58, f.z * .84) + k * f.z * 1.04)); low = Math.max(low, 100 + (f.l.length - 1) * f.z * 1.04); }
    });
    y += kin ? Math.max(low + 88, 218) : Math.max(low + 118, 250);
  }
  if (kin) {
    y = Math.min(y, 1640); const room = 1742 - y;
    g.save(); g.translate(X[0], y - 35); g.scale(1.05, 1.05); g.fillStyle = head; g.fill(new Path2D('M20 33C-6 14 4 2 12 3c5 0 7 4 8 7 1-3 3-7 8-7 8-1 18 11-8 30Z')); g.restore();
    set(44, 700); g.fillStyle = head; g.fillText('Made My Year', X[0] + 56, y);
    love = love.map(t => t.replace(/\s+/g, '\u00a0')); let list = [...love]; const say = () => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' &\u00a0' + list.at(-1), most = room > 200 ? 2 : 1;
    let f; for (let n = love.length; n > 0; n--) { list = n < love.length ? [...love.slice(0, n), `${love.length - n}\u00a0more`] : [...love]; f = fit(say(), 934, 104, 64, 44, most); if (f.l.every(t => g.measureText(t).width <= 940)) break; }
    set(f.z, 800); g.fillStyle = L.text; f.l.forEach((t, k) => g.fillText(clip(t, 940), X[0], y + 22 + f.z * .84 + k * f.z * 1.02));
  }

  /* the LoveSeal logo on a white disc */
  g.fillStyle = '#fff'; g.beginPath(); g.arc(113, 1812, 44, 0, Math.PI * 2); g.fill();
  g.save(); g.translate(82, 1781.7); g.scale(.0586, .0586);
  const red = g.createLinearGradient(215, 86, 857, 343); [[0, '#ee1e2b'], [.16, '#ec1f2a'], [.5, '#c02126'], [.8, '#7a1f22'], [1, '#48101a']].forEach(s => red.addColorStop(...s));
  LOGO.forEach(([c, d]) => { g.fillStyle = c || red; g.fill(new Path2D(d)); }); g.restore();
  g.fillStyle = head; set(52, 800); g.fillText('LoveSeal', 168, 1830);
  g.textAlign = 'right'; set(38, 700); g.letterSpacing = '0px'; g.fillText('#LOVESEALWRAPPED', 1007, 1826);
  return c;
};
/* the logo's shapes; the one with no colour gets the red gradient */
const LOGO = [
  ['#c32126', 'M112 257A500 500 0 1 1 868 886C895 851 915 814 930 775C945 736 954 692 957 650C961 604 958 555 948 510C937 459 914 406 886 362C859 320 823 280 784 248C747 217 704 189 660 170C622 154 581 143 540 136C504 130 467 126 430 127C388 128 345 134 305 147C270 158 237 177 205 195C173 213 142 234 112 257Z'],
  ['#f5ae41', 'M10 357C40 330 71 306 105 285C143 261 183 241 225 226C274 208 328 198 380 194C433 190 489 192 540 204C590 216 641 238 685 266C728 294 769 329 800 370C827 405 849 448 862 490C873 528 877 570 877 610C876 657 867 705 853 750C839 795 818 839 795 880C769 929 738 975 702 1018C696 1017 690 1015 686 1012C676 1005 671 994 670 978C681 959 688 940 692 920C698 891 695 859 688 830C682 804 669 778 655 755C639 728 619 703 596 680C618 693 639 698 660 696C679 694 701 684 715 672C733 656 741 625 747 600C754 570 751 536 745 505C738 465 720 424 698 390C675 355 644 321 610 297C578 274 538 259 500 248C463 238 423 234 385 233C343 232 301 238 260 247C219 256 179 273 140 290C95 309 52 332 10 357Z'],
  ['', 'M62 372C106 347 152 329 200 316C248 303 300 296 350 296C392 296 435 297 475 308C513 319 553 335 582 360C606 381 630 410 640 440C647 463 651 492 646 515C641 540 625 568 606 585C588 601 559 611 535 614C506 618 476 612 445 597C475 622 500 649 520 680C541 712 557 749 568 785C578 819 584 855 587 890C591 928 591 966 588 1004C540 1004 494 999 450 988C398 975 346 953 300 925C252 896 206 858 170 815C134 773 102 722 82 670C63 622 53 567 50 515C47 468 51 420 62 372Z'],
  ['#f0a04b', 'M574 720C592 735 607 751 618 770C630 789 638 813 642 835C647 860 648 886 644 912C642 886 637 860 630 835C624 814 615 794 606 775C597 756 586 738 574 720Z']
];
return { LOOKS, draw };
})();
