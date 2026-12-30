{
const W = window.WRAP, C = W.colours, ART = window.ART, CARD = window.CARD, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], stage = $('#stage');
for (const k in C) document.documentElement.style.setProperty('--' + k, C[k]);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HEART = '<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33C-6 14 4 2 12 3c5 0 7 4 8 7 1-3 3-7 8-7 8-1 18 11-8 30Z"/></svg>';
const SEAL = '<img src="images/logo.png" alt="">';
const pic = s => !s ? 'images/logo.png' : s.startsWith('art:') ? ART.poster(s.slice(4)) : s;

/* the two questions whose options come from lists further down the content file */
W.saying.list = W.sayings.list.filter(x => x.text).map(x => ({ text: x.text, img: x.full || x.img }));
W.relive.list = W.calendar.list.map(x => ({ text: x.name, img: x.img }));
W.grew.list = W.series.list.map(x => ({ text: x.name, img: x.img }));
W.pass.list = W.themes.list.map(x => ({ text: x.name, img: x.img }));

/* ---------- answers: kept on this phone only ---------- */
const KEY = `loveseal-answers-${W.year}-v3`, max = +W.numbers.list[0].n || 52;
const BLANK = { name: '', services: null, where: '', word: '', without: '', saying: '', guess: null, turned: '', grew: '', pass: '', how: '', events: [], songs: [], love: [], tags: [], look: 0 };
/* demo: someone else's Wrapped is on screen, so nothing is saved */
const own = () => { try { return { ...BLANK, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { ...BLANK }; } };
let A = own(), demo = false;
const set = (k, v) => { A = { ...A, [k]: v }; if (!demo) try { localStorage.setItem(KEY, JSON.stringify(A)); } catch {} if (!demo) keep(); paint(); };
const flip = (k, v) => set(k, A[k].includes(v) ? A[k].filter(x => x !== v) : [...A[k], v]);
const name = () => A.name || 'Friend';
/* this phone's own pass for sharing: which entry is theirs, and the key to change it */
const PASS = `loveseal-pass-${W.year}`, hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => x.toString(16).padStart(2, '0')).join(''), fresh = () => ({ id: hex(8), key: hex(16), on: false, name: '' });
let pass = fresh(), wait = 0; try { pass = { ...pass, ...JSON.parse(localStorage.getItem(PASS)) }; } catch {}
const keep = () => later();
let photo = '';   // the member's own picture, never stored or sent

/* ---------- slides: twelve questions, then twenty-two screens ---------- */
const foot = note => `<div class="foot"><span>${SEAL}LoveSeal</span>${note ? `<span>${esc(note)}</span>` : ''}</div>`;
const li = (list, f) => list.map((x, i) => `<li class="in" style="--i:${i + 1}">${f(x, i)}</li>`).join('');
const BANDS = [['#FF5FA2', '#120718'], ['#3B2BFF', '#fff'], ['#F4FF52', '#120718'], ['#EF6650', '#120718'], ['#B3ADFF', '#120718']];
const CHEV = '<svg class="chev" viewBox="0 0 12 20" aria-hidden="true"><path d="m2 2 8 8-8 8"/></svg>';
const quiz = (id, bg, fg, art) => ({ id, bg, fg, art, ask: true, html: `
    <div class="main"><h2 class="in">${esc(W[id].title)}</h2><div class="opts">${W[id].list.map((x, i) => `<button class="in${x.img ? ' has' : ''}" style="--i:${i + 1}" data-q="${id}" data-o="${i}">${x.img ? `<img class="th" src="${esc(pic(x.img))}" alt="">` : ''}<span>${esc(x.text)}</span>${CHEV}<i>${SEAL}</i></button>`).join('')}</div></div>` });

/* a number to slide to, and a question answered by tapping a short line or typing one */
const slider = (k, title, max, unit, button, img) => `
    <div class="main"><h2 class="in">${esc(title)}</h2>${img ? `<img class="band in" style="--i:1" src="${esc(pic(img))}" alt="">` : ''}<div class="tally in" data-tally="${k}" style="--i:1"><output></output><p>${esc(unit)}<b></b></p></div>
    <div class="stack in" style="--i:2"><input class="range" data-r="${k}" type="range" min="0" value="0" max="${max}" aria-label="${esc(title)}"><button class="btn" data-lock="${k}">${esc(button)}</button></div></div>`;
/* the same tap-to-answer slide, with a bar along the bottom for typing another answer */
const asks = (id, bg, fg, art) => { const q = quiz(id, bg, fg, art); return { ...q, warm: true, html: `${q.html}
    <div class="dock"><form class="say own" data-own="${id}"><input aria-label="${esc(W[id].own)}" placeholder="${esc(W[id].own)}" maxlength="60" autocomplete="off" enterkeyhint="done"><button>Add</button></form></div>` }; };
const title = t => `<div class="ttl"><h2 class="in">${esc(t.title)}</h2><img class="in" style="--i:2" src="${esc(pic(t.img))}" alt=""></div>`;

/* the answer screens: bars with a number, and a dated list. The member's own answers are marked */
const bars = (id, bg, fg, art) => { const t = W[id], top = Math.max(...t.list.map(x => x.n)); return { id, bg, fg, art, warm: true, html: `
    <div class="main barlist"><h2 class="in">${esc(t.title)}</h2><ol>${li(t.list, x => `<div data-th="${esc(x.name)}"><img src="${esc(pic(x.img))}" alt=""><strong>${esc(x.name)}<em>${SEAL}${esc(t.mine)}</em></strong><b data-n="${x.n}">${x.n}</b><i style="--w:${x.n / top * 100}%"></i><p>${esc(x.line)}</p></div>`)}</ol><p class="sm in" style="--i:7">${esc(t.line)}</p></div>${foot(t.note)}` }; };
const dates = (id, bg, fg, art) => ({ id, bg, fg, art, warm: true, html: `
    <div class="main dates">${title(W[id])}<ol>${li(W[id].list, x => `<div data-th="${esc(x.pick || x.name)}"><b>${esc(x.when)}</b><p><strong>${esc(x.name)}<em>${SEAL}${esc(W[id].mine)}</em></strong>${esc(x.line)}</p></div>`)}</ol></div>${foot('')}` });

