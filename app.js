{
const W = window.WRAP, C = W.colours, ART = window.ART, CARD = window.CARD, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], stage = $('#stage');
for (const k in C) document.documentElement.style.setProperty('--' + k, C[k]);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HEART = '<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33C-6 14 4 2 12 3c5 0 7 4 8 7 1-3 3-7 8-7 8-1 18 11-8 30Z"/></svg>';
const SEAL = '<img src="images/seal.png" alt="">';

/* ---------- answers: kept on this phone only ---------- */
const KEY = 'loveseal-answers-' + W.year;
let A = { name: '', services: null, persona: -1, moment: '', saying: '', events: [], songs: [], love: [], funny: '', where: '', word: '', without: '', tags: [], look: 0 };
try { A = { ...A, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (A.relive) { A.events = [A.relive, ...A.events.filter(x => x !== A.relive)]; A.relive = undefined; }   // saved when this was its own slide
const set = (k, v) => { A[k] = v; try { localStorage.setItem(KEY, JSON.stringify(A)); } catch {} paint(); };
const flip = (k, v) => set(k, A[k].includes(v) ? A[k].filter(x => x !== v) : [...A[k], v]);
let photo = '';   // the member's own picture, never stored or sent

/* ---------- slides ---------- */
const max = +W.numbers.list[0].n || 52;
const foot = note => `<div class="foot"><span>${SEAL}LoveSeal</span>${note ? `<span>${esc(note)}</span>` : ''}</div>`;
const li = (list, f) => list.map((x, i) => `<li class="in" style="--i:${i + 1}">${f(x, i)}</li>`).join('');
const say = (id, label, len = 70, btn = 'Add') => `<form class="say" id="${id}"><input aria-label="${esc(label)}" placeholder="${esc(label)}" maxlength="${len}" autocomplete="off" enterkeyhint="done"><button>${btn}</button></form>`;
const BANDS = [['#FF5FA2', '#120718'], ['#3B2BFF', '#fff'], ['#F4FF52', '#120718'], ['#EF6650', '#120718'], ['#B3ADFF', '#120718']];
const CHEV = '<svg class="chev" viewBox="0 0 12 20" aria-hidden="true"><path d="m2 2 8 8-8 8"/></svg>';
/* a question slide: one question, a few big answers, then straight on */
const quiz = (id, bg, fg) => ({ id, bg, fg, quiz: true, html: `
    <div class="main"><h2 class="in">${esc(W[id].title)}</h2><div class="opts">${W[id].list.map((x, i) => `<button class="in" style="--i:${i + 1}" data-q="${id}" data-o="${i}"><span>${esc(x.text)}</span>${CHEV}${SEAL}</button>`).join('')}</div></div>${foot('')}` });

/* a gap in the sentence: the span sets the width, the field sits on top of it */
const slot = (k, field) => `<label class="slot" id="s-${k}"><span></span>${field}</label>`;

const slides = [
  { id: 'hello', bg: 'coral', fg: 'night', html: `
    <div class="main"><h2 class="big in">${esc(W.opener.hello)}</h2><p class="lead in" style="--i:2">${esc(W.opener.line)}</p></div>
    <div id="env"><svg viewBox="0 0 160 108" aria-hidden="true"><defs>${ART.DEFS}</defs><rect width="160" height="108" rx="5" fill="#C9367A"/><rect x="3" y="3" width="154" height="60" fill="url(#sun)"/></svg>
      <form id="letter"><label class="ask" for="who">${esc(W.opener.ask)}</label><div class="say"><input id="who" placeholder="Your first name" maxlength="18" autocomplete="given-name" enterkeyhint="go"></div><button class="btn">Let's go</button></form>
      <svg viewBox="0 0 160 108" aria-hidden="true"><path d="M0 5L74 60Q80 64 86 60L160 5V103a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z" fill="#FFB5D2"/><path d="M1 106L70 54Q80 47 90 54L159 106Q157 108 155 108H5Q3 108 1 106Z" fill="#FFD0E2"/></svg><svg id="fsvg" viewBox="0 0 160 108" aria-hidden="true"><path id="flap" d="M0 5a5 5 0 0 1 5-5H155a5 5 0 0 1 5 5L88 62Q80 68 72 62Z" fill="#FF9CC4"/></svg>
      <button id="seal" aria-label="Break the seal and open">${SEAL}${SEAL}</button></div><p id="hint">${esc(W.opener.hint)}</p>` },

  { id: 'numbers', bg: 'grape', fg: 'white', secs: 13, steps: W.numbers.list.length, html: `
    <div class="main"><h2 class="in">${esc(W.numbers.title)}</h2><div id="num" aria-live="off"></div>
    <div id="dots">${W.numbers.list.map((x, i) => `<button data-n="${i}" aria-label="${esc(x.label)}"></button>`).join('')}</div>
    <div id="you" class="in" style="--i:3"><label class="ask" for="range">${esc(W.numbers.ask)}</label><div><output>0</output><input id="range" type="range" min="0" max="${max}" value="0"></div><p class="sm" id="verdict"></p></div></div>${foot(W.numbers.note)}` },

  quiz('where', 'lemon', 'night'),
  quiz('word', 'coral', 'night'),

  { id: 'persona', bg: 'mint', fg: 'night', html: `
    <div class="main"><h2 class="in" id="ptitle"></h2><div id="hero" class="in" style="--i:1"><img alt=""><span id="stamp">${SEAL}</span></div>
    <div><p class="big" id="pname"></p><p id="pline"></p></div><button class="btn" id="me"></button>
    <div id="faces">${W.personas.list.map((x, i) => `<button data-p="${i}" aria-label="${esc(x.name)}"><img src="${ART.poster(x.face)}" alt=""></button>`).join('')}</div></div>${foot('')}` },

  { id: 'moments', bg: 'night', fg: 'white', secs: 22, steps: W.moments.list.length, html: `
    <div id="reel"></div><div class="main"><h2 class="in">${esc(W.moments.title)}</h2><div id="cap"></div>
    <div id="picks">${W.moments.list.map((x, i) => `<button data-m="${i}" aria-label="Moment ${i + 1}: ${esc(x.name)}">${i + 1}</button>`).join('')}</div>
    <div class="stack"><button class="btn hi" id="fave"></button>${say('own-moment', W.moments.ask)}</div></div>${foot(W.moments.note)}` },

  { id: 'sayings', bg: 'mustard', fg: 'night', html: `
    <div class="main"><h2 class="in">${esc(W.sayings.title)}</h2><ol class="rank">${li(W.sayings.list, (x, i) => x ? `<button data-s="${i}" class="${/h{4}/.test(x) ? 'scream' : ''}"><span class="no">${i + 1}</span><q>${esc(x)}</q></button>` : `<button data-open><span class="no">${i + 1}</span><span class="empty">${esc(W.sayings.empty)}</span></button>`)}</ol>
    <div class="stack in" style="--i:7"><p class="ask">${esc(W.sayings.ask)}</p>${say('own-saying', 'Tap one above, or type yours', 60)}</div></div>${foot(W.sayings.note)}` },

  { id: 'calendar', bg: 'lilac', fg: 'night', html: `
    <div class="main"><div><h2 class="in">${esc(W.calendar.title)}</h2><p class="ask in" id="there" style="margin-top:8px"></p></div><ol class="rank">${li(W.calendar.list, (x, i) => `<button data-e="${i}"><span class="pic"><img src="${esc(x.img || 'images/seal.png')}" alt=""></span><span class="sm"><strong>${esc(x.name)}</strong>${esc(x.line)}</span><span class="tick">${SEAL}<b></b></span></button>`)}</ol></div>${foot(W.calendar.note)}` },

  { id: 'songs', bg: 'pink', fg: 'night', html: `
    <div class="main"><div id="deck"><h2 class="in">${esc(W.songs.title)}</h2><p class="ask">${esc(W.songs.ask)}</p><div id="disc"><img alt=""></div></div>
    <ol class="rank" id="songlist"></ol>${say('own-song', W.songs.own, 40)}</div>${foot(W.songs.note)}` },

  quiz('without', 'royal', 'white'),

  { id: 'teams', bg: 'night', fg: 'white', html: `
    <div class="hd"><h2 class="in">${esc(W.teams.title)}</h2><p class="ask in" style="--i:1">${esc(W.teams.ask)}</p></div>
    <ul id="bands">${W.teams.list.map((x, i) => `<li class="in" style="--i:${i + 2};--b:${BANDS[i % 5][0]};--t:${BANDS[i % 5][1]}"><button class="name" data-t="${i}">${esc(x.name)}<i>${HEART}</i></button>
      <div class="more"><div><div class="info"><p>${esc(x.line)}</p><button class="btn" data-love="${i}"></button></div><img src="${esc(x.img || 'images/seal.png')}" alt=""></div></div></li>`).join('')}</ul>${foot(W.teams.note)}` },

  { id: 'bloopers', bg: 'coral', fg: 'night', html: `
    <div class="main"><h2 class="in">${esc(W.bloopers.title)}</h2>
    <div class="row in" style="--i:1">${ART.BLOOP.mic}<p aria-label="${esc(W.bloopers.mic)}">${W.bloopers.mic.split(' ').map((w, i) => `<span class="${i % 2 ? 'cut' : ''}" style="animation-delay:${1 + i * .17}s">${esc(w)}</span>`).join(' ')}</p></div>
    <div class="row in dark" style="--i:3">${ART.BLOOP.lights}<p>${esc(W.bloopers.lights)}</p></div>
    <div class="row in" style="--i:5">${ART.BLOOP.rug}<p>${esc(W.bloopers.rug)}</p></div>
    <div class="stack in" style="--i:7"><p class="ask">${esc(W.bloopers.ask)}</p>${say('own-funny', 'Tell us, we can take it', 120)}<p class="sm" id="held" style="font-weight:800">${esc(W.bloopers.end)}</p></div></div>${foot('')}` },

  { id: 'yours', bg: 'lemon', fg: 'night', html: `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="heart" clipPathUnits="objectBoundingBox"><path d="M.5 .97C.42 .88 .02 .66 .02 .33C.02 .14 .15 .04 .28 .04C.38 .04 .46 .1 .5 .19C.54 .1 .62 .04 .72 .04C.85 .04 .98 .14 .98 .33C.98 .66 .58 .88 .5 .97Z"/></clipPath></svg>
    <div class="main"><div class="hd"><h2 class="in">${esc(W.yours.title)}</h2><label id="pic" class="in" style="--i:1"><img alt=""><span></span><input type="file" accept="image/*" aria-label="Add your photo"></label></div>
    <form autocomplete="off"><p id="lib" class="in" style="--i:2">I'm <span class="nb">${slot('name', '<input id="f-name" maxlength="18" aria-label="First name">')},</span> <span class="nb">${slot('persona', `<select id="f-persona" aria-label="My persona"><option value="-1">pick a persona</option>${W.personas.list.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join('')}</select>`)}.</span> I made it to ${slot('services', '<input id="f-services" inputmode="numeric" maxlength="3" aria-label="Services attended">')} services, I'd relive ${slot('relive', `<select id="f-relive" aria-label="The moment I'd relive"><option value="">pick a moment</option>${W.calendar.list.map(x => `<option>${esc(x.name)}</option>`).join('')}</select>`)} and my song was <span class="nb">${slot('song', '<select id="f-song" aria-label="My top song"></select>')}.</span></p>
    <p class="sm in" style="--i:3">${esc(W.yours.line)}</p><button class="btn in" style="--i:4" id="make">${esc(W.yours.button)}</button></form></div>${foot('')}` },

  { id: 'closer', bg: 'night', fg: 'white', secs: 8, html: `
    <img class="ph" src="${esc(W.closer.img)}" alt=""><div class="main"><p class="big in" style="--i:2">${esc(W.closer.big)}</p><p class="lead in" style="--i:7">${esc(W.closer.line)}</p></div>${foot(W.closer.note)}` },

  { id: 'cta', bg: 'mint', fg: 'night', html: `
    <div class="main"><p class="big in" style="--i:1">${esc(W.cta.big)}</p><div class="stack in" style="--i:3"><div id="tags"></div>${say('own-tag', W.cta.ask, 24)}</div>
    <p class="lead in" style="--i:4">${esc(W.cta.line)}</p>
    <div class="two in" style="--i:5"><button class="btn wide" id="copy">Copy a caption</button><button class="btn w" id="send">Send in my answers</button><button class="btn w" id="mycard">See my card</button></div><button class="btn in" id="again" style="--i:6;background:none;color:inherit;min-height:44px">Watch again</button></div>${foot('')}` }
];

stage.insertAdjacentHTML('beforeend', slides.map((s, i) => `<section class="s" id="${s.id}" aria-label="Slide ${i + 1} of ${slides.length}" style="--bg:var(--${s.bg});--fg:var(--${s.fg})">${ART.SCENES[s.id] ? '<canvas class="a k" width="0" height="0"></canvas><canvas class="a n" width="0" height="0"></canvas>' : ''}${s.html}</section>`).join('') +
  `<div id="sheet" role="dialog" aria-modal="true" aria-label="Your card" hidden><img id="card" alt="Your LoveSeal Wrapped card"><div id="looks">${CARD.LOOKS.map((l, i) => `<button data-l="${i}" aria-label="${l.name}" style="background:linear-gradient(135deg,${l.bg} 34%,${l.band} 34% 67%,${l.pop} 67%)"></button>`).join('')}</div><p id="tip">Press and hold the card to save it, then post it to your story.</p><div><button class="btn hi" id="share" hidden>Share</button><a class="btn w" id="save" download="my-loveseal-wrapped.png">Save</a><button class="btn" id="close" style="box-shadow:inset 0 0 0 2px #fff">Back</button></div></div>`);
$('#bars').innerHTML = slides.map(() => '<i><b></b></i>').join('');
const els = slides.map(s => document.getElementById(s.id)), bars = $$('#bars b');

/* collages are drawn when needed and dropped when far away, to stay light on phones */
const scene = i => {
  const s = slides[i]; if (!s || !ART.SCENES[s.id]) return;
  const [k, n] = els[i].querySelectorAll('.a'), b = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.round(b.width * 1.08 * d), h = Math.round(b.height * 1.08 * d);
  if (!w || (k.width === w && k.height === h)) return;
  [[k, 'back'], [n, 'front']].forEach(([c, f]) => { c.width = w; c.height = h; const g = c.getContext('2d'), z = w / 108; g.scale(z, z); g.translate(4, h / z * .04 / 1.08); ART.SCENES[s.id][f](g, h / z / 1.08); });
};
const scenes = () => { slides.forEach((s, i) => { if (Math.abs(i - cur) > 1) els[i].querySelectorAll('.a').forEach(c => { c.width = c.height = 0; }); }); scene(cur); setTimeout(() => { scene(cur + 1); scene(cur - 1); }, 600); };
addEventListener('resize', () => scenes());

/* ---------- pieces that change ---------- */
let num = 0, mom = 0, who = Math.max(0, A.persona), team = 0, disc = 0, count = 0;
const pop = el => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
const showNum = i => {
  num = i; const x = W.numbers.list[i], n = +x.n, box = $('#num'), my = ++count;
  box.innerHTML = `${x.img ? `<img src="${esc(x.img)}" alt="">` : ''}<b>${esc(Number.isFinite(n) ? n.toLocaleString('en') : x.n)}</b><span>${esc(x.label)}</span>`; pop(box);
  $$('[data-n]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  if (!Number.isFinite(n) || calm) return;
  const t0 = performance.now(), b = box.querySelector('b'), step = t => { if (my !== count) return; const k = Math.min(1, Math.max(0, (t - t0) / 900)); b.textContent = Math.round(n * (1 - (1 - k) ** 4)).toLocaleString('en'); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const showMoment = i => {
  mom = i; const m = W.moments.list[i];
  $('#reel').innerHTML = m.clip ? `<video src="${esc(m.clip)}" muted autoplay loop playsinline></video>` : '';
  if (paused) { const v = $('#reel video'); if (v) v.autoplay = false; }
  $('#cap').innerHTML = `<b>${i + 1}</b><strong>${esc(m.name)}</strong><span class="ask">${esc(m.detail || '')}</span>`; paint();
};
const showPersona = i => { who = i; const x = W.personas.list[i]; $('#hero>img').src = ART.poster(x.face); $('#pname').textContent = x.name; $('#pline').textContent = x.line; pop($('#hero')); paint(); };
const showTeam = i => { team = i; paint(); };
const verdict = n => { const p = n / max; return n === 0 ? 'Slide the seal.' : p === 1 ? 'Every single one. Are you the building?' : p > .85 ? 'Your seat knows you by name.' : p > .6 ? 'Solid. The ushers save you a smile.' : p > .3 ? 'We saw you. We want to see more of you.' : 'Every Sunday counted. Come back soon.'; };
const allSongs = () => [...W.songs.list, ...A.songs.filter(n => !W.songs.list.some(s => s.name === n)).map(name => ({ name, by: 'Your pick' }))];
const song = n => W.songs.list.find(s => s.name === n);
let songKey = '';
const press = (q, f) => $$(q).forEach((b, i) => b.setAttribute('aria-pressed', !!f(i, b)));
const val = (q, v) => { const e = $(q); if (document.activeElement !== e && e.value !== String(v)) e.value = v; };

/* the two opening questions each point at a persona; if they disagree, the second one wins */
const guess = () => { const f = ['word', 'where'].map(q => W[q].list.find(x => x.text === A[q])?.is).find(Boolean); return f ? W.personas.list.findIndex(p => p.face === f) : -1; };

function paint() {
  /* numbers */
  const n = A.services ?? 0; $('#you output').textContent = n; val('#range', Math.min(max, n)); $('#range').style.setProperty('--p', Math.min(100, n / max * 100) + '%'); $('#verdict').textContent = verdict(Math.min(max, n));
  /* persona */
  const mine = A.persona === who; $('#persona').classList.toggle('mine', mine); press('[data-p]', i => i === who); $('#me').textContent = mine ? 'Yep, sealed' : W.personas.ask; $('#me').setAttribute('aria-pressed', mine);
  const hunch = guess(); $('#ptitle').textContent = hunch >= 0 && hunch === who ? W.personas.guess : W.personas.title;
  /* questions */
  $$('[data-q]').forEach(b => b.setAttribute('aria-pressed', A[b.dataset.q] === W[b.dataset.q].list[b.dataset.o].text));
  /* moments and sayings: one favourite each, picked or typed */
  const list = W.moments.list.map(m => m.name), f = A.moment === list[mom];
  press('[data-m]', i => i === mom); $('#fave').textContent = f ? 'This is my moment ♥' : 'Make this my moment'; $('#fave').setAttribute('aria-pressed', f);
  val('#own-moment input', list.includes(A.moment) ? '' : A.moment);
  press('[data-s]', (i, b) => A.saying === W.sayings.list[b.dataset.s]); val('#own-saying input', W.sayings.list.includes(A.saying) ? '' : A.saying);
  /* calendar */
  $$('[data-e]').forEach((b, i) => { const r = A.events.indexOf(W.calendar.list[i].name); b.setAttribute('aria-pressed', r >= 0); b.querySelector('.tick b').textContent = r >= 0 ? r + 1 : ''; });
  $('#there').textContent = W.calendar.ask;
  /* songs */
  const key = JSON.stringify(A.songs.filter(s => !song(s)));
  if (key !== songKey) { songKey = key; $('#own-song').hidden = key !== '[]'; $('#songlist').innerHTML = allSongs().map((x, i) => { const mine = !song(x.name); return `<li><button data-g="${esc(x.name)}"><span class="no">${mine ? '+' : i + 1}</span><span class="pic"><img src="${esc(x.img || 'images/seal.png')}" alt=""></span><span class="sm"><strong>${esc(x.name)}</strong>${esc(x.by)}</span><span class="heart">${HEART}<span></span></span></button></li>`; }).join(''); }
  $$('[data-g]').forEach(b => { const r = A.songs.indexOf(b.dataset.g); b.setAttribute('aria-pressed', r >= 0); b.querySelector('.heart span').textContent = r >= 0 ? r + 1 : ''; });
  const top = song(A.songs[disc] || A.songs[0]) || W.songs.list[0]; if ($('#disc img').getAttribute('src') !== top.img) $('#disc img').src = top.img || 'images/seal.png';
  /* teams */
  $$('#bands li').forEach((l, i) => { const on = i === team, sent = A.love.includes(W.teams.list[i].name); l.classList.toggle('open', on); l.classList.toggle('sent', sent); l.querySelector('.name').setAttribute('aria-expanded', on); l.querySelector('.more').inert = !on; l.querySelector('[data-love]').textContent = sent ? 'Love sent ♥' : 'Send love'; });
  val('#own-funny input', A.funny);
  /* yours */
  val('#who', A.name); val('#f-name', A.name); val('#f-services', A.services ?? ''); val('#f-persona', A.persona); val('#f-relive', A.events[0] || '');
  const songs = allSongs().map(x => x.name).join('|'); if ($('#f-song').dataset.k !== songs) { $('#f-song').dataset.k = songs; $('#f-song').innerHTML = '<option value="">pick a song</option>' + allSongs().map(x => `<option>${esc(x.name)}</option>`).join(''); }
  val('#f-song', A.songs[0] || '');
  const gap = (k, v, empty) => { const e = $('#s-' + k); e.classList.toggle('empty', v === ''); e.firstChild.textContent = v === '' ? empty : v; };
  gap('name', $('#f-name').value, 'your name'); gap('persona', A.persona >= 0 ? W.personas.list[A.persona].name.replace(/^The /, 'the ') : '', 'pick a persona'); gap('services', $('#f-services').value, '00'); gap('relive', A.events[0] || '', 'pick a moment'); gap('song', A.songs[0] || '', 'pick a song');
  $('#pic img').src = photo || (A.persona >= 0 ? ART.poster(W.personas.list[A.persona].face) : 'images/seal.png'); $('#pic span').textContent = photo ? 'Change photo' : 'Add your photo';
  $('#tags').innerHTML = A.tags.map((t, i) => `<button data-x="${i}" aria-label="Remove ${esc(t)}">${esc(t)} ×</button>`).join('');
  press('[data-l]', i => i === A.look);
}

/* ---------- playing ---------- */
let onward = 0, cur = -1, spent = 0, last = 0, held = false, paused = calm, shown = -1;
const icon = () => { $('#pause').innerHTML = paused ? '<svg viewBox="0 0 14 14"><path d="M2 0v14l12-7Z"/></svg>' : '<svg viewBox="0 0 14 14"><path d="M1 0h4v14H1ZM9 0h4v14H9Z"/></svg>'; $('#pause').setAttribute('aria-label', paused ? 'Play' : 'Pause'); };
const showStep = i => { shown = i; slides[cur].id === 'numbers' ? showNum(i) : showMoment(i); };
const jump = i => { const s = slides[cur]; spent = (i + .01) / s.steps * s.secs; showStep(i); };
const go = i => {
  if (i < 0 || i >= slides.length || i === cur) return;
  document.activeElement?.blur?.(); $('#reel video')?.pause();
  els.forEach((e, k) => { e.classList.toggle('back', i < cur); e.classList.toggle('was', k === cur); e.classList.toggle('on', k === i); e.inert = k !== i; });
  cur = i; spent = 0; shown = -1;
  bars.forEach((b, k) => { b.style.transform = `scaleX(${k < i || (k === i && !slides[i].secs) ? 1 : 0})`; });
  $('#top').style.setProperty('--tc', slides[i].fg === 'white' ? '#fff' : '#120718'); $('#pause').style.visibility = slides[i].secs ? '' : 'hidden';
  $('#prev').disabled = !i; $('#next').disabled = i === slides.length - 1;
  if (slides[i].id === 'hello') els[0].classList.remove('open');
  if (slides[i].steps) showStep(0);
  if (slides[i].id === 'persona') { const g = guess(); showPersona(A.persona >= 0 ? A.persona : g >= 0 ? g : who); }
  clearTimeout(onward);
  $('#letter').inert = true;
  scenes(); try { history.replaceState(null, '', '#' + slides[i].id); } catch {}
};
const openSeal = () => { if (els[0].classList.contains('open')) return; els[0].classList.add('open'); $('#letter').inert = false; if (matchMedia('(hover:hover)').matches) setTimeout(() => { if (slides[cur].id === 'hello') $('#who').focus({ preventScroll: true }); }, 1100); };
const next = () => {
  const s = slides[cur];
  if (s.id === 'hello' && !els[0].classList.contains('open')) return openSeal();
  if (s.id === 'moments' && shown < s.steps - 1) return jump(shown + 1);
  go(cur + 1);
};
const prev = () => slides[cur].id === 'moments' && shown > 0 ? jump(shown - 1) : go(cur - 1);
const busy = () => !$('#sheet').hidden || document.activeElement?.matches?.('input,select');
const tick = t => {
  const dt = Math.min(100, t - last), s = slides[cur]; last = t;
  if (s.secs && spent < s.secs && !held && !paused && !document.hidden && !busy()) {
    spent += dt / 1000; bars[cur].style.transform = `scaleX(${Math.min(1, spent / s.secs)})`;
    if (s.steps) { const k = Math.min(s.steps - 1, Math.floor(spent / s.secs * s.steps)); if (k !== shown) showStep(k); }
    else if (spent >= s.secs) go(cur + 1);     // slides with a question wait for you
  }
  requestAnimationFrame(tick);
};

/* tap right or left, swipe, or hold to pause */
let down = null; const live = 'button,input,select,label,a,form,#sheet,#top,#you';
stage.addEventListener('pointerdown', e => { if (e.target.closest(live)) return; if (document.activeElement?.matches('input,select')) { document.activeElement.blur(); return; } down = { x: e.clientX, y: e.clientY, t: performance.now() }; held = true; });
addEventListener('pointerup', e => {
  held = false; if (!down) return;
  const dx = e.clientX - down.x, quick = performance.now() - down.t < 350, r = stage.getBoundingClientRect(), x = e.clientX - r.left; down = null;
  if (Math.abs(dx) > 45) dx < 0 ? next() : prev(); else if (quick) x < r.width * .3 ? prev() : next();
});
addEventListener('pointercancel', () => { held = false; down = null; });
stage.addEventListener('contextmenu', e => { if (!e.target.closest('#sheet,input')) e.preventDefault(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#sheet').hidden) { shut(); return; }
  if (!$('#sheet').hidden || e.target.closest?.('input,select')) return;
  if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev();
  if (e.key === ' ' && !e.target.closest?.('button') && slides[cur].secs) $('#pause').click();
});
$('#pause').onclick = () => { paused = !paused; const v = $('#reel video'); if (v) paused ? v.pause() : v.play().catch(() => {}); icon(); };
$('#next').onclick = next; $('#prev').onclick = prev; $('#seal').onclick = openSeal; $('#again').onclick = () => go(0);

/* ---------- answering ---------- */
const own = (id, f, keep) => { $(id).onsubmit = e => { e.preventDefault(); const i = $(id + ' input'), v = i.value.trim(); if (!v) { i.focus(); return; } i.blur(); if (!keep) i.value = ''; f(v); const b = $(id + ' button'); b.textContent = 'Added'; setTimeout(() => { b.textContent = 'Add'; }, 1400); }; };
const typed = (q, f) => $(q).addEventListener('input', e => f(e.target.value));
$('#letter').onsubmit = e => { e.preventDefault(); set('name', $('#who').value.trim()); go(1); };
$$('[data-n]').forEach(b => b.onclick = () => jump(+b.dataset.n));
typed('#range', v => { set('services', +v); if (+v === max) hearts($('#you')); });
$$('[data-p]').forEach(b => b.onclick = () => showPersona(+b.dataset.p));
$('#me').onclick = () => { set('persona', A.persona === who ? -1 : who); if (A.persona >= 0) hearts($('#hero')); };
$$('[data-m]').forEach(b => b.onclick = () => jump(+b.dataset.m));
$('#fave').onclick = () => { const n = W.moments.list[mom].name; set('moment', A.moment === n ? '' : n); if (A.moment) hearts($('#fave')); };
own('#own-moment', v => set('moment', v), true); typed('#own-moment input', v => set('moment', v.trim()));
$$('[data-s]').forEach(b => b.onclick = () => { const s = W.sayings.list[b.dataset.s]; set('saying', A.saying === s ? '' : s); });
$$('[data-open]').forEach(b => b.onclick = () => $('#own-saying input').focus());
own('#own-saying', v => set('saying', v), true); typed('#own-saying input', v => set('saying', v.trim()));
$$('[data-e]').forEach(b => b.onclick = () => flip('events', W.calendar.list[b.dataset.e].name));
$('#songlist').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; const n = b.dataset.g; flip('songs', n); disc = Math.max(0, A.songs.indexOf(n)); paint(); };
own('#own-song', v => { if (!A.songs.includes(v)) set('songs', [...A.songs, v]); });
$$('[data-t]').forEach(b => b.onclick = () => showTeam(+b.dataset.t));
/* with a mouse, a folder opens as you move onto it (the short wait stops flicker when passing over); on a phone, tap */
let peek = 0;
$$('#bands li').forEach((l, i) => { l.onpointerenter = e => { if (e.pointerType !== 'mouse') return; clearTimeout(peek); if (i !== team) peek = setTimeout(() => showTeam(i), 70); }; l.onpointerleave = () => clearTimeout(peek); });
$$('[data-love]').forEach(b => b.onclick = () => { const n = W.teams.list[b.dataset.love].name; if (!A.love.includes(n)) set('love', [...A.love, n]); hearts(b); });
/* pick an answer: the seal stamps it, then the story moves on. Tap it again to take it back. */
$$('[data-q]').forEach(b => b.onclick = () => { const q = b.dataset.q, v = W[q].list[b.dataset.o].text; clearTimeout(onward); if (A[q] === v) return set(q, ''); set(q, v); onward = setTimeout(() => { if (slides[cur].id === q) go(cur + 1); }, 900); });
own('#own-funny', v => set('funny', v), true); typed('#own-funny input', v => set('funny', v.trim()));
own('#own-tag', v => { if (!A.tags.includes(v)) set('tags', [...A.tags, v]); });
$('#tags').onclick = e => { const b = e.target.closest('[data-x]'); if (b) set('tags', A.tags.filter((_, i) => i !== +b.dataset.x)); };
typed('#f-name', v => set('name', v.trim())); typed('#f-services', v => { const d = v.replace(/\D/g, ''); $('#f-services').value = d; set('services', d === '' ? null : Math.min(366, +d)); }); typed('#f-persona', v => { set('persona', +v); if (+v >= 0) showPersona(+v); }); typed('#f-relive', v => set('events', v ? [v, ...A.events.filter(x => x !== v)] : [])); typed('#f-song', v => { set('songs', v ? [v, ...A.songs.filter(x => x !== v)] : []); });
$('#pic input').onchange = e => { const f = e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f), i = new Image(); i.onload = () => { if (photo) URL.revokeObjectURL(photo); photo = url; paint(); }; i.onerror = () => { URL.revokeObjectURL(url); $('#pic span').textContent = 'Try a JPG or PNG'; }; i.src = url; };
function hearts(el) {
  if (calm) return; const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
  for (let i = 0; i < 9; i++) { const h = document.createElement('div'); h.className = 'fly'; h.innerHTML = HEART; h.style.cssText = `left:${r.left - s.left + r.width * Math.random()}px;top:${r.top - s.top}px;--dx:${Math.random() * 120 - 60}px;--r:${Math.random() * 90 - 45}deg;animation-delay:${i * .05}s;fill:${['#E0112B', '#FF5FA2', '#F4FF52'][i % 3]}`; stage.append(h); setTimeout(() => h.remove(), 1700); }
}

/* ---------- card ---------- */
let blob = null, job = 0, opener = null;
const makeCard = async () => {
  const my = ++job;
  const c = await CARD.draw({
    look: A.look, year: W.year, tagline: W.numbers.title, photo: photo || (A.persona >= 0 ? ART.poster(W.personas.list[A.persona].face) : W.closer.img),
    blocks: [
      { name: 'Top Moments', items: A.events.map(n => W.calendar.list.find(x => x.name === n)?.card || n) },
      { name: 'Top Songs', items: A.songs },
      { name: 'Services Attended', value: A.services == null ? '' : A.services.toLocaleString('en') },
      { name: A.name ? `${A.name} Is` : 'My Persona', value: A.persona >= 0 ? W.personas.list[A.persona].name : '' }
    ],
    spare: [{ name: "Can't Unhear", value: A.saying }, { name: 'Still Talking About', value: A.moment }, { name: 'Thanksgiving Needs', value: A.without }]
  });
  const b = await new Promise(r => c.toBlob(r)); if (my !== job) return;
  blob = b; const url = c.toDataURL('image/png'); $('#card').src = url; $('#save').href = url;
  $('#share').hidden = !navigator.canShare?.({ files: [new File([blob], 'a.png', { type: 'image/png' })] });
};
const reveal = async () => { opener = document.activeElement; opener?.blur?.(); await makeCard(); const s = $('#sheet'); s.hidden = false; els[cur].inert = true; s.classList.remove('show'); void s.offsetWidth; s.classList.add('show'); $('#close').focus({ preventScroll: true }); };
const shut = () => { $('#sheet').hidden = true; els[cur].inert = false; opener?.focus?.({ preventScroll: true }); };
$('#yours form').onsubmit = e => { e.preventDefault(); reveal(); }; $('#mycard').onclick = reveal; $('#close').onclick = shut;
$$('[data-l]').forEach(b => b.onclick = () => { set('look', +b.dataset.l); makeCard(); });
$('#share').onclick = () => navigator.share({ files: [new File([blob], 'my-loveseal-wrapped.png', { type: 'image/png' })] }).catch(() => {});

/* ---------- caption and sending answers in ---------- */
$('#copy').onclick = async () => {
  const text = (A.tags.length ? A.tags.join(', ') + ': ' : '') + W.cta.caption;
  try { await navigator.clipboard.writeText(text); $('#copy').textContent = 'Copied. Go tag them!'; } catch { $('#copy').textContent = 'Could not copy here'; }
  setTimeout(() => { $('#copy').textContent = 'Copy a caption'; }, 2500);
};
$('#send').onclick = () => {
  const rows = [['Name', A.name], ['Services attended', A.services ?? ''], ['Persona', W.personas.list[A.persona]?.name], ['7:30 on Sunday', A.where], ['When the word gets intense', A.word], ['Thanksgiving needs', A.without], ['Fave saying', A.saying], ['Fave moment', A.moment], ['Would relive', A.events.join(', ')], ['Top songs', A.songs.join(', ')], ['Sent love to', A.love.join(', ')], ['Funniest thing', A.funny], ['Made my year', A.tags.join(', ')]].filter(r => r[1] !== '' && r[1] != null);
  if (!rows.length) { $('#send').textContent = 'Answer a few first'; setTimeout(() => { $('#send').textContent = 'Send in my answers'; }, 2500); return; }
  open(`https://wa.me/${String(W.cta.sendTo).replace(/\D/g, '')}?text=${encodeURIComponent(`My LoveSeal ${W.year} Wrapped\n` + rows.map(r => r.join(': ')).join('\n'))}`, '_blank', 'noopener');
};

/* ---------- start ---------- */
showPersona(who); showTeam(0); icon();
const fromHash = () => Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));
addEventListener('hashchange', () => go(fromHash()));
go(fromHash()); requestAnimationFrame(t => { last = t; tick(t); });
}
