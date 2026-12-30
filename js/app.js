/* ===== Žakula Projekt — ponašanje. Bez eksternih biblioteka. ===== */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, home = $('#home'), view = $('#view');
const sysReduce = matchMedia('(prefers-reduced-motion: reduce)');
if (CONFIG.motion === 'system' && sysReduce.matches) { let m; try { m = localStorage.getItem('zp-motion'); } catch {} if (m !== 'on') root.classList.add('rm'); }
const still = () => root.classList.contains('rm');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const m2 = n => n.toFixed(2).replace('.', ',') + ' m²';
const EASE = 'cubic-bezier(.22,1,.36,1)';

/* ---------- glatko skrolovanje (točkić, tastatura i skokovi na sekcije; dodir ostaje prirodan) ---------- */
const lenis = window.Lenis && !still() ? new Lenis({ autoRaf: true, lerp: .085, wheelMultiplier: .95, smoothKeyboard: true, respectReducedMotion: false,
  prevent: n => (n.tagName === 'TEXTAREA' && n.scrollHeight > n.clientHeight + 1) || n.id === 'menu' || n.tagName === 'DIALOG' }) : null;
const glide = (y, smooth = true) => { if (!lenis) return scrollTo({ top: y, behavior: smooth && !still() ? 'smooth' : 'instant' });
  lenis.resize(); const far = Math.abs(y - scrollY);
  lenis.scrollTo(y, smooth ? { duration: clamp(.7 + far / 4000, .8, 1.7), easing: t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2, force: true } : { immediate: true, force: true }); };

/* ---------- ImageAsset ---------- */
const img = (n, sizes, attr = '') => { const a = ASSETS[n];
  return `<span class="im" data-name="${n}"><img src="assets/img/${n}.webp" srcset="assets/img/${n}-640.webp 640w, assets/img/${n}.webp ${a.w}w" sizes="${sizes}" width="${a.w}" height="${a.h}" alt="${a.alt}" decoding="async" ${attr}></span>`; };
addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG') { const b = t.closest('.im'); if (b) { b.classList.add('miss'); t.remove(); } } }, true);
const words = t => t.split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' ');

/* ---------- otkrivanje ---------- */
const seen = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .04 }) : null;
const reveal = r => $$('[data-r],.rise', r).forEach(e => seen ? seen.observe(e) : e.classList.add('in'));

/* ---------- accordion ---------- */
let accId = 0;
const accordion = items => items.map((f, i) => { const id = 'q' + (++accId);
  return `<div><h3><button type="button" aria-expanded="${!i}" aria-controls="${id}" id="${id}-b">${f.q}<span class="pm" aria-hidden="true"></span></button></h3><div class="pan${i ? '' : ' open'}" id="${id}" role="region" aria-labelledby="${id}-b"><div><p>${f.a}</p></div></div></div>`; }).join('');
document.addEventListener('click', e => { const b = e.target.closest('.acc button'); if (!b) return;
  const set = (x, on) => { x.setAttribute('aria-expanded', on); $('#' + x.getAttribute('aria-controls')).classList.toggle('open', on); };
  const on = b.getAttribute('aria-expanded') !== 'true';
  $$('button[aria-expanded=true]', b.closest('.acc')).forEach(x => x !== b && set(x, false)); set(b, on); });
$('#faq-home').innerHTML = accordion(FAQ.filter(f => f.home));

/* ---------- šabloni prikaza ---------- */
const NOTE = '<p class="note">Svi prikazi su arhitektonske vizualizacije, vizuelno unapređeni renderi biroa.</p>';
const SZ3 = '(max-width:560px) 92vw, (max-width:1023px) 46vw, 33vw';
const pCard = (p, i, tag = 'h3') => `<li data-r="card" style="--n:${i}" data-key="${p.route}"><a class="card" href="#${p.route}" data-flip>${img(p.cover, SZ3)}<${tag}>${p.short}, ${p.place}</${tag}><p class="m">${p.type}, ${p.year}.</p><p class="d">${p.line}</p><span class="k">Pogledajte projekat</span></a></li>`;
const xCard = (x, i) => `<li data-r="card" style="--n:${i}" data-key="${x.img}"><button class="card" type="button" data-lb="${x.img}">${img(x.img, SZ3)}<h3>${x.what}</h3><p class="m">Prikaz iz portfolija</p><span class="k">Pogledajte prikaz</span></button></li>`;