const slides = [
  { id: 'hello', bg: 'coral', fg: 'night', ask: true, html: `
    <div class="main"><h2 class="big in">${esc(W.opener.hello)}</h2><p class="lead in" style="--i:2">${esc(W.opener.line)}</p></div>
    <div id="env"><svg viewBox="0 0 160 108" aria-hidden="true"><defs>${ART.DEFS}</defs><rect width="160" height="108" rx="5" fill="#C9367A"/><rect x="3" y="3" width="154" height="60" fill="url(#sun)"/></svg>
      <form id="letter"><label class="ask" for="who">${esc(W.opener.ask)}</label><div class="say"><input id="who" placeholder="Your first name" maxlength="16" autocomplete="given-name" enterkeyhint="go"></div><button class="btn">That's me</button></form>
      <svg viewBox="0 0 160 108" aria-hidden="true"><path d="M0 5L74 60Q80 64 86 60L160 5V103a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z" fill="#FFB5D2"/><path d="M1 106L70 54Q80 47 90 54L159 106Q157 108 155 108H5Q3 108 1 106Z" fill="#FFD0E2"/></svg><svg id="fsvg" viewBox="0 0 160 108" aria-hidden="true"><path id="flap" d="M0 5a5 5 0 0 1 5-5H155a5 5 0 0 1 5 5L88 62Q80 68 72 62Z" fill="#FF9CC4"/></svg>
      <button id="seal" aria-label="Open your Wrapped">${SEAL}${SEAL}</button></div><p id="hint">${esc(W.opener.hint)}</p><button id="skip">${esc(W.opener.skip)}</button>
    <div id="find" hidden><h2></h2><p class="ask"></p><img alt=""><div id="hits"></div><form class="say"><input aria-label="${esc(W.find.ask)}" placeholder="${esc(W.find.ask)}" maxlength="16" autocomplete="off" enterkeyhint="search"><button>${esc(W.find.button)}</button></form><button class="btn" id="fback">${esc(W.find.back)}</button></div>` },

  { id: 'sundays', bg: 'pink', fg: 'night', ask: true, art: 'songs', html: slider('services', W.sundays.title, max, `of ${max} Sundays`, W.sundays.button) },

  { id: 'guess', bg: 'brick', fg: 'white', ask: true, warm: true, art: 'emberA', html: slider('guess', W.guess.title, W.guess.max, W.guess.unit, W.guess.button, W.guess.img) },
  asks('turned', 'amber', 'night', 'emberB'),
  asks('grew', 'cocoa', 'white', 'emberC'),
  asks('pass', 'brick', 'white', 'emberA'),
  asks('how', 'amber', 'night', 'emberB'),

  quiz('where', 'lemon', 'night'),
  quiz('word', 'coral', 'night'),
  quiz('without', 'royal', 'white'),
  quiz('saying', 'mustard', 'night', 'sayings'),
  quiz('relive', 'lilac', 'night', 'calendar'),

  { id: 'cover', bg: 'lemon', fg: 'night', art: 'yours', html: `
    <div class="main"><h2 class="in" id="dear"></h2><div id="year" class="in" style="--i:2;--img:url('${esc(W.cover.img)}')" aria-label="${W.year}"><span>${String(W.year).slice(0, 2)}</span><span>${String(W.year).slice(2)}</span></div>
    <p class="lead in" style="--i:4">${esc(W.cover.line)}</p><p class="hintp in" style="--i:5">${esc(W.cover.hint)}</p></div>${foot('')}` },

  { id: 'count', bg: 'amber', fg: 'night', warm: true, art: 'emberB', html: `
    <div class="main"><h2 class="in">${esc(W.count.title)}</h2><img class="band in" src="${esc(pic(W.count.img))}" alt=""><div id="total" class="in" style="--i:1"></div><div class="in" style="--i:2"><p class="lead"></p><p class="ask"></p></div>
    <ul class="in" style="--i:3">${W.count.rows.map(x => `<li><b>${esc(x.n)}</b>${esc(x.label)}</li>`).join('')}</ul></div>${foot('')}` },
  dates('meet1', 'brick', 'white', 'emberD'),
  dates('meet2', 'cocoa', 'white', 'emberC'),
  { id: 'streams', bg: 'amber', fg: 'night', warm: true, art: 'emberB', html: `
    <div class="main">${title(W.streams)}<ol>${li(W.streams.list, x => `<div><b>${esc(x.n)}</b><p><strong>${esc(x.name)}</strong>${esc(x.line)}</p></div>`)}</ol>
    <div id="long" class="in" style="--i:7"><p>${esc(W.streams.long.label)}</p><b>${esc(W.streams.long.n)}</b><p>${esc(W.streams.long.line)}</p></div></div>${foot('')}` },
  bars('series', 'cocoa', 'white', 'emberC'),
  { id: 'kept', bg: 'amber', fg: 'night', warm: true, art: 'emberB', html: `
    <div class="main">${title(W.kept)}<ol>${li(W.kept.list, x => `<strong>${esc(x.name)}</strong><p>${esc(x.line)}</p>`)}</ol></div>${foot('')}` },
  bars('themes', 'cocoa', 'white', 'emberC'),
  { id: 'emphasis', bg: 'brick', fg: 'white', warm: true, art: 'emberD', html: `
    <div class="main"><div><h2 class="in">${esc(W.emphasis.title)}</h2><p class="ask in" style="--i:1">${esc(W.emphasis.top)}</p></div><img class="in" style="--i:2" src="${esc(pic(W.emphasis.img))}" alt="Pst. Thompson Ehima preaching"><p class="say2 in" style="--i:3">${esc(W.emphasis.line)}</p>
    <ol>${li(W.emphasis.list, (x, i) => `<b>${i + 1}</b><span>${esc(x)}</span>`)}</ol><p class="ask in" style="--i:7">${esc(W.emphasis.verses)}</p></div>${foot('')}` },

  { id: 'growth', bg: 'amber', fg: 'night', warm: true, art: 'emberB', html: `
    <div class="main"><h2 class="in">${esc(W.growth.title)}</h2><ol>${li(['turned', 'grew', 'pass'], k => `<div data-w="${k}"><div><p class="ask">${esc(W.growth[k])}</p><strong></strong>${k === 'pass' ? '<small></small>' : ''}</div><img alt=""></div>`)}</ol></div>${foot('')}` },

  { id: 'numbers', bg: 'grape', fg: 'white', art: 'teams', html: `
    <div class="main"><h2 class="in">${esc(W.numbers.title)}</h2><div id="top1" class="in" style="--i:1"><img src="${esc(pic(W.numbers.img))}" alt=""><b data-n="${esc(W.numbers.list[0].n)}">${esc(W.numbers.list[0].n)}</b></div><p id="made" class="ask in" style="--i:2"></p>
    <ul class="rows">${li(W.numbers.list.slice(1).filter(x => x.n !== '' && x.n != null), x => `<span>${esc(x.label)}</span><b data-n="${esc(x.n)}">${esc(x.n)}</b>`)}</ul></div>${foot(W.numbers.note)}` },

  { id: 'persona', bg: 'mint', fg: 'night', html: `
    <div class="main"><div><h2 id="pname"></h2><p class="ask" id="ptitle"></p></div><div id="hero" class="in" style="--i:1"><img alt=""><span id="stamp">${SEAL}</span></div><p id="pline"></p>
    <div id="faces">${W.personas.list.map((x, i) => `<button data-p="${i}" aria-label="${esc(x.name)}"><img src="${esc(pic(x.img || 'art:' + x.face))}" alt=""></button>`).join('')}</div></div>${foot('')}` },

  { id: 'moments', bg: 'night', fg: 'white', html: `
    <div class="main"><h2 class="in">${esc(W.moments.title)}</h2><div id="reel" class="in" style="--i:1"></div>
    <ul class="rows">${li(W.moments.list, (x, i) => `<button data-m="${i}"><b>${i + 1}</b><span>${esc(x.name)}</span></button>`)}</ul></div>${foot(W.moments.note)}` },

  { id: 'sayings', bg: 'mustard', fg: 'night', html: `
    <div class="main"><h2 class="in">${esc(W.sayings.title)}</h2><ol class="rank">${li(W.sayings.list.filter(x => x.text), (x, i) => `<div class="${/h{4}/.test(x.text) ? 'scream' : ''}" data-s="${esc(x.text)}"><span class="no">${i + 1}</span>${x.img ? `<img class="av" src="${esc(pic(x.img))}" alt="">` : ''}<q>${esc(x.text)}<small>${SEAL}${esc(W.sayings.mine)}</small></q></div>`)}</ol></div>${foot(W.sayings.note)}` },

  { id: 'calendar', bg: 'lilac', fg: 'night', html: `
    <div class="main"><div><h2 class="in">${esc(W.calendar.title)}</h2><p class="ask in" style="margin-top:8px">${esc(W.calendar.ask)}</p></div><ol class="rank">${li(W.calendar.list, (x, i) => `<button data-e="${i}"><span class="pic"><img src="${esc(pic(x.img))}" alt=""></span><span class="sm"><strong>${esc(x.name)}</strong></span><span class="tick">${SEAL}<b></b></span></button>`)}</ol></div>${foot(W.calendar.note)}` },

  { id: 'songs', bg: 'pink', fg: 'night', html: `
    <div class="main"><div id="deck"><h2 class="in">${esc(W.songs.title)}</h2><p class="ask">${esc(W.songs.ask)}</p><div id="disc"><img alt=""></div></div>
    <ol class="rank">${li(W.songs.list, (x, i) => `<button data-g="${esc(x.name)}"><span class="no">${i + 1}</span><span class="pic"><img src="${esc(pic(x.img))}" alt=""></span><span class="sm"><strong>${esc(x.name)}</strong>${esc(x.by)}</span><span class="heart">${HEART}<span></span></span></button>`)}</ol></div>${foot(W.songs.note)}` },

  { id: 'teams', bg: 'night', fg: 'white', html: `
    <div class="hd"><h2 class="in">${esc(W.teams.title)}</h2><p class="ask in" style="--i:1">${esc(W.teams.ask)}</p></div>
    <ul id="bands">${W.teams.list.map((x, i) => `<li class="in" style="--i:${i + 2};--b:${BANDS[i % 5][0]};--t:${BANDS[i % 5][1]}"><button class="name" data-t="${i}">${esc(x.name)}<i>${HEART}</i></button>
      <div class="more"><div><div class="info"><p>${esc(x.line)}</p><button class="btn" data-love="${i}"></button></div><img src="${esc(pic(x.img))}" alt=""></div></div></li>`).join('')}</ul>${foot(W.teams.note)}` },

  { id: 'bloopers', bg: 'coral', fg: 'night', html: `
    <div class="main"><h2 class="in">${esc(W.bloopers.title)}</h2>
    <div class="row in" style="--i:1">${ART.BLOOP.mic}<p aria-label="${esc(W.bloopers.mic)}">${W.bloopers.mic.split(' ').map((w, i) => `<span class="${i % 2 ? 'cut' : ''}" style="animation-delay:${1 + i * .17}s">${esc(w)}</span>`).join(' ')}</p></div>
    <div class="row in dark" style="--i:3">${ART.BLOOP.lights}<p>${esc(W.bloopers.lights)}</p></div>
    <div class="row in" style="--i:5">${ART.BLOOP.rug}<p>${esc(W.bloopers.rug)}</p></div>
    <div class="stack in" style="--i:7"><p class="ask">${esc(W.bloopers.end)}</p>${W.bloopers.give ? `<p class="ask">${esc(W.bloopers.give)}</p>` : ''}<button class="btn" id="nepa"></button></div></div>${foot('')}` },

  { id: 'cta', bg: 'pink', fg: 'night', html: `
    <div class="main"><div><h2 class="in">${esc(W.cta.title)}</h2><p class="ask in" style="--i:1">${esc(W.cta.line)}</p></div>
    <div id="heart" class="in" style="--i:2"><svg viewBox="0 0 40 36" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#FF5A6E"/><stop offset=".5" stop-color="#E0112B"/><stop offset="1" stop-color="#A3062F"/></linearGradient></defs><path fill="url(#hg)" d="M20 35.500C-8 17 .5.500 10.500.500 15.500.500 18.700 3.500 20 7 21.300 3.500 24.500.500 29.500.500 39.500.500 48 17 20 35.500Z"/><path d="M4.600 12.500C4.800 8 7.200 5.200 10.300 4.700" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.300" stroke-linecap="round"/></svg><div id="tags"></div></div>
    <div class="stack in" style="--i:3"><form class="say" id="own-tag"><input aria-label="${esc(W.cta.ask)}" placeholder="${esc(W.cta.ask)}" maxlength="24" autocomplete="off" enterkeyhint="done"><button>Add</button></form><button class="btn" id="cheer">${esc(W.cta.button)}</button></div></div>${foot('')}` },

  { id: 'loved', bg: 'grape', fg: 'white', html: `
    <div id="beam" aria-hidden="true"></div><div id="confetti" aria-hidden="true"></div>
    <div class="main"><h2 class="in">${esc(W.loved.title)}</h2><div id="names"></div><p class="lead in" id="from" style="--i:9"></p>
    <div class="two in" style="--i:10"><button class="btn w" id="copy">Copy a caption</button><button class="btn hi" id="mycard">See my card</button></div></div>${foot('')}` },

  { id: 'card', bg: 'royal', fg: 'white', html: `
    <div class="main"><h2 class="in" id="ctitle"></h2><img id="shotcard" alt="Your card is being made">
    <div class="tools in" style="--i:2"><div id="looks">${CARD.LOOKS.map((l, i) => `<button data-l="${i}" aria-label="${l.name}" style="background:linear-gradient(135deg,${l.bg} 34%,${l.band} 34% 67%,${l.pop} 67%)"></button>`).join('')}</div><label class="btn" id="pic"><span></span><input type="file" accept="image/*" aria-label="Add your photo"></label></div>
    <div class="acts in" style="--i:3"><a class="btn hi" id="save" download="my-loveseal-wrapped.png">Save</a><button class="btn w" id="share" hidden>Share</button><button class="btn w" id="words">Copy text</button></div>
    <button class="in" id="open" role="switch" style="--i:4"><i></i><span><b>${esc(W.find.share)}</b><small></small></span></button><p class="sm in" style="--i:5" id="tip">${esc(W.card.line)}</p></div>` },

  { id: 'closer', bg: 'night', fg: 'white', html: `
    <div id="wall" aria-hidden="true">${[0, 1, 2].map(k => { const c = W.closer.wall.filter((_, i) => i % 3 === k).map(x => `<img src="${esc(pic(x))}" alt="">`).join(''); return `<div>${c}${c}</div>`; }).join('')}</div>
    <div class="main"><p class="big in" style="--i:2">${esc(W.closer.big)}</p><p class="lead in" style="--i:7">${esc(W.closer.line)}</p></div><div class="foot"><span>${SEAL}LoveSeal</span><a id="send" href="#closer" target="_blank" rel="noopener">Send in my answers</a><button id="other" hidden>${esc(W.find.other)}</button><button id="again"></button></div>` }
];
const FIRST = slides.findIndex(s => s.id === 'cover');   // where the questions end and the story starts