let filter = 'svi';
const FILTERS = [['svi', 'Svi projekti'], ['stambeni', 'Stambeni'], ['poslovni', 'Poslovni i hotelski'], ['dodatni', 'Dodatni vizuali']];
const lists = () => { const ps = PROJECTS.filter(p => filter === 'svi' || p.group === filter), xs = filter === 'svi' || filter === 'dodatni';
  return (filter !== 'dodatni' ? (ps.length ? `<ul class="grid3">${ps.map((p, i) => pCard(p, i, 'h2')).join('')}</ul>` : '<p class="note">U ovoj kategoriji trenutno nema projekata. Izaberite „Svi projekti“.</p>') : '')
    + (xs ? `<section class="${filter === 'svi' ? 'sub' : ''}" aria-labelledby="h-x"><h2 id="h-x"${filter === 'svi' ? '' : ' style="margin-top:36px"'}>Dodatni prikazi iz portfolija</h2><p class="muted" style="margin-top:12px">Vizualizacije čiji detalji projekta nisu dostupni u ovom konceptu.</p><ul class="grid3">${EXTRAS.map(xCard).join('')}</ul></section>` : ''); };

const VIEWS = {
  projekti: () => `<section class="top wrap" aria-labelledby="h-p"><h1 id="h-p" tabindex="-1" class="rise">${words('Projekti')}</h1>
    <div class="lede" data-r style="--n:1"><p>Odabrani radovi i arhitektonske vizualizacije. Otvorite projekat za površine, raspored i dodatne kadrove.</p></div>
    <div class="seg" role="group" aria-label="Filter projekata" data-r style="--n:2">${FILTERS.map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${t}</button>`).join('')}</div>
    <p class="vh" aria-live="polite" id="f-live"></p><div id="lists">${lists()}</div>${NOTE}</section>`,

  usluge: () => `<section class="top wrap" aria-labelledby="h-u"><h1 id="h-u" tabindex="-1" class="rise">${words('Usluge projektovanja')}</h1>
    <div class="lede" data-r style="--n:2"><p>Šta obuhvata svaka oblast rada, šta da pripremite za upit i gde možete videti primer.</p><div class="acts"><a class="btn btn-1" href="#kontakt">Zatražite ponudu</a></div></div>
    <div class="srv">${SERVICES.map((s, i) => `<article class="${s.wide ? 'wide' : ''}" data-r="card" style="--n:${i % 2 + (i < 2 ? 2 : 0)}">${s.img ? img(s.img, '(max-width:767px) 92vw, 48vw', i > 1 ? 'loading="lazy"' : '') : `<div class="draw" role="img" aria-label="${s.alt}">${ART[s.art]}</div>`}
      <div class="b"><h2>${s.name}</h2><p>${s.text}</p><p class="pr"><b>Za upit pripremite</b>${s.prep}</p><div class="f">${s.links.map(l => `<a class="link" href="${l[1]}">${l[0]}</a>`).join('') || `<a class="link" href="#kontakt" data-type="${s.art === 'a' ? 'Adaptacija ili rekonstrukcija' : 'Drugi tip objekta'}">Pošaljite upit</a>`}</div></div></article>`).join('')}</div></section>`,

  faq: () => `<section class="top wrap" aria-labelledby="h-f"><h1 id="h-f" tabindex="-1" class="rise">${words('Česta pitanja')}</h1>
    <div class="qa" style="margin-top:24px"><div><p data-r style="--n:1;margin-top:0">Ukratko: pošaljite opis projekta i lokaciju, a obim, rok i cena dogovaraju se prema konkretnom zahtevu.</p><a class="btn btn-1" href="#kontakt" data-r style="--n:2;margin-top:24px">Zatražite ponudu</a></div>
    <div class="acc" data-r="card" style="--n:2">${accordion(FAQ)}</div></div></section>`,

  nema: () => `<section class="top wrap" style="padding-bottom:8vh"><h1 tabindex="-1" class="rise">${words('Stranica nije pronađena')}</h1><div class="lede" data-r style="--n:2"><p>Adresa ne vodi ni do jedne strane. Nastavite od početne ili pregledajte projekte.</p><div class="acts"><a class="btn btn-1" href="#pocetna">Početna</a><a class="btn btn-2" href="#projekti">Projekti</a></div></div></section>`,

  detalj: p => { const max = Math.max(...p.floors.map(f => f[1])), rest = PROJECTS.filter(x => x !== p), g = p.images.slice(1);
    const fl = p.floors.map((f, i) => `${f[2] ? '<div class="gr"></div>' : ''}<div class="fl${f[2] ? ' under' : ''}${f[1] / max < .36 ? ' out' : ''}" style="--v:${(f[1] / max * 100).toFixed(1)};--n:${p.floors.length - i}"><span>${f[0]}</span><b>${m2(f[1])}</b></div>`).join('') + (p.floors.some(f => f[2]) ? '' : '<div class="gr"></div>');
    return `<article><section class="top wrap" aria-labelledby="h-d">
    <nav class="crumb" aria-label="Putanja"><a href="#projekti" data-back><svg class="ico" aria-hidden="true"><use href="#i-left"/></svg>Nazad na projekte</a><span aria-hidden="true">/</span><span aria-current="page">${p.id}</span></nav>
    <h1 id="h-d" tabindex="-1" class="rise">${words(p.name)}</h1>
    <div class="dt"><button type="button" data-lb="${p.cover}" id="cover" aria-label="Uvećajte glavni prikaz">${img(p.cover, '(max-width:1023px) 92vw, 66vw', 'fetchpriority="high"')}</button>
      <div><p data-r style="--n:2">${p.summary}</p>
        <dl class="spec" data-r style="--n:3"><div><dt>Lokacija</dt><dd>${p.place}</dd></div><div><dt>Namena</dt><dd>${p.type}</dd></div><div><dt>Datum projekta</dt><dd>${p.date}</dd></div><div><dt>Neto površina</dt><dd>${p.net} m²</dd></div><div><dt>Bruto površina</dt><dd>${p.gross} m²</dd></div></dl>
        <a class="btn btn-1" href="#kontakt" data-type="${p.form}" data-r style="--n:4">Razgovarajmo o sličnom projektu</a></div></div>
    ${NOTE}</section>
    <section class="wrap sub cut"><div><h2 data-r>${p.inside}</h2><ul>${p.levels.map((l, i) => `<li data-r style="--n:${i}"><b>${l[0]}</b><span>${l[1]}</span></li>`).join('')}</ul></div>
      <div class="stack" data-r><h3 class="vh">Neto površine po etažama</h3>${fl}<p class="note" style="text-align:center">Neto površine po etažama, širina prati veličinu. ${p.floorsNote || ''}</p></div></section>
    ${g.length ? `<section class="wrap sub"><h2 data-r>Ostali kadrovi</h2><div class="gal">${g.map((n, i) => `<button type="button" data-lb="${n}" data-r="mask" style="--n:${i % 2}" aria-label="Uvećajte: ${ASSETS[n].alt}">${img(n, i === 2 ? '92vw' : '(max-width:767px) 92vw, 55vw', 'loading="lazy"')}</button>`).join('')}</div></section>` : ''}
    <section class="wrap sub"><div class="head"><h2 data-r>Drugi projekti</h2><a class="link" href="#usluge">Pogledajte usluge</a></div><ul class="more">${rest.map((x, i) => pCard(x, i)).join('')}</ul></section></article>`; }
};

/* ---------- ruter (hash; u produkciji pravi URL-ovi iz META i slug) ---------- */
const scrolls = {}; let route = null, clicked = false, anchor = null, flight = null;
const find = r => PROJECTS.find(p => p.route === r);
const parse = () => { const h = decodeURIComponent(location.hash.slice(1));
  if (!h || h === 'pocetna') return 'pocetna';
  if (h === 'kontakt' || h === 'o-nama') { anchor = h; return 'pocetna'; }
  return h === 'projekti' || h === 'usluge' || h === 'faq' || find(h) ? h : 'nema'; };
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function goAnchor(name, smooth = true) {
  const el = name === 'kontakt' ? $('#contact') : $('#about'), h = $('h2', el);
  const y = el.getBoundingClientRect().top + scrollY - (name === 'kontakt' ? 40 : 110);
  glide(y, smooth);
  h.focus({ preventScroll: true });
}

function render(first) {
  const next = parse(), p = find(next), back = !clicked && !first; clicked = false;
  closeMenu(); if (lb.open) lb.close();
  if (next === route) { if (anchor) { goAnchor(anchor); anchor = null; } return; }
  const prev = route; route = next;
  const isHome = next === 'pocetna';
  home.hidden = !isHome; view.hidden = isHome;
  if (isHome) { view.innerHTML = ''; if (!first) home.classList.add('back'); }
  else { view.innerHTML = p ? VIEWS.detalj(p) : VIEWS[next](); reveal(view); }
  const pg = isHome ? home : view;
  if (!first) { pg.classList.remove('enter'); void pg.offsetWidth; pg.classList.add('enter'); }
  const meta = p || META[next]; 
  if (!first || !isHome) document.title = meta.title;
  $('meta[name=description]').content = meta.desc;
  $$('.nav a[href]').forEach(a => { const t = a.getAttribute('href').slice(1), on = t === next || (p && t === 'projekti');
    on && !a.classList.contains('word') ? a.setAttribute('aria-current', p ? 'true' : 'page') : a.removeAttribute('aria-current'); });
  $('#f-vrsta').dataset.auto && setType('');
  const y = (back || flight?.back) ? scrolls[next] || 0 : 0;
  glide(y, false);
  if (isHome) { layoutLine(); drawCar(); }
  tick();
  if (anchor) { const a = anchor; anchor = null; requestAnimationFrame(() => goAnchor(a, !first)); }
  else if (!first) $('h1', pg)?.focus({ preventScroll: true });
  land(p, prev);
}
addEventListener('hashchange', () => render());

/* ---------- prelaz kartica ↔ detalj (FLIP nad stvarnom slikom) ---------- */
function takeOff(im, back) { const i = $('img.sharp', im) || $('img', im); if (still() || !i) return; const r = im.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return; flight = { r, src: i.currentSrc || i.src, pos: getComputedStyle(i).objectPosition, back }; }
function land(p, prev) {
  const f = flight; flight = null; if (!f || still()) return;
  let target = p ? $('#cover .im') : null;
  if (!p && f.back) target = $(`[data-key="${prev}"] .im`, view);
  if (!target) return;
  const t = target.getBoundingClientRect(); if (t.bottom < 0 || t.top > innerHeight) return;
  const d = document.createElement('div'); d.className = 'fly'; const ti = $('img', target), same = ti && (ti.currentSrc || ti.src).replace(/-640|\.webp/g, '') === f.src.replace(/-640|\.webp/g, '');
  d.innerHTML = `${same || !ti ? '' : `<img alt="" src="${ti.currentSrc || ti.src}">`}<img alt="" src="${f.src}" style="object-position:${f.pos}">`;
  if (!same && ti) d.lastChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 120, fill: 'forwards', easing: 'ease-in-out' });
  d.style.width = t.width + 'px'; d.style.height = t.height + 'px'; document.body.append(d);
  const holder = target.closest('[data-r]'); holder?.classList.add('in'); if (holder) holder.style.transition = 'none';
  target.style.visibility = 'hidden';
  /* isti odnos strana: skala; drugačiji (uspravni isečak heroja): otvara se clip-path */
  const s = Math.max(f.r.width / t.width, f.r.height / t.height), w = t.width * s, h = t.height * s;
  const cx = (w - f.r.width) / 2 / s, cy = (h - f.r.height) / 2 / s;
  const from = `translate(${f.r.left - cx * s}px,${f.r.top - cy * s}px) scale(${s})`;
  const a = d.animate([{ transform: from, clipPath: `inset(${cy}px ${cx}px round 12px)` }, { transform: `translate(${t.left}px,${t.top}px) scale(1)`, clipPath: 'inset(0px 0px round 12px)' }], { duration: 640, easing: EASE, fill: 'forwards' });
  const done = () => { target.style.visibility = ''; if (holder) holder.style.transition = ''; d.remove(); };
  a.finished.then(done, done); setTimeout(done, 1000);
}

/* ---------- klikovi ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) { if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    const t = a.getAttribute('href').slice(1);
    if (t === 'sadrzaj') { e.preventDefault(); $('#sadrzaj').focus(); return; }
    if (t === 'kontakt') { e.preventDefault(); closeMenu(); if (a.dataset.type) setType(a.dataset.type, 1); goAnchor(t); return; }
    if (t === 'o-nama') { e.preventDefault(); closeMenu(); if (route === 'pocetna') goAnchor(t); else { anchor = t; clicked = true; location.hash = 'pocetna'; } return; }
    if (t === route) { e.preventDefault(); closeMenu(); glide(0); return; }
    if ('flip' in a.dataset) takeOff($('.im', a)); if ('back' in a.dataset) takeOff($('#cover .im'), true);
    if ('back' in a.dataset && !flight) flight = { back: true, r: null };
    if (flight && !flight.r) { flight = null; clicked = false; } else clicked = !flight?.back;
    return; }
  const l = e.target.closest('[data-lb]'); if (l) return openLb(l.dataset.lb);
  const f = e.target.closest('[data-f]'); if (f) return setFilter(f.dataset.f);
  const c = e.target.closest('[data-copy]'); if (c) return copy(c);
});

function setFilter(k) { if (k === filter) return; const box = $('#lists');
  const old = new Map($$('[data-key]', box).map(e => [e.dataset.key, e.getBoundingClientRect()])); filter = k;
  $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === k)); box.innerHTML = lists();
  $$('[data-r]', box).forEach(e => e.removeAttribute('data-r'));
  const now = $$('[data-key]', box); $('#f-live').textContent = 'Prikazano stavki: ' + now.length;
  if (!still()) now.forEach((e, i) => { const o = old.get(e.dataset.key), n = e.getBoundingClientRect();
    e.animate(o ? [{ transform: `translate(${o.left - n.left}px,${o.top - n.top}px)` }, { transform: 'none' }] : [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: o ? 0 : i * 60, easing: EASE, fill: 'backwards' }); }); }

/* ---------- meni ---------- */
const burger = $('#burger'), menu = $('#menu');
function closeMenu(focus) { if (menu.hidden) return; menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Otvorite meni'); if (focus) burger.focus(); requestAnimationFrame(tick); }
burger.onclick = () => { if (!menu.hidden) return closeMenu(); menu.hidden = false; burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Zatvorite meni'); $('#quick').classList.remove('on'); };
document.addEventListener('pointerdown', e => { if (!e.target.closest('.nav')) closeMenu(); });
$('.nav').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.nav')) closeMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(true); });
matchMedia('(min-width:1024px)').addEventListener('change', () => closeMenu());

/* ---------- carousel: jedna neprekidna pozicija, bez klonova ---------- */
const ITEMS = [...PROJECTS.map(p => ({ img: p.show || p.cover, t: p.name, m: `${p.type}, ${p.year}.`, href: '#' + p.route })), ...EXTRAS.map(x => ({ img: x.img, t: x.what, m: EXTRA_NOTE, lb: x.img }))];
const N = ITEMS.length, stage = $('#stage'); let pos = 0, goal = 0, raf = 0, capT = 0;
const mod = (a, n) => ((a % n) + n) % n, idx = () => mod(Math.round(goal), N);
stage.innerHTML = ITEMS.map((s, i) => { const a = ASSETS[s.img];
  return `<div class="slide" data-i="${i}" aria-hidden="true"><span class="im" data-name="${s.img}"><img src="assets/img/${s.img}-blur.webp" alt="" loading="lazy" draggable="false"><img class="sharp" src="assets/img/${s.img}.webp" srcset="assets/img/${s.img}-640.webp 640w, assets/img/${s.img}.webp ${a.w}w" sizes="(max-width:767px) 84vw, 62vw" alt="" loading="lazy" decoding="async" draggable="false"></span></div>`; }).join('');
/* čim se galerija približi, učitaj svih šest slika, da sledeća nikad ne kasni */
{ const all = () => $$('img', stage).forEach(i => i.loading = 'eager');
  if ('IntersectionObserver' in window) { const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { near.disconnect(); all(); } }, { rootMargin: '500px 0px' }); near.observe(stage); } else all(); }
const slides = $$('.slide').map(e => ({ e, sharp: $('.sharp', e) })); let sw = 0, gap = 24;
const measure = () => { sw = slides[0].e.offsetWidth; gap = innerWidth < 768 ? 12 : 24; };
function drawCar() { if (home.hidden) return; if (!sw) measure();
  slides.forEach((s, i) => { let d = mod(i - pos + N / 2, N) - N / 2; const a = Math.abs(d), k = Math.min(a, 1), sc = 1 - .055 * k;
    s.e.style.transform = `translate3d(${d * (sw + gap) - Math.sign(d) * k * sw * .0275}px,0,0) scale(${sc})`;
    s.e.style.opacity = a > 1.9 ? 0 : 1 - .28 * k; s.sharp.style.opacity = clamp(1 - a * 1.15); s.e.style.visibility = a > 2.4 ? 'hidden' : ''; s.e.style.cursor = a > .5 ? 'pointer' : ''; }); }
function caption(say) { const i = idx(), s = ITEMS[i], c = $('#cap');
  c.innerHTML = `<h3>${s.t}</h3><p class="m">${s.m}</p><div class="go">${s.href ? `<a class="link" href="${s.href}" data-go>Pogledajte projekat</a>` : `<button class="link" type="button" data-lb="${s.lb}">Pogledajte prikaz</button>`}</div>`;
  $('#count').textContent = `0${i + 1} / 0${N}`; if (say) $('#live').textContent = `${s.t}, ${i + 1} od ${N}`; }
function to(g, say = true) { goal = Math.round(g); cancelAnimationFrame(raf); const c = $('#cap'); clearTimeout(capT);
  if (still()) { pos = goal; drawCar(); return caption(say); }
  c.classList.add('sw'); capT = setTimeout(() => { caption(say); c.classList.remove('sw'); }, 220);
  const a = pos, b = goal, t0 = performance.now(), T = 620;
  const f = t => { const x = clamp((t - t0) / T); pos = a + (b - a) * (1 - Math.pow(1 - x, 3.4)); if (x < 1) raf = requestAnimationFrame(f); else pos = goal = mod(goal, N); drawCar(); };
  raf = requestAnimationFrame(f); }
$('#prev').onclick = () => to(goal - 1); $('#next').onclick = () => to(goal + 1);
$('#carousel').addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); to(goal + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); to(goal - 1); } });
$('#cap').addEventListener('click', e => { if (e.target.closest('[data-go]')) takeOff($('.im', slides[idx()].e)); }, true);
{ let d = null;
  stage.addEventListener('pointerdown', e => { if (e.button) return; d = { x: e.clientX, y: e.clientY, p: pos, i: e.target.closest('.slide')?.dataset.i, on: 0, t: performance.now() }; });
  addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x;
    if (!d.on) { if (Math.abs(dx) < 8) return; if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { d = null; return; } d.on = 1; d.x = e.clientX; d.p = pos; cancelAnimationFrame(raf); stage.classList.add('drag'); return; }
    pos = d.p - dx / (sw + gap); drawCar(); });
  const end = e => { if (!d) return; const s = d; d = null; stage.classList.remove('drag');
    if (s.on) { const dx = e.clientX - s.x, v = Math.abs(dx) / (performance.now() - s.t), st = Math.abs(dx) > sw * .16 || (v > .35 && Math.abs(dx) > 24) ? -Math.sign(dx) : 0;
      return to(Math.abs(pos - s.p) > .6 ? Math.round(pos) : Math.round(s.p) + st, st !== 0); }
    if (e.type === 'pointercancel' || s.i == null) return;
    const df = mod(+s.i - idx() + N / 2, N) - N / 2; if (df) return to(goal + df);
    const it = ITEMS[idx()]; if (it.lb) return openLb(it.lb); takeOff($('.im', slides[idx()].e)); clicked = true; location.hash = it.href; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end); }

/* ---------- jedna linija: proces → O nama ---------- */
const flow = $('#flow'), base = $('.line .base'), draw = $('.line .draw'), steps = $$('.step'), about = $('#about');
let L = null, cur = 0, want = 0, lineRaf = 0;
function layoutLine() { if (home.hidden) return; const o = flow.getBoundingClientRect(), R = e => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top }; };
  const st = steps.map(R), dots = steps.map(s => R($('.dot', s))), c = aboutRect(o), wide = innerWidth > 1023, r = 12, nodes = [];
  let d = '', len = 0, x, y; const M = (a, b) => { d += `M${a} ${b}`; x = a; y = b; }, H = a => { len += Math.abs(a - x); d += `H${a}`; x = a; }, V = b => { len += Math.abs(b - y); d += `V${b}`; y = b; },
    A = (a, b, s) => { len += r * Math.PI / 2; d += `A${r} ${r} 0 0 ${s} ${a} ${b}`; x = a; y = b; }, keys = [];
  const h = v => Math.round(v) + .5;
  if (wide) { M(st[0].l, h(st[0].t)); keys.push([st[3].t - 40, 0]);
    st.forEach((s, i) => { nodes.push(len + 20); H(i < 3 ? s.r : h(s.r) - 1); if (i < 3) V(h(st[i + 1].t)); });
    const xr = x; keys.push([st[3].b - 60, len]); const l0 = len; V(c.b - r); const ch = c.b - c.t; keys.push([c.t + 10, l0 + (c.t - st[3].t)], [c.t + ch * .4, len]);
    A(xr - r, c.b, 1); H(c.l + r); A(c.l, c.b - r, 1); V(c.t + r); A(c.l + r, c.t, 1); H(xr); keys.push([c.b - (c.b - c.t) * .12, len]); }
  else { const cx = h((dots[0].l + dots[0].r) / 2) - 1; M(cx, dots[0].t + 20); keys.push([y, 0]);
    dots.forEach(q => nodes.push(q.t - dots[0].t)); V(h(c.t)); keys.push([c.t, len]); const xr = c.r - .5;
    H(xr - r); A(xr, y + r, 1); V(c.b - r); A(xr - r, c.b, 1); H(c.l + r); A(c.l, c.b - r, 1); V(c.t + r); A(c.l + r, h(c.t), 1); H(cx); keys.push([c.b - (c.b - c.t) * .12, len]); }
  base.setAttribute('d', d); draw.setAttribute('d', d); const real = draw.getTotalLength(), k = real / len;
  draw.style.strokeDasharray = `${real} ${real}`; L = { total: real, nodes: nodes.map(n => n * k), keys: keys.map(([a, b]) => [a, b * k]) };
  if (still()) { draw.style.strokeDashoffset = 0; steps.forEach(s => s.classList.add('act')); cur = real; } else { aimLine(); cur = want; paint(); } }
const aboutRect = o => { const r = about.getBoundingClientRect(); return { l: .5, t: Math.round(r.top - o.top), r: r.width, b: Math.round(r.bottom - o.top) - .5 }; };
function aimLine() { if (!L) return; const y = innerHeight * .74 - flow.getBoundingClientRect().top, K = L.keys; let v = 0;
  if (y >= K[K.length - 1][0]) v = L.total; else for (let i = 1; i < K.length; i++) if (y >= K[i - 1][0]) v = K[i - 1][1] + (K[i][1] - K[i - 1][1]) * clamp((y - K[i - 1][0]) / Math.max(1, K[i][0] - K[i - 1][0]));
  want = v; }
function paint() { draw.style.strokeDashoffset = L.total - cur; draw.style.opacity = cur < 2 ? 0 : 1; steps.forEach((s, i) => s.classList.toggle('act', cur >= L.nodes[i] - 6 && cur > 2)); }
function runLine() { lineRaf = 0; const d = want - cur; cur = Math.abs(d) < .6 ? want : cur + d * .13; paint(); if (cur !== want) lineRaf = requestAnimationFrame(runLine); }

/* ---------- skrol: jedan rAF, radi samo za ono što je u kadru ---------- */
const quick = $('#quick'), contact = $('#contact'), nav = $('#nav'), sides = $$('.trio .side'), mainC = $('.trio .main'); let queued = 0;
function tick() { queued = 0; const y = scrollY; nav.classList.toggle('on', y > 24);
  quick.classList.toggle('on', y > 60 && menu.hidden && contact.getBoundingClientRect().top > innerHeight * .8); if (still()) return;
  if (!home.hidden) { if (y < innerHeight * 1.3) { const k = innerWidth < 1024 ? .25 : 1; sides[0].style.transform = `translate3d(0,${(-y * .05 * k).toFixed(1)}px,0)`; sides[1].style.transform = `translate3d(0,${(-y * .09 * k).toFixed(1)}px,0)`; mainC.style.transform = `translate3d(0,${(y * .018 * k).toFixed(1)}px,0)`; }
    const f = flow.getBoundingClientRect(); if (f.top < innerHeight * 1.2 && f.bottom > -innerHeight * .4) { aimLine(); if (!lineRaf && want !== cur) lineRaf = requestAnimationFrame(runLine); } } }
addEventListener('scroll', () => { if (route) scrolls[route] = scrollY; if (!queued) queued = requestAnimationFrame(tick); }, { passive: true });
let rs = 0; const relayout = () => { cancelAnimationFrame(rs); rs = requestAnimationFrame(() => { sw = 0; drawCar(); layoutLine(); tick(); }); };
addEventListener('resize', relayout); if ('ResizeObserver' in window) { const ro = new ResizeObserver(relayout); ro.observe(flow); }
document.fonts?.ready.then(relayout);

/* ---------- lightbox ---------- */
const lb = $('#lb'); let set = [], at = 0, opener = null;
function openLb(n) { opener = document.activeElement; const p = PROJECTS.find(p => p.images.includes(n));
  set = p ? (find(route) === p ? p.images : [n]) : EXTRAS.map(x => x.img); at = set.indexOf(n);
  $('#lb-t').textContent = p ? p.name : 'Prikaz iz portfolija'; $('#lb-n').textContent = p ? 'Arhitektonska vizualizacija, vizuelno unapređen render' : EXTRA_NOTE;
  $('#lb-c').hidden = set.length < 2; showLb(); lb.showModal(); root.style.overflow = 'hidden'; lenis?.stop(); }
function showLb() { const n = set[at], a = ASSETS[n]; $('#lb-f').innerHTML = `<img src="assets/img/${n}.webp" width="${a.w}" height="${a.h}" alt="${a.alt}" draggable="false">`; $('#lb-i').textContent = `${at + 1} / ${set.length}`; }
const stepLb = d => { if (set.length < 2) return; at = mod(at + d, set.length); showLb(); };
$('#lb-x').onclick = () => lb.close(); $('#lb-p').onclick = () => stepLb(-1); $('#lb-s').onclick = () => stepLb(1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); });
lb.addEventListener('close', () => { root.style.overflow = ''; lenis?.start(); opener?.isConnected && opener.focus({ preventScroll: true }); });
{ let x = null; const f = $('#lb-f'); f.addEventListener('pointerdown', e => { x = e.clientX; });
  f.addEventListener('pointerup', e => { if (x == null) return; const d = e.clientX - x; x = null; if (Math.abs(d) > 44) stepLb(d < 0 ? 1 : -1); else if (e.target === f) lb.close(); }); }

/* ---------- kontakt ---------- */
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2600); };
async function copy(b) { const v = b.dataset.copy, mail = 'mail' in b.dataset;
  if (!CONFIG.demo) { location.href = (mail ? 'mailto:' : 'tel:') + v; return; }
  try { await navigator.clipboard.writeText(v); toast(mail ? 'E-mail adresa je kopirana' : 'Broj telefona je kopiran'); }
  catch { toast((mail ? 'E-mail: ' : 'Telefon: ') + v); } }
if (!CONFIG.demo) $$('#ways [data-copy]').forEach(b => { b.textContent = 'mail' in b.dataset ? 'Pišite nam' : 'Pozovite nas'; });
const form = $('#form'), F = id => $('#f-' + id), sent = $('#sent');
function setType(v, auto) { const s = F('vrsta'); if (auto && s.value && !s.dataset.auto) return; s.value = v; auto ? s.dataset.auto = 1 : delete s.dataset.auto; }
F('vrsta').addEventListener('change', () => delete F('vrsta').dataset.auto);
const err = (id, t) => { $('#e-' + id).textContent = t; t ? F(id).setAttribute('aria-invalid', 'true') : F(id).removeAttribute('aria-invalid'); return !t; };
const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), telOk = v => /^[+\d][\d\s/().-]{5,}$/.test(v);
function check() { const n = F('ime').value.trim(), m = F('mail').value.trim(), t = F('tel').value.trim(), o = F('opis').value.trim();
  const a = err('ime', n ? '' : 'Upišite ime i prezime.');
  const b = err('mail', m ? (mailOk(m) ? '' : 'Proverite e-mail, na primer ime@domen.rs.') : t ? '' : 'Upišite e-mail ili telefon.');
  const c = err('tel', t && !telOk(t) ? 'Proverite broj, na primer +381 60 123 4567.' : '');
  const d = err('opis', o.length > 9 ? '' : 'Opišite projekat u bar jednoj rečenici.'); return a && b && c && d; }
let tried = false; form.addEventListener('input', () => { if (tried) check(); sent.innerHTML = ''; });
form.addEventListener('submit', e => { e.preventDefault(); tried = true; sent.innerHTML = '';
  if (!check()) return $('[aria-invalid=true]', form).focus();
  /* PRODUKCIJA: ovde ide poziv odobrenog backenda; uspeh se prikazuje tek posle potvrde servera. */
  sent.innerHTML = '<div class="sent"><b>Ovo je demonstraciona forma — upit nije poslat.</b>Sva polja su ispravno popunjena. Možete da izmenite unos ili da ga obrišete.<br><button type="button" id="f-clear">Obrišite unos</button></div>'; });
form.addEventListener('click', e => { if (e.target.id === 'f-clear') { form.reset(); tried = false; sent.innerHTML = ''; F('ime').focus(); } });

/* ---------- pristupačnost pokreta: prekidač se vidi samo kad uređaj traži smanjene animacije ---------- */
const mb = $('#motion'); const labelM = () => { mb.hidden = !sysReduce.matches || CONFIG.motion === 'on'; mb.textContent = still() ? 'Uključite animacije' : 'Isključite animacije'; };
mb.onclick = () => { const on = still(); root.classList.toggle('rm', !on); try { on ? localStorage.setItem('zp-motion', 'on') : localStorage.removeItem('zp-motion'); } catch {} labelM(); layoutLine(); tick(); };
sysReduce.addEventListener('change', () => { let m; try { m = localStorage.getItem('zp-motion'); } catch {} root.classList.toggle('rm', CONFIG.motion !== 'on' && sysReduce.matches && m !== 'on'); labelM(); relayout(); }); labelM();

/* ---------- start ---------- */
caption(); reveal(home); reveal($('#contact')); render(true); relayout();
}