stage.insertAdjacentHTML('beforeend', slides.map(s => `<section class="s${s.ask && s.id !== 'hello' ? ' quiz' : ''}${s.warm ? ' warm' : ''}" id="${s.id}" aria-label="${esc(W[s.id]?.title || s.id)}" style="--bg:var(--${s.bg});--fg:var(--${s.fg})">${ART.SCENES[s.art || s.id] ? '<canvas class="a k" width="0" height="0"></canvas><canvas class="a n" width="0" height="0"></canvas>' : ''}${s.html}</section>`).join('') + '<div id="shot" role="status" hidden></div>');
const els = slides.map(s => document.getElementById(s.id)), here = id => slides[cur].id === id;

/* collages are drawn when needed and dropped when far away, to stay light on phones */
const scene = i => {
  const s = slides[i], art = s && ART.SCENES[s.art || s.id]; if (!art) return;
  const [k, n] = els[i].querySelectorAll('.a'), b = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.round(b.width * 1.08 * d), h = Math.round(b.height * 1.08 * d);
  if (!w || (k.width === w && k.height === h)) return;
  [[k, 'back'], [n, 'front']].forEach(([c, f]) => { c.width = w; c.height = h; const g = c.getContext('2d'), z = w / 108; g.scale(z, z); g.translate(4, h / z * .04 / 1.08); art[f](g, h / z / 1.08); });
};
const scenes = () => { slides.forEach((s, i) => { if (Math.abs(i - cur) > 1) els[i].querySelectorAll('.a').forEach(c => { c.width = c.height = 0; }); }); scene(cur); setTimeout(() => { scene(cur + 1); scene(cur - 1); }, 600); };
addEventListener('resize', () => scenes());

/* ---------- pieces that change ---------- */
let mom = 0, who = 0, team = 0, disc = 0, loud = false, chose = false, dark = false;
const pop = el => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
const press = (q, f) => $$(q).forEach((b, i) => b.setAttribute('aria-pressed', !!f(i, b)));
/* when the last two answers agree they decide the persona; otherwise the first one does */
const persona = () => { const f = q => W[q].list.find(x => x.text === A[q])?.is, [a, b, c] = ['where', 'word', 'without'].map(f), k = b && b === c ? b : a || b || c; return Math.max(0, W.personas.list.findIndex(p => p.face === k)); };
const countUp = el => {
  if (calm) return; const b = [...el.querySelectorAll('[data-n]')].filter(x => Number.isFinite(+x.dataset.n)), t0 = performance.now();
  const step = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1100)); b.forEach(x => { x.textContent = Math.round(x.dataset.n * (1 - (1 - k) ** 4)).toLocaleString('en'); }); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const SPEAKER = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="${on ? 'M16.500 8.500q3.500 3.500 0 7M19 5.500q6 6.500 0 13' : 'M17 9.500l5 5M22 9.500l-5 5'}" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>`;
/* fetch a clip before it is needed, so it starts straight away */
/* drop a video's download, so it does not slow down the one being watched */
const halt = v => { if (v) { v.onended = null; v.pause(); v.removeAttribute('src'); v.load(); } };
let warm = null; const warmUp = i => { const m = W.moments.list[i]; halt(warm); warm = null; if (!m?.clip) return; warm = document.createElement('video'); warm.muted = true; warm.preload = 'auto'; warm.src = m.clip; };
const showMoment = i => {
  mom = i; const m = W.moments.list[i], r = $('#reel'); halt(r.querySelector('video')); if (warm && !warm.src.endsWith(m.clip)) { halt(warm); warm = null; }
  r.innerHTML = (m.clip ? `<video src="${esc(m.clip)}"${m.still ? ` poster="${esc(m.still)}"` : ''} autoplay playsinline></video>` : '') + (m.silent ? '' : `<button id="sound">${SPEAKER(loud)}<span>${loud ? 'Sound on' : 'Tap for sound'}</span></button>`);
  const v = r.querySelector('video'); if (v && m.pos) v.style.objectPosition = `50% ${m.pos}`;
  if (v) { v.muted = !loud; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); v.onended = () => { if (here('moments')) showMoment((mom + 1) % W.moments.list.length); }; }
  if (!m.silent) $('#sound').onclick = () => { loud = !loud; chose = true; if (v) { v.muted = !loud; v.play().catch(() => {}); } $('#sound').innerHTML = SPEAKER(loud) + `<span>${loud ? 'Sound on' : 'Tap for sound'}</span>`; };
  press('[data-m]', k => k === i); setTimeout(() => { if (here('moments') && mom === i && v?.readyState === 4) warmUp((i + 1) % W.moments.list.length); }, 6000);
};
const showPersona = i => { who = i; const x = W.personas.list[i], mine = i === persona(); $('#hero>img').src = pic(x.img || 'art:' + x.face); $('#ptitle').textContent = mine ? `${name()}, ${W.personas.mine}` : W.personas.others; $('#pname').textContent = x.name; $('#pline').textContent = x.line; $('#persona').classList.toggle('mine', mine); press('[data-p]', k => k === i); pop($('#hero')); };
const verdict = n => { const p = n / max; return p === 1 ? 'Every single one. Are you the building?' : p > .85 ? 'Your seat knows you by name.' : p > .6 ? 'Consistent! The ushers save you a smile.' : p > .3 ? 'We saw you. We want to see more of you.' : 'Every Sunday counted. Come back soon.'; };
const song = n => W.songs.list.find(s => s.name === n);

const ruler = document.createElement('canvas').getContext('2d');
const pile = (names, sizes, wide, tall) => {
  ruler.font = '900 100px Figtree,system-ui,sans-serif';
  /* a long name breaks onto two lines at the space nearest its middle */
  names = names.map(t => { const gaps = [...t.matchAll(/ /g)].map(m => m.index).sort((a, b) => Math.abs(a - t.length / 2) - Math.abs(b - t.length / 2)); return t.length > 13 && gaps.length ? t.slice(0, gaps[0]) + '\n' + t.slice(gaps[0] + 1) : t; });
  const rows = t => t.split('\n'), z = names.map((t, i) => Math.min(sizes[i] || sizes.at(-1), wide / (Math.max(...rows(t).map(r => ruler.measureText(r).width)) / 100))), k = Math.min(1, tall / z.reduce((a, b, i) => a + b * 1.08 * rows(names[i]).length, 0));
  return names.map((t, i) => [t, +(z[i] * k).toFixed(2)]);
};
/* confetti, only while the names are on screen */
const confetti = on => { $('#confetti').innerHTML = !on || calm ? '' : Array.from({ length: 70 }, (_, i) => { const r = Math.random, s = 5 + r() * 8; return `<i style="left:${r() * 100}%;width:${s}px;height:${i % 3 ? s * 1.7 : s}px;border-radius:${i % 3 ? 2 : 50}${i % 3 ? 'px' : '%'};background:${['#F4FF52', '#FF5FA2', '#5FD0A5', '#3FE08A', '#FF9A2B', '#B3ADFF'][i % 6]};--x:${r() * 80 - 40}px;--t:${360 + r() * 720}deg;animation-duration:${3 + r() * 3.5}s;animation-delay:${(i < 45 ? r() * 1.4 : r() * 5).toFixed(2)}s"></i>`; }).join(''); };

function paint() {
  $$('.range').forEach(r => { const k = r.dataset.r, n = A[k] ?? 0, t = $(`[data-tally=${k}]`); t.querySelector('output').textContent = n; if (+r.value !== n) r.value = n; r.style.setProperty('--p', n / r.max * 100 + '%'); t.querySelector('b').textContent = k === 'services' ? (n ? verdict(n) : W.sundays.start) : n ? W.guess.done : W.guess.start; });
  $$('[data-own]').forEach(f => { const q = f.dataset.own, i = f.querySelector('input'), mine = A[q] && !W[q].list.some(x => x.text === A[q]); f.classList.toggle('mine', !!mine); if (document.activeElement !== i) i.value = mine ? A[q] : ''; });
  if (document.activeElement !== $('#who')) $('#who').value = demo ? '' : A.name;
  $$('[data-q]').forEach(b => { const q = b.dataset.q, v = W[q].list[b.dataset.o].text; b.setAttribute('aria-pressed', q === 'relive' ? A.events[0] === v : A[q] === v); });
  /* the story */
  $('#dear').textContent = `${W.cover.dear} ${name()},`;
  $('#made').textContent = W.numbers.list[0].label + '.' + (A.services == null ? '' : ` ${demo ? name() : 'You'} made ${A.services}.`);
  const real = +W.count.n || 0, off = Math.abs(real - A.guess), g = $('#count'); $('#total').innerHTML = `<b data-n="${real || A.guess || ''}">${real || A.guess || ''}</b>`;
  g.querySelector('.lead').textContent = real ? W.count.unit : W.count.wait;
  g.querySelector('.ask').textContent = !real || !A.guess ? '' : demo ? `${name()} guessed ${A.guess}.` : off === 0 ? `You guessed ${A.guess}. Spot on. Were you counting?` : `You guessed ${A.guess}. ${off <= 10 ? 'So close!' : A.guess < real ? 'We went live more than you thought.' : 'You were generous.'}`;
  $$('[data-th]').forEach(e => e.classList.toggle('mine', [A.turned, A.grew, A.pass].includes(e.dataset.th)));
  $$('[data-w]').forEach(e => { const k = e.dataset.w; e.parentNode.hidden = !A[k]; e.querySelector('strong').textContent = A[k]; const p = pic(W[k].list.find(x => x.text === A[k])?.img || W.growth.img), m = e.querySelector('img'); if (m.getAttribute('src') !== p) m.src = p; if (k === 'pass') e.querySelector('small').textContent = A.how; });
  $$('[data-s]').forEach(e => e.classList.toggle('mine', e.dataset.s === A.saying));
  $$('[data-e]').forEach((b, i) => { const k = A.events.indexOf(W.calendar.list[i].name); b.setAttribute('aria-pressed', k >= 0); b.classList.toggle('first', k === 0); b.querySelector('.tick b').textContent = k >= 0 ? k + 1 : ''; });
  $$('[data-g]').forEach(b => { const k = A.songs.indexOf(b.dataset.g); b.setAttribute('aria-pressed', k >= 0); b.querySelector('.heart span').textContent = k >= 0 ? k + 1 : ''; });
  const top = song(A.songs[disc] || A.songs[0]) || W.songs.list[0]; if ($('#disc img').getAttribute('src') !== pic(top.img)) $('#disc img').src = pic(top.img);
  $$('#bands li').forEach((l, i) => { const on = i === team, sent = A.love.includes(W.teams.list[i].name); l.classList.toggle('open', on); l.classList.toggle('sent', sent); l.querySelector('.name').setAttribute('aria-expanded', on); l.querySelector('.more').inert = !on; l.querySelector('[data-love]').textContent = sent ? 'Love sent ♥' : 'Send love'; });
  $('#bloopers').classList.toggle('out', dark); $('#nepa').textContent = dark ? W.bloopers.on : W.bloopers.off;
  $$('.warm em').forEach(e => { e.lastChild.textContent = demo ? `${name()}'s pick` : W.themes.mine; }); $$('#sayings small').forEach(e => { e.lastChild.textContent = demo ? `${name()}'s favourite` : W.sayings.mine; });
  $('#send').hidden = $('#open').hidden = $('#pic').hidden = demo; $('#other').hidden = !demo; $('#again').textContent = demo ? W.find.mine : 'Start again';
  $('#open').setAttribute('aria-checked', !!pass.on); if (!$('#open').classList.contains('oops')) $('#open small').textContent = pass.on ? W.find.on.replace('{name}', name()) : W.find.off;
  $('#ctitle').textContent = demo ? `${name()}'s ${W.year} Wrapped` : `${name()}, ${W.card.title}`; $('#pic span').textContent = photo ? 'Change photo' : W.card.photo; press('[data-l]', i => i === A.look);
  /* the first name is the biggest; every name is sized to fit its line, and the whole pile to fit its space */
  $('#tags').innerHTML = A.tags.length ? pile(A.tags, [15, 10.5, 8.5, 7, 7, 7], 54, 38).map(([t, z], i) => `<button data-x="${i}" aria-label="Remove ${esc(t)}" style="font-size:calc(var(--u)*${z})">${esc(t)}<i>×</i></button>`).join('') : `<p>${esc(W.cta.empty)}</p>`;
  $('#own-tag input').placeholder = A.tags.length >= 6 ? W.cta.full : W.cta.ask;
  $('#names').innerHTML = pile(A.tags.length ? A.tags : W.loved.all, [27, 19, 15, 12, 12, 12], 82, 88).map(([t, z], i) => `<p class="in" style="--i:${i * 2 + 3};font-size:calc(var(--u)*${z})">${esc(t)}</p>`).join('');
  $('#from').textContent = `${W.loved.from} ${name()}`;
}

/* ---------- moving ---------- */
let cur = -1, busy = false;
const go = i => {
  if (i < 0 || i >= slides.length || i === cur) return;
  document.activeElement?.blur?.(); halt($('#reel video')); $('#reel').innerHTML = ''; if (warm && i > slides.findIndex(s => s.id === 'moments')) { halt(warm); warm = null; }
  els.forEach((e, k) => { e.classList.toggle('back', i < cur); e.classList.toggle('was', k === cur); e.classList.toggle('on', k === i); e.inert = k !== i; });
  cur = i; const id = slides[i].id, story = i >= FIRST, from = story ? FIRST : 0, to = story ? slides.length : FIRST;
  $('#bars').innerHTML = slides.slice(from, to).map((_, k) => `<i><b style="transform:scaleX(${from + k <= i ? 1 : 0})"></b></i>`).join('');
  $('#top').style.setProperty('--tc', slides[i].fg === 'white' ? '#fff' : '#120718');
  $('#prev').disabled = !i; $('#next').disabled = i === slides.length - 1;
  if (id === 'hello') els[0].classList.remove('open'); else search(false); $('#letter').inert = true;
  if (['numbers', 'count', 'themes', 'series'].includes(id)) countUp(els[i]);
  if (id === 'persona') showPersona(persona());
  if (i === FIRST) { warmUp(0); W.moments.list.forEach(m => { if (m.still) new Image().src = m.still; }); }
  if (id === 'moments') showMoment(0);
  confetti(id === 'loved');
  if (id === 'card') makeCard();
  scenes(); try { history.replaceState(null, '', '#' + id); } catch {}
};
const openSeal = () => { if (els[0].classList.contains('open')) return; els[0].classList.add('open'); $('#letter').inert = false; if (matchMedia('(hover:hover)').matches) setTimeout(() => { if (here('hello')) $('#who').focus({ preventScroll: true }); }, 1100); };
const answered = () => { const id = slides[cur].id; return !slides[cur].ask || (id === 'hello' ? !!A.name && !demo : id === 'sundays' ? A.services != null : id === 'relive' ? !!A.events.length : !!A[id]); };
const next = () => {
  if (busy || !$('#find').hidden) return;
  if (here('hello') && !els[0].classList.contains('open')) return openSeal();
  if (!answered()) { const e = $(here('hello') ? '#letter .say' : here('sundays') || here('guess') ? `#${slides[cur].id} .btn` : `#${slides[cur].id} .opts`); e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge'); return; }
  go(cur + (demo && slides[cur + 1]?.id === 'cta' ? 2 : 1));
};
const prev = () => { if (busy || !$('#find').hidden) return; if (demo && cur === FIRST) return home(true); go(cur - (demo && slides[cur - 1]?.id === 'cta' ? 2 : 1)); };

/* tap right or left, or swipe */
let down = null; const live = 'button,input,select,label,a,form,#shotcard,#top,#shot,#find,.tally';
stage.addEventListener('pointerdown', e => { if (e.target.closest(live)) return; if (document.activeElement?.matches('input:not([type=range])')) { document.activeElement.blur(); return; } down = { x: e.clientX, t: performance.now() }; });
/* a swipe may also start on a button; it then counts as a swipe and not as a press */
let start = null, swiped = false;
stage.addEventListener('pointerdown', e => { swiped = false; start = e.target.closest('input,#shot,#find') ? null : { x: e.clientX, y: e.clientY }; });
stage.addEventListener('click', e => { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
addEventListener('pointerup', e => {
  const s = start, d = down; start = down = null; if (!s) return;
  const dx = e.clientX - s.x, dy = e.clientY - s.y, r = stage.getBoundingClientRect(), x = e.clientX - r.left;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { swiped = true; setTimeout(() => { swiped = false; }, 60); dx < 0 ? next() : prev(); }
  else if (d && Math.abs(dy) < 45 && performance.now() - d.t < 350) x < r.width * .3 ? prev() : next();
});
addEventListener('pointercancel', () => { start = down = null; });
stage.addEventListener('dragstart', e => e.preventDefault());
stage.addEventListener('contextmenu', e => { if (!e.target.closest('#shotcard,input')) e.preventDefault(); });
addEventListener('keydown', e => { if (e.target.closest?.('input')) return; if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); });
$('#next').onclick = next; $('#prev').onclick = prev; $('#seal').onclick = openSeal;

/* ---------- the questions ---------- */
const leaveDemo = () => { if (!demo) return; demo = false; A = own(); };

/* ---------- finding a friend, and letting friends find you ---------- */
const API = (/(^localhost|vercel\.app)$/.test(location.hostname) ? '' : W.find.site) + '/api/wrapped';
const ask = async (url, body) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(url, { signal: c.signal, ...(body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}) }); if (!r.ok) throw r.status; return await r.json(); } finally { clearTimeout(t); } };
const say = (title, line, face = 'smile', n = '') => { const q = s => s.replace('{name}', n); $('#find h2').textContent = q(title); $('#find .ask').textContent = q(line); $('#find>img').src = pic('art:' + face); $('#hits').innerHTML = ''; };
const search = on => { $('#find').hidden = !on; $('#skip').hidden = $('#hint').hidden = on; $('#env').inert = on; if (here('hello')) $('#top').style.setProperty('--tc', on ? '#fff' : '#120718'); if (on) { say(W.find.title, W.find.line); $('#find input').value = ''; if (matchMedia('(hover:hover)').matches) $('#find input').focus({ preventScroll: true }); } };
/* back to the member's own answers */
const home = find => { leaveDemo(); paint(); go(0); search(!!find); };
/* only the shapes this page expects, whatever comes back */
const tidy = w => { const s = (v, n = 120) => typeof v === 'string' ? v.slice(0, n) : '', l = (v, n) => Array.isArray(v) ? v.filter(x => typeof x === 'string').slice(0, n) : [], d = v => Number.isFinite(v) ? v : null; return { ...BLANK, name: s(w.name, 16), services: d(w.services), guess: d(w.guess), look: CARD.LOOKS[w.look] ? w.look : 0, ...Object.fromEntries(['where', 'word', 'without', 'saying', 'turned', 'grew', 'pass', 'how'].map(k => [k, s(w[k])])), events: l(w.events, 12), songs: l(w.songs, 12), tags: l(w.tags, 6) }; };
const view = w => { demo = true; photo = ''; disc = 0; A = tidy(w); search(false); paint(); go(FIRST); };
$('#skip').onclick = () => search(true); $('#fback').onclick = () => { search(false); openSeal(); };
$('#find form').onsubmit = async e => {
  e.preventDefault(); const i = $('#find input'), b = $('#find form button'), n = i.value.trim(); if (!n) return i.focus(); if (b.disabled) return; i.blur(); b.disabled = true; b.textContent = W.find.wait;
  try {
    const { list } = await ask(`${API}?name=${encodeURIComponent(n)}`); if ($('#find').hidden) return;
    if (!list.length) { say(W.find.none, W.find.noneLine, 'ghost', n); i.value = ''; }
    else if (list.length === 1) view(list[0].w);
    else { say(W.find.many, W.find.manyLine, 'smile', n); const all = list.map(x => tidy(x.w)); $('#hits').innerHTML = all.map((w, k) => { const was = A; A = w; const p = W.personas.list[persona()]; A = was; return `<button data-h="${k}"><img src="${esc(pic(p.img || 'art:' + p.face))}" alt=""><span><strong>${esc(w.name)}</strong>${esc(p.name)}${w.services ? `, ${w.services}\u00a0Sundays` : ''}</span>${CHEV}</button>`; }).join(''); $$('[data-h]').forEach(h => h.onclick = () => view(all[h.dataset.h])); }
  } catch { window.claude ? say(W.find.away, W.find.site.replace('https://', ''), 'runner') : say(W.find.error, W.find.errorLine, 'runner'); }
  finally { b.disabled = false; b.textContent = W.find.button; }
};
/* sharing is off until the member turns it on. The key that allows changes stays on this phone */
const later = () => { if (demo || !pass.on) return; clearTimeout(wait); wait = setTimeout(() => put().catch(() => {}), 1500); };
const note = () => { try { localStorage.setItem(PASS, JSON.stringify(pass)); } catch {} };
const put = async () => { if (demo || !A.name) return; if (pass.name && pass.name !== A.name) await ask(API, { id: pass.id, key: pass.key, name: pass.name, off: true }); const { name, services, where, word, without, saying, guess, turned, grew, pass: taking, how, events, songs, tags, look } = A; await ask(API, { id: pass.id, key: pass.key, w: { name, services, where, word, without, saying, guess, turned, grew, pass: taking, how, events, songs, tags, look } }); pass.name = A.name; note(); };
const pull = async () => { clearTimeout(wait); if (pass.name) await ask(API, { id: pass.id, key: pass.key, name: pass.name, off: true }); pass = { ...fresh() }; note(); };
$('#open').onclick = async () => { const b = $('#open'); if (b.disabled) return; b.disabled = true; b.classList.remove('oops'); const on = !pass.on; pass.on = on; paint(); try { if (on) await put(); else await pull(); note(); } catch { pass.on = !on; b.classList.add('oops'); b.querySelector('small').textContent = W.find.fail; } b.disabled = false; paint(); if (on && pass.on) hearts(b); };
$('#letter').onsubmit = e => { e.preventDefault(); const v = $('#who').value.trim(); if (!v) { $('#who').placeholder = "Don't be shy"; $('#who').focus(); return; } leaveDemo(); set('name', v); go(1); };
/* the number follows the finger anywhere on the line; some phones only let you drag the logo itself */
$$('.range').forEach(r => {
  const k = r.dataset.r, slide = e => { const b = r.getBoundingClientRect(), v = Math.round(Math.min(1, Math.max(0, (e.clientX - b.left - 28) / (b.width - 56))) * r.max); if (v !== (A[k] ?? 0)) set(k, v || null); };
  r.addEventListener('input', () => set(k, +r.value || null));
  r.addEventListener('pointerdown', e => { r.setPointerCapture?.(e.pointerId); slide(e); });
  r.addEventListener('pointermove', e => { if (e.buttons) slide(e); });
});
$('[data-lock=services]').onclick = () => { if (!A.services) return next(); if (A.services === max) hearts($('[data-tally=services]')); setTimeout(() => { if (here('sundays')) go(cur + 1); }, A.services === max ? 700 : 0); };
$('[data-lock=guess]').onclick = next;
$$('[data-own]').forEach(f => f.onsubmit = e => { e.preventDefault(); const q = f.dataset.own, i = f.querySelector('input'), v = i.value.trim(); if (!v) { i.focus(); return; } i.blur(); set(q, v); next(); });
/* pick an answer: the seal stamps it, its picture fills the screen, then the story moves on */
$$('[data-q]').forEach(b => b.onclick = () => {
  if (busy) return;  busy = true; const q = b.dataset.q, x = W[q].list[b.dataset.o], at = cur;
  if (q === 'relive') set('events', [x.text, ...A.events.slice(1).filter(e => e !== x.text)]); else set(q, x.text);
  const done = () => { if (!busy) return; busy = false; if (cur === at) go(cur + 1); const s = $('#shot'); s.classList.add('bye'); setTimeout(() => { s.hidden = true; s.classList.remove('bye'); }, 320); };
  setTimeout(() => {
    if (!x.img) return done();
    const s = $('#shot'), all = [x.full || x.img, ...(x.more || [])], t = setTimeout(done, 1700 + (all.length - 1) * 350); s.className = x.img.startsWith('art:') ? 'drawn' : slides[at].warm ? 'warm' : ''; s.innerHTML = `${all.map((p, i) => `<img src="${esc(pic(p))}" alt="" style="--d:${i * .65}s">`).join('')}<div><span>${SEAL}</span><p>${esc(x.text)}</p>${x.credit ? `<small>${esc(x.credit)}</small>` : ''}</div>`; s.hidden = false; s.onclick = () => { clearTimeout(t); done(); };
  }, x.img ? 380 : 750);
});

/* ---------- the story ---------- */
$$('[data-p]').forEach(b => b.onclick = () => showPersona(+b.dataset.p));
/* tapping a moment plays its video with sound, unless the member has already used the sound button */
$$('[data-m]').forEach(b => b.onclick = () => { if (!chose) loud = true; showMoment(+b.dataset.m); });
$$('[data-e]').forEach(b => b.onclick = () => flip('events', W.calendar.list[b.dataset.e].name));
$$('[data-g]').forEach(b => b.onclick = () => { const n = b.dataset.g; flip('songs', n); disc = Math.max(0, A.songs.indexOf(n)); paint(); });
/* with a mouse, a folder opens as you move onto it (the short wait stops flicker when passing over); on a phone, tap */
let peek = 0; const showTeam = i => { team = i; paint(); };
$$('[data-t]').forEach(b => b.onclick = () => showTeam(+b.dataset.t));
$$('#bands li').forEach((l, i) => { l.onpointerenter = e => { if (e.pointerType !== 'mouse') return; clearTimeout(peek); if (i !== team) peek = setTimeout(() => showTeam(i), 70); }; l.onpointerleave = () => clearTimeout(peek); });
$$('[data-love]').forEach(b => b.onclick = () => { const n = W.teams.list[b.dataset.love].name; if (!A.love.includes(n)) set('love', [...A.love, n]); hearts(b); });
$('#nepa').onclick = () => { dark = !dark; paint(); };
function hearts(el) {
  if (calm) return; const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
  for (let i = 0; i < 9; i++) { const h = document.createElement('div'); h.className = 'fly'; h.innerHTML = HEART; h.style.cssText = `left:${r.left - s.left + r.width * Math.random()}px;top:${r.top - s.top}px;--dx:${Math.random() * 120 - 60}px;--r:${Math.random() * 90 - 45}deg;animation-delay:${i * .05}s;fill:${['#E0112B', '#FF5FA2', '#F4FF52'][i % 3]}`; stage.append(h); setTimeout(() => h.remove(), 1700); }
}

/* ---------- card ---------- */
let blob = null, job = 0;
/* on claude.ai a page may only save files through Claude, and only for some viewers; the others press and hold the card */
const hosted = !!window.claude?.use; let saver = null;
if (hosted) {
  $('#save').hidden = true;
  window.claude.use('downloads').then(d => { saver = d; $('#save').hidden = !d; }).catch(() => {});
  $('#save').onclick = async e => { e.preventDefault(); try { await saver.save({ filename: 'my-loveseal-wrapped.png', data: blob }); } catch { $('#tip').textContent = 'Not saved. You can also press and hold the card.'; } };
}
const makeCard = async () => {
  const my = ++job, p = W.personas.list[persona()], one = A.events.length === 1, ev = A.events.map(n => W.calendar.list.find(x => x.name === n)?.card || n);
  const c = await CARD.draw({
    look: A.look, year: W.year, tagline: W.numbers.title, photo: photo || ART.poster(p.face),
    blocks: [
      one ? { name: 'Top Moment', value: ev[0] } : { name: 'Top Moments', items: ev },
      A.songs.length === 1 ? { name: 'Top Song', value: A.songs[0] } : { name: 'Top Songs', items: A.songs },
      { name: 'Sundays Made', value: A.services ?? '' },
      { name: `${name()} Is`, value: p.name }
    ],
    love: A.tags,
    spare: [{ name: "Can't Unhear", value: A.saying }, { name: 'Thanksgiving Needs', value: A.without }]
  });
  const b = await new Promise(r => c.toBlob(r)); if (my !== job) return;
  blob = b; const url = c.toDataURL('image/png'), i = $('#shotcard'); i.src = url; i.alt = summary(); pop(i); $('#save').href = url;
  $('#share').hidden = hosted || !navigator.canShare?.({ files: [new File([blob], 'a.png', { type: 'image/png' })] });
};
$$('[data-l]').forEach(b => b.onclick = () => { set('look', +b.dataset.l); makeCard(); });
$('#pic input').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const url = URL.createObjectURL(f), i = new Image(); i.onload = () => { if (photo) URL.revokeObjectURL(photo); photo = url; paint(); makeCard(); }; i.onerror = () => { URL.revokeObjectURL(url); $('#pic span').textContent = 'Try a JPG or PNG'; }; i.src = url; };
$('#share').onclick = () => navigator.share({ files: [new File([blob], 'my-loveseal-wrapped.png', { type: 'image/png' })] }).catch(() => {});

/* ---------- words to copy or send ---------- */
const rows = () => [['Sundays', A.services == null ? '' : `${A.services} of ${max}`], ['Persona', W.personas.list[persona()].name], ['Saying I can\'t unhear', A.saying], ['Would relive', A.events.join(', ')], ['Top songs', A.songs.join(', ')], ['What turned me', A.turned], ['What grew me', A.grew], ['Taking to 2027', A.pass], ['Made my year', A.tags.join(', ')]].filter(r => r[1]).map(r => r.join(': '));
const summary = () => [`${name()}'s LoveSeal ${W.year} Wrapped`, ...rows()].join('\n');
const copy = async (b, text, ok) => { const was = b.dataset.t0 ??= b.textContent; try { await navigator.clipboard.writeText(text); b.textContent = ok; } catch { b.textContent = "Couldn't copy"; } setTimeout(() => { b.textContent = was; }, 2200); };
$('#words').onclick = e => copy(e.currentTarget, summary(), 'Copied');
$('#copy').onclick = e => copy(e.currentTarget, (A.tags.length ? A.tags.join(', ') + ': ' : '') + W.cta.caption, 'Copied. Tag them!');
$('#own-tag').onsubmit = e => { e.preventDefault(); const i = $('#own-tag input'), v = i.value.trim(); if (!v) { i.focus(); return; } i.value = ''; if (A.tags.length >= 6) return i.blur(); if (!A.tags.includes(v)) { set('tags', [...A.tags, v]); pop($('#heart')); hearts($('#heart')); } };
$('#cheer').onclick = () => { const v = $('#own-tag input').value.trim(); if (v) $('#own-tag').requestSubmit(); go(cur + 1); };
$('#tags').onclick = e => { const b = e.target.closest('[data-x]'); if (b) set('tags', A.tags.filter((_, i) => i !== +b.dataset.x)); };
$('#send').onclick = () => { const more = [['Live broadcasts, my guess', A.guess], ['How I will share it', A.how], ['7:30 on Sunday', A.where], ['When the word gets intense', A.word], ['Thanksgiving needs', A.without], ['Sent love to', A.love.join(', ')]].filter(r => r[1]).map(r => r.join(': ')); $('#send').href = `https://wa.me/${String(W.cta.sendTo).replace(/\D/g, '')}?text=${encodeURIComponent([summary(), ...more].join('\n'))}`; };
$('#mycard').onclick = () => go(slides.findIndex(s => s.id === 'card'));
$('#other').onclick = () => home(true);
$('#again').onclick = () => { if (demo) return home(); if (pass.on || pass.name) pull().catch(() => {}); demo = false; A = { ...BLANK }; dark = false; team = disc = 0; if (photo) URL.revokeObjectURL(photo); photo = ''; try { localStorage.removeItem(KEY); } catch {} paint(); go(0); };

/* ---------- start ---------- */
paint(); document.fonts?.load('900 40px Figtree').then(paint).catch(() => {});
const fromHash = () => Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));
addEventListener('hashchange', () => go(fromHash())); go(fromHash());
/* fetch the question pictures early, so each one is ready when it fills the screen */
addEventListener('load', () => setTimeout(() => ['turned', 'grew', 'pass', 'how', 'where', 'word', 'without', 'saying', 'relive'].forEach(q => W[q].list.forEach(x => [x.img, x.full, ...(x.more || [])].forEach(p => { if (p) new Image().src = pic(p); }))), 500));
}
