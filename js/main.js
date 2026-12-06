/* Lumora Los Cabos: interactions */
{
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const IMG = 'assets/img/';
const root = document.documentElement;
const body = document.body;
const go = sel => { const el = $(sel); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };

/* ---------- Data ---------- */
const SCENES = [
  { img: 'compound.jpg', alt: 'Palm trees and white resort buildings reflected in a pool at dusk', chapter: 'The compound', kicker: 'Outside', title: 'Palm Courtyard', loc: 'Km 19 Coastal Road, Los Cabos',
    text: 'Twelve hectares of palms, reflecting pools and white stone walls, glowing softly as the sun goes down over the desert.',
    specs: [['scan', '12 ha grounds'], ['waves', '3 pools'], ['bed', '48 suites'], ['sun', 'Sunny all year']], link: '#grounds',
    from: 'translate3d(7%,1.5%,0) scale(1.22)', to: 'translate3d(-7%,-1%,0) scale(1.26)', enter: 'flash' },
  { img: 'grounds.jpg', alt: 'Resort pool and restaurant lit at blue hour', chapter: 'Around the grounds', kicker: 'Outside', title: 'Lagoon Pool Terrace', loc: 'Lower terrace, east wing',
    text: 'Lanterns come on as the light fades, and the pool turns into a mirror for the dining room and the palms.',
    specs: [['waves', '40 m pool'], ['clock', 'Until 10 pm'], ['fork', 'Pool bar'], ['users', 'Adults only']], link: '#experiences',
    from: 'translate3d(8%,0,0) scale(1.26) rotate(-.8deg)', to: 'translate3d(-6%,-1%,0) scale(1.2) rotate(.4deg)', enter: 'pan' },
  { img: 'arrival.jpg', alt: 'Long pool leading to a glowing entrance pavilion at night', chapter: 'The arrival', kicker: 'Arriving', title: 'Lantern Pavilion', loc: 'Main entrance',
    text: 'Every arrival starts here: a cold towel, a glass of hibiscus and a slow walk along the water toward the lobby.',
    specs: [['car', 'Valet parking'], ['clock', 'Check in 3 pm'], ['users', 'Private host'], ['spark', 'Welcome drink']], link: '#book',
    from: 'translate3d(0,0,0) scale(1.12)', to: 'translate3d(0,3%,0) scale(1.55)', origin: '50% 56%', enter: 'pan' },
  { img: 'entrance.jpg', alt: 'Glass walled hall with floating stairs and a view of the pool', chapter: 'Step inside', kicker: 'Inside', title: 'Glass House Hall', loc: 'Lobby level',
    text: 'Floor to ceiling glass opens the hall to the pool deck, so the sea breeze follows you all the way in.',
    specs: [['scan', 'Open plan'], ['waves', 'Pool deck'], ['sun', 'Natural light'], ['chat', 'Concierge']], link: '#rooms',
    from: 'translate3d(7%,0,0) scale(1.24)', to: 'translate3d(-5%,1.5%,0) scale(1.32)', enter: 'push' },
  { img: 'lounge.jpg', alt: 'Double height lounge with leather chairs and a marble wall', chapter: 'The lounge', kicker: 'Inside', title: 'Grand Lounge', loc: 'Lobby level, west wing',
    text: 'A double height living room with a library, a fireplace and a bar that pours the first mezcal at five.',
    specs: [['scan', 'Double height'], ['fork', 'Lounge bar'], ['clock', 'Open all day'], ['users', 'Live music']], link: '#dining',
    from: 'translate3d(3%,1%,0) scale(1.16)', to: 'translate3d(-3%,-2%,0) scale(1.36)', origin: '45% 60%', enter: 'push' },
  { img: 'suite.jpg', alt: 'Suite with a wooden bed, a glass room and a desert view', chapter: 'Your suite', kicker: 'Suite', title: 'Ocean Glass Suite', loc: 'Cliff wing, level 2',
    text: 'A glass walled bedroom set into the rock, with a stone bath, a daybed by the window and the sea in every frame.',
    specs: [['scan', '86 m²'], ['bed', 'King bed'], ['bath', 'Stone bath'], ['users', '2 guests']], room: 'ocean',
    from: 'translate3d(0,0,0) scale(1.12)', to: 'translate3d(-2%,-1%,0) scale(1.42)', origin: '64% 62%', enter: 'push' },
  { img: 'view.jpg', alt: 'Bedroom window with curtains opening to the ocean', chapter: 'The view', kicker: 'Balcony', title: 'Ocean Balcony', loc: 'Every suite faces the water',
    text: 'Open the curtains and step out. Morning swims, afternoon naps and sunsets that make everyone go quiet.',
    specs: [['waves', 'Sea view'], ['sun', 'West facing'], ['spark', 'Sunset hour'], ['bed', 'Daybed']], link: '#rooms',
    from: 'scale(1.1)', to: 'translate3d(0,2%,0) scale(1.5)', origin: '50% 58%', enter: 'push' }
];

const LOVES = [438, 362, 291, 247, 318, 526, 604];
const SAVES = [157, 96, 120, 64, 88, 214, 287];

const ROOMS = [
  { id: 'ocean', name: 'Ocean Glass Suite', cat: 'suites', tag: 'Suite', img: 'suite.jpg', alt: 'Ocean Glass Suite with a wooden bed and glass walls', size: 86, guests: 2, bed: 'King bed', view: 'Ocean view', price: 640,
    text: 'A glass walled bedroom set into the rock, with a deep stone bath, a daybed by the window and the sea filling every frame.',
    amen: ['Private terrace', 'Stone bath', 'Rain shower', 'Espresso bar', 'Daily breakfast'] },
  { id: 'villa', name: 'Cliff Pool Villa', cat: 'villas', tag: 'Villa', img: 'villa.jpg', alt: 'White villa with a private pool', size: 210, guests: 4, bed: '2 bedrooms', view: 'Private pool', price: 1450,
    text: 'Two bedrooms, an outdoor living room and a heated plunge pool that spills toward the horizon. Your own butler is one call away.',
    amen: ['Heated plunge pool', 'Butler service', 'Outdoor kitchen', 'Two bathrooms', 'Airport transfer'] },
  { id: 'sky', name: 'Sky Deck Retreat', cat: 'suites', tag: 'Suite', img: 'skydeck.jpg', alt: 'A bed on an open air deck above the water', size: 64, guests: 2, bed: 'King bed', view: 'Open air deck', price: 580,
    text: 'A bed under the open sky on a private wooden deck, with sliding screens for shade and a telescope for clear nights.',
    amen: ['Open air bed', 'Outdoor shower', 'Telescope', 'Minibar', 'Daily breakfast'] },
  { id: 'garden', name: 'Garden Pavilion', cat: 'villas', tag: 'Villa', img: 'pavilion.jpg', alt: 'Timber bedroom opening to a garden', size: 120, guests: 3, bed: 'King bed and daybed', view: 'Garden view', price: 820,
    text: 'Warm timber, linen and a private courtyard of palms. Quiet, shaded and the favorite of guests traveling with a small dog.',
    amen: ['Private courtyard', 'Soaking tub', 'Pet friendly', 'Record player', 'Daily breakfast'] },
  { id: 'king', name: 'Signature King Room', cat: 'suites', tag: 'Room', img: 'king.jpg', alt: 'Signature King Room with soft lighting', size: 48, guests: 2, bed: 'King bed', view: 'Pool view', price: 390,
    text: 'Soft lighting, a hand woven headboard and a balcony over the lagoon pool. Everything you need and nothing you do not.',
    amen: ['Balcony', 'Rain shower', 'Smart TV', 'Minibar', 'Fast WiFi'] },
  { id: 'residence', name: 'Lumora Residence', cat: 'residences', tag: 'Residence', img: 'residence.jpg', alt: 'Modern white residence with a lap pool', size: 340, guests: 6, bed: '3 bedrooms', view: 'Ocean and pool', price: 2900,
    text: 'A three bedroom home with a lap pool, a chef ready kitchen and a rooftop terrace. Built for families and long, unhurried stays.',
    amen: ['Lap pool', 'Private chef', 'Rooftop terrace', 'Three bathrooms', 'Car and driver'] }
];

const PKGS = {
  none: { name: 'No package', price: 0 },
  weekend: { name: 'Slow Weekend', price: 400, room: 'king', nights: 2 },
  honeymoon: { name: 'Honeymoon Escape', price: 840, room: 'ocean', nights: 4 },
  wellness: { name: 'Wellness Reset', price: 1050, room: 'sky', nights: 5 }
};

const SPOTS = [
  { k: 'Pool', t: 'Lagoon Pool', d: 'A curving freshwater pool with a swim up bar, shaded loungers and towel service from sunrise.' },
  { k: 'Beach', t: 'Beach Club', d: 'Umbrellas, paddle boards and snorkel gear in a sheltered cove. Lunch is served right on the sand.' },
  { k: 'Garden', t: 'Palm Garden', d: 'Shaded paths, hammocks and a herb garden that supplies our kitchens every morning.' },
  { k: 'Lounge', t: 'Cliff Lounge', d: 'Daybeds on the northern point with the widest view on the property. Best just before sunset.' },
  { k: 'View', t: 'Ocean Horizon', d: 'Humpback whales pass close to shore from December to March. Ask the concierge for binoculars.' }
];

const VENUES = [
  { name: 'Salt', k: 'Seafood by the sea', d: 'Morning catch, open fire and citrus from our own garden. Tables sit right on the cliff edge, so lunch in winter often comes with whales.',
    h: [['Lunch', '12:00 to 16:00'], ['Dinner', '18:30 to 22:30']], s: ['Grilled lobster, chili butter', 'Yellowtail aguachile', 'Charred corn and lime'] },
  { name: 'Ember', k: 'Wood fire grill', d: 'A warm dining room built around a wood fire grill, with slow cooked meats, smoky vegetables and a long list of Mexican wines.',
    h: [['Dinner', '18:00 to 23:00'], ['Closed', 'Mondays']], s: ['Short rib in mole negro', 'Coal roasted carrots', 'Valle de Guadalupe wine flight'] },
  { name: 'Lune', k: 'Rooftop bar', d: 'Cocktails, mezcal and small plates under the open sky, with a DJ on weekends and the best seat in the house for the sunset.',
    h: [['Daily', '17:00 to 01:00'], ['Sunset sets', 'Fri and Sat']], s: ['Smoked mezcal sour', 'Tuna tostadas', 'Stargazer cocktail flight'] }
];

const ANSWERS = [
  [['check in', 'check out', 'checkin', 'checkout', 'arrival time'], 'Check in starts at 3 pm and check out is at 12 noon. Arriving early? Your bags go straight to the suite while you enjoy the pool.'],
  [['airport', 'transfer', 'pick up', 'pickup', 'taxi', 'car', 'driver'], 'Our drivers meet you at Los Cabos International Airport. The ride takes about 25 minutes and costs $95 each way for up to four guests.'],
  [['spa', 'massage', 'ritual', 'treatment'], 'The Cliff Spa is open daily from 9 am to 8 pm. Tell me a day and time and I will hold a ritual for you.'],
  [['pet', 'pets', 'dog', 'dogs', 'cat'], 'Small dogs are welcome in our Garden Pavilions, with a bed, bowls and treats waiting on arrival.'],
  [['table', 'restaurant', 'dinner', 'lunch', 'breakfast', 'dining', 'salt', 'ember', 'lune'], 'Lovely choice. Which evening, and for how many guests? I will find you the best table for the sunset.'],
  [['pool', 'pools', 'swim'], 'All three pools are open from 6 am to 10 pm. The lowest terrace pool is for adults only.'],
  [['wifi', 'internet'], 'Fast WiFi reaches every suite, pool and garden, free for all guests.'],
  [['price', 'prices', 'rate', 'rates', 'cost', 'how much'], 'Rooms start at $390 per night for the Signature King Room. Villas with private pools start at $1,450.'],
  [['beach', 'sea', 'ocean', 'whale', 'whales'], 'Our private cove is a two minute walk down the cliff path. Whales pass close to shore from December to March.'],
  [['thank', 'thanks'], 'My pleasure. Anything else I can help with?'],
  [['hello', 'hi', 'hey', 'hola', 'good morning', 'good evening'], 'Hello! Ask me about rooms, dining, the spa or getting here.']
];
const FALLBACK = 'Thank you, a member of our team will follow up shortly. Meanwhile, ask me about rooms, dining, the spa or transfers.';

/* ---------- Toast ---------- */
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- Theme ---------- */
const sysDark = matchMedia('(prefers-color-scheme: dark)');
const theme = () => root.dataset.theme || (sysDark.matches ? 'dark' : 'light');
let themeChosen = false;
try { themeChosen = !!localStorage.getItem('lumoraTheme'); } catch (e) { /* ignore */ }
function syncTheme() {
  $$('[data-theme-set]').forEach(b => b.classList.toggle('is-active', b.dataset.themeSet === theme()));
}
function setTheme(t, from) {
  const apply = () => {
    root.dataset.theme = t;
    themeChosen = true;
    try { localStorage.setItem('lumoraTheme', t); } catch (e) { /* storage may be blocked */ }
    syncTheme();
  };
  if (t === theme()) return;
  if (!document.startViewTransition || reduce || !from) return apply();
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
      { duration: 800, easing: 'cubic-bezier(.22,.61,.36,1)', pseudoElement: '::view-transition-new(root)' });
  }).catch(() => {});
}
sysDark.addEventListener('change', () => { if (!themeChosen) root.dataset.theme = sysDark.matches ? 'dark' : 'light'; syncTheme(); });
syncTheme();
$$('[data-theme-set]').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet, b)));

/* ---------- Hero title split ---------- */
const heroTitle = $('#heroTitle');
{
  const txt = heroTitle.textContent.trim();
  let ci = 0;
  heroTitle.setAttribute('aria-label', txt);
  heroTitle.innerHTML = txt.split(' ').map(w =>
    `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="ch" style="--i:${ci++}">${c}</span>`).join('')}</span>`).join(' ');
}

/* ---------- Camera tour ---------- */
const D = reduce ? 6500 : 5200;   // time each scene holds
const T = reduce ? 900 : 1700;    // transition length
const hero = $('#top');
const frame = $('#frame');
const tourEl = $('#tour');
const flashEl = $('#flash');
const badge = $('#badge');
const badgeP = $('#badgeP');

const layers = SCENES.map(s => {
  const d = document.createElement('div');
  d.className = 'scene';
  const im = new Image();
  im.alt = s.alt;
  im.decoding = 'async';
  im.src = IMG + s.img;
  d.appendChild(im);
  tourEl.appendChild(d);
  return d;
});

const segs = SCENES.map((s, i) => {
  const b = document.createElement('button');
  b.className = 'seg';
  b.setAttribute('aria-label', 'Go to ' + s.chapter);
  b.innerHTML = '<i></i>';
  b.addEventListener('click', () => jump(i));
  $('#tourSegs').appendChild(b);
  return b;
});

const FX = {
  pan: {
    in: [{ opacity: 0, transform: 'translate3d(18%,0,0) scale(1.06)', filter: 'blur(8px)' }, { opacity: 1, transform: 'translate3d(0,0,0) scale(1)', filter: 'blur(0px)' }],
    out: [{ opacity: 1, transform: 'translate3d(0,0,0) scale(1)', filter: 'blur(0px)' }, { opacity: .5, transform: 'translate3d(-18%,0,0) scale(1.06)', filter: 'blur(8px)' }]
  },
  back: {
    in: [{ opacity: 0, transform: 'translate3d(-18%,0,0) scale(1.06)', filter: 'blur(8px)' }, { opacity: 1, transform: 'translate3d(0,0,0) scale(1)', filter: 'blur(0px)' }],
    out: [{ opacity: 1, transform: 'translate3d(0,0,0) scale(1)', filter: 'blur(0px)' }, { opacity: .5, transform: 'translate3d(18%,0,0) scale(1.06)', filter: 'blur(8px)' }]
  },
  push: {
    in: [{ opacity: 0, transform: 'scale(.82)', filter: 'blur(12px) brightness(1.35)' }, { opacity: 1, transform: 'scale(1)', filter: 'blur(0px) brightness(1)' }],
    out: [{ opacity: 1, transform: 'scale(1)', filter: 'blur(0px) brightness(1)' }, { opacity: 1, offset: .55 }, { opacity: 0, transform: 'scale(1.7)', filter: 'blur(18px) brightness(1.4)' }]
  },
  flash: {
    in: [{ opacity: 0, transform: 'scale(1.1)', filter: 'brightness(2.2) blur(6px)' }, { opacity: 1, transform: 'scale(1)', filter: 'brightness(1) blur(0px)' }],
    out: [{ opacity: 1, filter: 'brightness(1)' }, { opacity: 0, filter: 'brightness(2.6)' }]
  },
  fade: { in: [{ opacity: 0 }, { opacity: 1 }], out: [{ opacity: 1 }, { opacity: 0 }] }
};

const tour = { i: -1, t: 0, clock: 0, playing: true, visible: true, started: false };
let pausedAnims = [];
const activeTour = () => tour.started && tour.playing && tour.visible && !document.hidden;
const allAnims = () => [...layers.flatMap(l => l.getAnimations({ subtree: true })), ...flashEl.getAnimations()];
function pauseTour() {
  const run = allAnims().filter(a => a.playState === 'running');
  run.forEach(a => a.pause());
  pausedAnims = [...new Set([...pausedAnims.filter(a => a.playState === 'paused'), ...run])];
}
function resumeTour() {
  pausedAnims.forEach(a => { if (a.playState === 'paused') a.play(); });
  pausedAnims = [];
}
function syncTourState() { activeTour() ? resumeTour() : pauseTour(); }

function runScene(n, kind) {
  const prevI = tour.i, prev = layers[prevI], next = layers[n], s = SCENES[n];
  const fx = reduce ? FX.fade : (FX[kind] || FX.fade);
  layers.forEach((l, k) => {
    if (k !== n && k !== prevI) {
      l.getAnimations({ subtree: true }).forEach(a => a.cancel());
      l.style.opacity = 0; l.style.zIndex = 0;
    }
  });
  next.getAnimations({ subtree: true }).forEach(a => a.cancel());
  next.style.zIndex = 2; next.style.opacity = 1;
  const img = next.firstElementChild;
  img.style.transformOrigin = s.origin || '50% 50%';
  img.animate(reduce ? [{ transform: 'scale(1.08)' }, { transform: 'scale(1.08)' }] : [{ transform: s.from }, { transform: s.to }],
    { duration: D + T + 400, easing: 'cubic-bezier(.37,0,.63,1)', fill: 'both' });
  next.animate(fx.in, { duration: T, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' });
  if (prev && prevI !== n) {
    prev.style.zIndex = 1;
    prev.getAnimations().forEach(a => a.cancel());
    prev.animate(fx.out, { duration: T, easing: 'cubic-bezier(.55,0,.7,.2)', fill: 'both' });
  }
  if (!reduce && (kind === 'push' || kind === 'flash')) {
    flashEl.animate([{ opacity: 0 }, { opacity: kind === 'flash' ? .8 : .24, offset: .42 }, { opacity: 0 }],
      { duration: T * 1.15, easing: 'ease-in-out' });
  }
  tour.i = n; tour.t = 0;
  if (!activeTour()) pauseTour();
  updateHud(n);
  updateCard(n);
}
const nextScene = () => { const n = (tour.i + 1) % SCENES.length; runScene(n, SCENES[n].enter); };
const prevScene = () => runScene((tour.i - 1 + SCENES.length) % SCENES.length, 'back');
function jump(n) {
  if (n === tour.i) return;
  runScene(n, n === tour.i + 1 ? SCENES[n].enter : n < tour.i ? 'back' : 'push');
}
$('#tourNext').addEventListener('click', nextScene);
$('#tourPrev').addEventListener('click', prevScene);

function setPlaying(v) {
  tour.playing = v;
  badge.classList.toggle('paused', !v);
  badge.setAttribute('aria-label', v ? 'Pause camera tour' : 'Play camera tour');
  $('#setAuto').checked = v;
  syncTourState();
}
badge.addEventListener('click', () => { setPlaying(!tour.playing); toast(tour.playing ? 'Camera tour playing' : 'Camera tour paused'); });

function updateHud(n) {
  segs.forEach((b, k) => {
    b.classList.toggle('done', k < n);
    b.firstElementChild.style.width = '';
    b.setAttribute('aria-current', k === n ? 'step' : 'false');
  });
}

/* Scene card */
const card = $('#sceneCard');
const liked = new Set(), saved = new Set();
let cardT;
function updateCard(n) {
  const s = SCENES[n];
  clearTimeout(cardT);
  card.classList.add('out');
  cardT = setTimeout(() => {
    $('#scKicker').textContent = `Scene ${n + 1} of ${SCENES.length} · ${s.kicker}`;
    $('#scTitle').textContent = s.title;
    $('#scLoc').textContent = s.loc;
    $('#scText').textContent = s.text;
    $('#scSpecs').innerHTML = s.specs.map(([ic, t]) => `<li><svg class="ico"><use href="#i-${ic}"/></svg>${t}</li>`).join('');
    setAct($('#actLove'), liked.has(n), LOVES[n] + (liked.has(n) ? 1 : 0), '#loveN');
    setAct($('#actSave'), saved.has(n), SAVES[n] + (saved.has(n) ? 1 : 0), '#saveN');
    card.classList.add('pre');
    card.classList.remove('out');
    void card.offsetWidth;
    card.classList.remove('pre');
  }, tour.started ? 260 : 0);
}

function setAct(b, on, n, sel) {
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', String(on));
  $(sel).textContent = n.toLocaleString('en-US');
}
function bumpCount(sel) {
  if (!reduce) $(sel).animate([{ transform: 'translateY(-6px)', color: 'var(--sun)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)' });
}
function burst(el) {
  if (reduce) return;
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('i');
    p.className = 'burst';
    el.appendChild(p);
    const a = Math.PI * 2 * i / 10, r = 22 + Math.random() * 12;
    p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)`, opacity: 0 }],
      { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => p.remove();
  }
}
$('#actLove').addEventListener('click', e => {
  const b = e.currentTarget, n = tour.i;
  liked.has(n) ? liked.delete(n) : liked.add(n);
  setAct(b, liked.has(n), LOVES[n] + (liked.has(n) ? 1 : 0), '#loveN');
  bumpCount('#loveN');
  if (liked.has(n)) burst(b.firstElementChild);
});
$('#actSave').addEventListener('click', e => {
  const b = e.currentTarget, n = tour.i;
  saved.has(n) ? saved.delete(n) : saved.add(n);
  setAct(b, saved.has(n), SAVES[n] + (saved.has(n) ? 1 : 0), '#saveN');
  bumpCount('#saveN');
  toast(saved.has(n) ? `${SCENES[n].title} saved to your wishlist` : 'Removed from your wishlist');
});
$('#actShare').addEventListener('click', async () => {
  const data = { title: 'Lumora Los Cabos', text: SCENES[tour.i].title + ' at Lumora', url: location.href };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    throw new Error('no share');
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    try { await navigator.clipboard.writeText(location.href); toast('Link copied'); }
    catch (e2) { toast('Copy the page address from your browser to share'); }
  }
});
$('#scOpen').addEventListener('click', () => {
  const s = SCENES[tour.i];
  if (s.room) openRoom(s.room); else go(s.link);
});

/* Hero visibility, keyboard and parallax */
new IntersectionObserver(([e]) => { tour.visible = e.isIntersecting; syncTourState(); }, { threshold: .04 }).observe(hero);
document.addEventListener('visibilitychange', syncTourState);

let parallaxOn = true;
if (fine && !reduce) {
  frame.addEventListener('pointermove', e => {
    if (!parallaxOn) return;
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * 2);
    frame.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5) * 2);
  });
  frame.addEventListener('pointerleave', () => { frame.style.setProperty('--mx', 0); frame.style.setProperty('--my', 0); });
}

/* ---------- Frame cutouts (the liquid notches) ---------- */
const media = $('#media'), leftCard = $('#leftCard'), railCol = $('#railCol'), scEdge = $('#scEdge');
const shown = el => el.offsetParent !== null;
function roundPath(pts, rads, flags) {
  const n = pts.length, f = v => +v.toFixed(2);
  const info = pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    const l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const d1 = l1 ? [(p[0] - a[0]) / l1, (p[1] - a[1]) / l1] : [0, 0];
    const d2 = l2 ? [(b[0] - p[0]) / l2, (b[1] - p[1]) / l2] : [0, 0];
    return { p, l1, l2, d1, d2, sweep: d1[0] * d2[1] - d1[1] * d2[0] >= 0 ? 1 : 0 };
  });
  const fl = flags || info.map(v => v.sweep);
  let d = '';
  info.forEach((v, i) => {
    const r = Math.max(0, Math.min(rads[i], v.l1 / 2, v.l2 / 2));
    const s = [v.p[0] - v.d1[0] * r, v.p[1] - v.d1[1] * r], e = [v.p[0] + v.d2[0] * r, v.p[1] + v.d2[1] * r];
    d += `${i ? 'L' : 'M'}${f(s[0])} ${f(s[1])}A${f(r)} ${f(r)} 0 0 ${fl[i]} ${f(e[0])} ${f(e[1])}`;
  });
  return { d: d + 'Z', flags: fl };
}
let notchDepth = 84;
function heroPoints(closed) {
  const w = media.clientWidth, h = media.clientHeight;
  const big = innerWidth > 760, R = big ? 36 : 24, RN = 40, r = 30, S = 7;
  const pts = [], rad = [];
  const add = (x, y, rr) => { pts.push([x, y]); rad.push(rr); };
  const navTop = parseFloat(getComputedStyle(nav).top) || 0;
  const mTop = hero.offsetTop + frame.offsetTop + media.offsetTop;
  add(0, 0, R);
  if (shown(searchEl)) {
    const g = 12, half = searchEl.offsetWidth / 2 + g;
    const depth = navTop + searchEl.offsetTop + searchEl.offsetHeight + g - mTop;
    notchDepth = depth;
    const c = w / 2, dd = closed ? 0 : depth;
    add(c - half, 0, RN); add(c - half, dd, RN); add(c + half, dd, RN); add(c + half, 0, RN);
  } else {
    notchDepth = navTop + exBtn.offsetTop + exBtn.offsetHeight - mTop;
  }
  add(w, 0, R); add(w, h, R);
  if (shown(leftCard)) {
    const cL = leftCard.offsetLeft, cR = cL + leftCard.offsetWidth, cT = closed ? h : leftCard.offsetTop;
    add(cR, h, R); add(cR, cT, r);
    if (shown(railCol)) {
      const colR = railCol.offsetLeft + railCol.offsetWidth, colT = closed ? h : railCol.offsetTop;
      add(cL, cT, r); add(cL, h, S); add(colR, h, S); add(colR, colT, r); add(0, colT, R);
    } else {
      add(0, cT, R);
    }
  } else {
    add(0, h, R);
  }
  return { pts, rad };
}
let flowing = false;
function layoutHero(intro) {
  if (flowing && !intro) return;
  const fin = heroPoints(false), open = roundPath(fin.pts, fin.rad);
  frame.style.setProperty('--nd', notchDepth + 'px');
  if (intro && !reduce) {
    const c = heroPoints(true);
    media.style.clipPath = `path('${roundPath(c.pts, c.rad, open.flags).d}')`;
    void media.offsetWidth;
    flowing = true;
    media.classList.add('flow');
    requestAnimationFrame(() => { media.style.clipPath = `path('${open.d}')`; });
    setTimeout(() => { media.classList.remove('flow'); flowing = false; layoutHero(); }, 1700);
  } else {
    media.style.clipPath = `path('${open.d}')`;
  }
  layoutCard();
}
function layoutCard() {
  const cw = card.offsetWidth, ch = card.offsetHeight, cut = badge.offsetWidth + 24;
  const { d } = roundPath([[0, 0], [cw, 0], [cw, ch], [cut, ch], [cut, ch - cut], [0, ch - cut]], [30, 30, 30, 30, 24, 30]);
  card.style.clipPath = `path('${d}')`;
  scEdge.setAttribute('d', d);
}
if ('ResizeObserver' in window) {
  new ResizeObserver(() => layoutHero()).observe(frame);
  new ResizeObserver(() => layoutCard()).observe(card);
}
if (document.fonts) document.fonts.ready.then(() => layoutHero());

/* ---------- Rail, popovers and settings ---------- */
const pops = $$('.pop');
const closePops = () => { pops.forEach(p => p.classList.remove('open')); $$('[data-pop]').forEach(b => b.setAttribute('aria-expanded', 'false')); };
$$('[data-pop]').forEach(b => {
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', e => {
    e.stopPropagation();
    const p = $('#' + b.dataset.pop), was = p.classList.contains('open');
    closePops();
    if (!was) { p.classList.add('open'); b.setAttribute('aria-expanded', 'true'); b.classList.remove('has-dot'); }
  });
});
pops.forEach(p => p.addEventListener('click', e => e.stopPropagation()));
document.addEventListener('click', closePops);
$$('.pop a').forEach(a => a.addEventListener('click', closePops));

$$('[data-act]').forEach(b => b.addEventListener('click', () => {
  const act = b.dataset.act;
  if (act === 'home') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  if (act === 'rooms') go('#rooms');
  if (act === 'chat') openChat();
  if (act === 'search') {
    if (shown(searchEl) && scrollY < 40) setTimeout(() => openDrop('dates'), 0);
    else { go('#book'); setTimeout(() => openCal(0), reduce ? 50 : 900); }
  }
}));

$('#setAuto').addEventListener('change', e => setPlaying(e.target.checked));
$('#setGrain').addEventListener('change', e => $('#grain').classList.toggle('off', !e.target.checked));
$('#setParallax').addEventListener('change', e => {
  parallaxOn = e.target.checked;
  if (!parallaxOn) { frame.style.setProperty('--mx', 0); frame.style.setProperty('--my', 0); }
});

/* ---------- Navbar (fixed, three glass pieces) ---------- */
const nav = $('#nav');
const exBtn = $('#exploreBtn'), explore = $('#explore'), exList = $('#exList'), exInd = $('#exInd');
const exLinks = $$('a', exList), exMedia = $('#exMedia'), exCap = $('#exCap');
const exImgs = exLinks.map(a => {
  const im = new Image();
  im.alt = '';
  im.decoding = 'async';
  im.loading = 'lazy';
  im.src = IMG + a.dataset.img;
  exMedia.insertBefore(im, exCap);
  return im;
});
let activeLink = null;
function previewLink(a) {
  const i = exLinks.indexOf(a);
  exImgs.forEach((im, k) => im.classList.toggle('on', k === i));
  exCap.textContent = a.dataset.note;
  exInd.style.setProperty('--y', a.offsetTop + 'px');
  exInd.style.setProperty('--h', a.offsetHeight + 'px');
}
function setExplore(v) {
  explore.classList.toggle('open', v);
  explore.setAttribute('aria-hidden', String(!v));
  exBtn.setAttribute('aria-expanded', String(v));
  if (v) { closeDrops(); previewLink(activeLink || exLinks[0]); }
}
exLinks.forEach(a => {
  a.addEventListener('mouseenter', () => previewLink(a));
  a.addEventListener('focus', () => previewLink(a));
  a.addEventListener('click', () => setExplore(false));
});
exList.addEventListener('mouseleave', () => previewLink(activeLink || exLinks[0]));
exBtn.addEventListener('click', e => { e.stopPropagation(); setExplore(!explore.classList.contains('open')); });
explore.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', () => setExplore(false));
function markLink(a) { exLinks.forEach(l => l.classList.toggle('on', l === a)); }
const spy = exLinks.map(a => ({ el: $(a.getAttribute('href')), link: a }));

/* Search pill: check in, room type, max price */
const searchEl = $('#search');
const navCal = $('#navCal');
const drops = { dates: $('#dropDates'), type: $('#dropType'), price: $('#dropPrice') };
const sfBtns = $$('.sf', searchEl);
const CATS = [['all', 'All rooms'], ['suites', 'Suites'], ['villas', 'Villas'], ['residences', 'Residences']];
const PRICES = [[Infinity, 'Any price'], [600, '$600'], [1000, '$1,000'], [1500, '$1,500'], [3000, '$3,000']];
const RF = { cat: 'all', max: Infinity };
const matchRoom = (r, cat = RF.cat, max = RF.max) => (cat === 'all' || r.cat === cat) && r.price <= max;
const countRooms = (cat, max) => ROOMS.filter(r => matchRoom(r, cat, max)).length;
const stays = n => n + (n === 1 ? ' stay' : ' stays');
function renderDrops() {
  drops.type.innerHTML = CATS.map(([v, t], i) => {
    const n = countRooms(v, RF.max);
    return `<button type="button" class="sf-opt${n ? '' : ' none'}" role="option" style="--i:${i}" data-cat="${v}" aria-selected="${v === RF.cat}">${t}<small>${stays(n)}</small></button>`;
  }).join('');
  drops.price.innerHTML = PRICES.map(([v, t], i) => {
    const n = countRooms(RF.cat, v);
    return `<button type="button" class="sf-opt${n ? '' : ' none'}" role="option" style="--i:${i}" data-max="${v}" aria-selected="${v === RF.max}">${v === Infinity ? t : 'Up to ' + t}<small>${stays(n)}</small></button>`;
  }).join('');
}
function closeDrops() {
  Object.values(drops).forEach(d => d.classList.remove('open'));
  sfBtns.forEach(b => b.setAttribute('aria-expanded', 'false'));
}
function openDrop(k) {
  const was = drops[k].classList.contains('open');
  closeDrops();
  setExplore(false);
  if (was) return;
  const btn = sfBtns.find(b => b.dataset.drop === k);
  if (k === 'dates') openCal(0, navCal);
  else { renderDrops(); drops[k].style.setProperty('--x', (btn.offsetLeft + btn.offsetWidth / 2) + 'px'); }
  drops[k].classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
}
sfBtns.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); openDrop(b.dataset.drop); }));
searchEl.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', closeDrops);
function bumpVal(sel, txt) {
  const el = $(sel);
  el.textContent = txt;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}
function afterSearch() {
  const n = countRooms(RF.cat, RF.max);
  toast(n ? `${stays(n)} match your search` : 'Nothing matches yet, try a higher price');
  const r = $('#rooms').getBoundingClientRect();
  if (r.top > innerHeight * .5 || r.bottom < innerHeight * .3) setTimeout(() => go('#rooms'), 250);
}
drops.type.addEventListener('click', e => {
  const o = e.target.closest('[data-cat]');
  if (!o) return;
  roomTabsCtl.pick(CATS.findIndex(c => c[0] === o.dataset.cat));
  closeDrops();
  afterSearch();
});
drops.price.addEventListener('click', e => {
  const o = e.target.closest('[data-max]');
  if (!o) return;
  RF.max = +o.dataset.max;
  bumpVal('#sfPrice', PRICES.find(p => p[0] === RF.max)[1]);
  applyRooms();
  closeDrops();
  afterSearch();
});

/* ---------- Reveal and counters ---------- */
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
const observeReveal = (els) => els.forEach(el => revealIO.observe(el));
observeReveal($$('.rv, #contactMap, #wordmark'));

function countUp(el) {
  const to = +el.dataset.to, t0 = performance.now(), dur = reduce ? 1 : 1700;
  const step = now => {
    const p = clamp((now - t0) / dur, 0, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function initCounters() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
  }), { threshold: .6 });
  $$('.count').forEach(c => io.observe(c));
}

/* Statement words */
const statement = $('#statement');
statement.innerHTML = statement.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
const words = $$('.wd', statement);
let litCount = -1;
function litWords() {
  const r = statement.getBoundingClientRect();
  const p = reduce ? 1 : clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .35), 0, 1);
  const n = Math.round(p * words.length);
  if (n === litCount) return;
  litCount = n;
  words.forEach((w, i) => w.classList.toggle('lit', i < n));
}

/* Wordmark letters */
const wordmark = $('#wordmark');
wordmark.innerHTML = [...wordmark.textContent.trim()].map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join('');

/* ---------- Ticker ---------- */
const TICK = [['waves', 'Infinity pools'], ['leaf', 'Cliff spa'], ['fork', 'Ocean dining'], ['sunset', 'Sunset cabanas'], ['spark', 'Private beach cove'], ['star', 'Stargazing deck'], ['clock', 'Slow mornings'], ['plane', 'Airport transfers'], ['heart', 'Golden evenings']];
const ticker = $('#ticker');
{
  const h = TICK.map(([ic, t]) => `<span class="tk-item"><span class="tk-ic"><svg class="ico"><use href="#i-${ic}"/></svg></span>${t}</span>`).join('');
  ticker.innerHTML = h + h + h + h;
}
const mqAnims = reduce ? [] : [ticker.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 90000, iterations: Infinity })];
let tkHover = false;
ticker.parentElement.addEventListener('pointerenter', () => { tkHover = true; });
ticker.parentElement.addEventListener('pointerleave', () => { tkHover = false; });
let mqSpeed = 1, scrollVel = 0;

/* ---------- Rooms ---------- */
const roomGrid = $('#roomGrid');
roomGrid.innerHTML = ROOMS.map((r, i) => `
  <article class="room rv" style="--d:${i % 3}" data-id="${r.id}" data-cat="${r.cat}">
    <div class="room-card" tabindex="0" role="button" aria-label="View ${r.name}" data-cursor="View">
      <img class="room-img" src="${IMG + r.img}" alt="${r.alt}" loading="lazy" decoding="async">
      <span class="room-tag glass">${r.tag}</span>
      <button class="room-like glass" aria-label="Save ${r.name}" aria-pressed="false"><svg class="ico"><use href="#i-heart"/></svg></button>
      <span class="room-view">View<br>room</span>
      <div class="room-info glass">
        <div><h3>${r.name}</h3><p class="room-meta">${r.size} m² · ${r.guests} guests · ${r.view}</p></div>
        <div class="room-price"><b>${money(r.price)}</b><small>per night</small></div>
      </div>
    </div>
  </article>`).join('');
observeReveal($$('.room', roomGrid));

$$('.room', roomGrid).forEach(room => {
  const c = $('.room-card', room);
  c.addEventListener('click', e => { if (!e.target.closest('.room-like')) openRoom(room.dataset.id); });
  c.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); openRoom(room.dataset.id); } });
  $('.room-like', c).addEventListener('click', e => {
    e.stopPropagation();
    const b = e.currentTarget, on = !b.classList.contains('on');
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    if (on) burst(b);
    toast(on ? 'Added to your wishlist' : 'Removed from your wishlist');
  });
  if (fine && !reduce) {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg) translateY(-4px)`;
      c.style.setProperty('--gx', x * 100 + '%');
      c.style.setProperty('--gy', y * 100 + '%');
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  }
});

function initTabs(el, onPick) {
  const ind = $('.tab-ind', el), btns = $$('button', el);
  const place = b => { if (!b) return; ind.style.left = b.offsetLeft + 'px'; ind.style.top = b.offsetTop + 'px'; ind.style.width = b.offsetWidth + 'px'; };
  const pick = b => { btns.forEach(x => x.setAttribute('aria-selected', String(x === b))); place(b); onPick(b); };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); const nb = btns[(i + d + btns.length) % btns.length]; nb.focus(); pick(nb); }
    });
  });
  const sync = () => place(btns.find(b => b.getAttribute('aria-selected') === 'true'));
  sync();
  addEventListener('resize', sync);
  if (document.fonts) document.fonts.ready.then(sync);
  return { pick: i => pick(btns[i]) };
}

const roomEmpty = $('#roomEmpty');
function setCat(cat) {
  if (cat !== RF.cat) bumpVal('#sfType', CATS.find(c => c[0] === cat)[1]);
  RF.cat = cat;
  applyRooms();
}
function applyRooms() {
  const cards = $$('.room', roomGrid);
  const first = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
  let n = 0;
  cards.forEach(c => {
    const ok = matchRoom(ROOMS.find(r => r.id === c.dataset.id));
    c.classList.toggle('hide', !ok);
    if (ok) n++;
  });
  roomEmpty.hidden = n > 0;
  if (!n) {
    const what = RF.cat === 'all' ? 'stays' : RF.cat;
    $('#roomEmptyText').textContent = `No ${what} up to ${money(RF.max)} a night yet. Try a higher price or another room type.`;
  }
  cards.forEach(c => {
    if (c.classList.contains('hide')) return;
    c.classList.add('in');
    if (reduce) return;
    const a = first.get(c), z = c.getBoundingClientRect();
    if (!a.width) {
      c.animate([{ opacity: 0, transform: 'scale(.92) translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' });
    } else if (a.left !== z.left || a.top !== z.top) {
      c.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  });
  return n;
}
const roomTabsCtl = initTabs($('#roomTabs'), b => setCat(b.dataset.f));
$('#roomReset').addEventListener('click', () => {
  RF.max = Infinity;
  bumpVal('#sfPrice', 'Any price');
  if (RF.cat === 'all') applyRooms(); else roomTabsCtl.pick(0);
});

/* Room modal */
const modal = $('#roomModal');
let lastFocus = null;
function openRoom(id) {
  const r = ROOMS.find(x => x.id === id);
  if (!r) return;
  $('#rmImg').src = IMG + r.img;
  $('#rmImg').alt = r.alt;
  $('#rmTag').textContent = r.tag;
  $('#rmTitle').textContent = r.name;
  $('#rmText').textContent = r.text;
  $('#rmSpecs').innerHTML = [['scan', r.size + ' m²'], ['users', r.guests + ' guests'], ['bed', r.bed], ['spark', r.view]]
    .map(([ic, t]) => `<li><svg class="ico"><use href="#i-${ic}"/></svg>${t}</li>`).join('');
  $('#rmAmen').innerHTML = r.amen.map(a => `<li>${a}</li>`).join('');
  $('#rmPrice').textContent = money(r.price);
  $('#rmBook').onclick = () => { closeModal(); pickRoom(r.id); go('#book'); toast(r.name + ' added to your plan'); };
  lastFocus = document.activeElement;
  cursor.classList.remove('big');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  body.classList.add('lock');
  setTimeout(() => $('.modal-x', modal).focus(), 60);
}
function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  body.classList.remove('lock');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));

/* ---------- Grounds map ---------- */
const map = $('#map'), spotCard = $('#spotCard');
const spots = $$('.spot', map), placeBtns = $$('#places button');
let spotI = 0, spotAuto = true, spotTimer;
function pickSpot(i, user) {
  if (user) { spotAuto = false; clearInterval(spotTimer); }
  spotI = i;
  spots.forEach((s, k) => s.classList.toggle('is-on', k === i));
  placeBtns.forEach((b, k) => b.classList.toggle('is-on', k === i));
  const sp = spots[i], d = SPOTS[i];
  spotCard.classList.remove('show');
  setTimeout(() => {
    $('#spotK').textContent = d.k;
    $('#spotT').textContent = d.t;
    $('#spotD').textContent = d.d;
    const mw = map.clientWidth, mh = map.clientHeight, cw = spotCard.offsetWidth, ch = spotCard.offsetHeight;
    const x = sp.offsetLeft + 22, y = sp.offsetTop + 22;
    const fit = ([l, t]) => [clamp(l, 12, mw - cw - 12), clamp(t, 12, mh - ch - 12)];
    const hits = ([l, t]) => spots.filter(o => {
      const ox = o.offsetLeft + 22, oy = o.offsetTop + 22;
      return ox > l - 26 && ox < l + cw + 26 && oy > t - 26 && oy < t + ch + 26;
    }).length;
    const tries = [[x + 34, y - ch / 2], [x - 34 - cw, y - ch / 2], [x - cw / 2, y - 40 - ch], [x - cw / 2, y + 40]].map(fit);
    const best = tries.reduce((a, c) => hits(c) < hits(a) ? c : a);
    spotCard.style.left = best[0] + 'px';
    spotCard.style.top = best[1] + 'px';
    spotCard.classList.add('show');
  }, 180);
  map.querySelector('img').style.transformOrigin = `${sp.style.getPropertyValue('--x')} ${sp.style.getPropertyValue('--y')}`;
  map.classList.add('zoom');
}
spots.forEach((s, i) => s.addEventListener('click', () => pickSpot(i, true)));
placeBtns.forEach((b, i) => b.addEventListener('click', () => pickSpot(i, true)));
new IntersectionObserver(([e]) => {
  clearInterval(spotTimer);
  if (e.isIntersecting && spotAuto) {
    pickSpot(spotI);
    spotTimer = setInterval(() => pickSpot((spotI + 1) % SPOTS.length), 4800);
  }
}, { threshold: .4 }).observe(map);
addEventListener('resize', () => { if (map.classList.contains('zoom')) pickSpot(spotI); });

/* ---------- Dining ---------- */
const dine = $('#dine'), dineImgs = $$('.dine-img', dine);
let venueI = 0, dineT;
function fillVenue(i) {
  const v = VENUES[i];
  $('#dineK').textContent = v.k;
  $('#dineT').textContent = v.name;
  $('#dineD').textContent = v.d;
  $('#dineH').innerHTML = v.h.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('');
  $('#dineS').innerHTML = v.s.map(x => `<li>${x}</li>`).join('');
}
fillVenue(0);
initTabs($('#dineTabs'), b => {
  const i = +b.dataset.v;
  if (i === venueI) return;
  venueI = i;
  dineImgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
  dine.classList.add('swapping');
  clearTimeout(dineT);
  dineT = setTimeout(() => { fillVenue(i); dine.classList.remove('swapping'); }, 330);
});
$('#dineBook').addEventListener('click', () => openChat(`I would like to reserve a table at ${VENUES[venueI].name}`));

/* ---------- Gallery ---------- */
const gallery = $('#gallery'), galTrack = $('#galTrack'), galItems = $$('.g-item', galTrack), galSticky = $('.gallery-sticky', gallery);
const gutter = () => parseFloat(getComputedStyle(root).getPropertyValue('--gut')) || 18;
const galCount = $('#galCount');
let galDist = 0, galPinned = false;
function sizeGallery() {
  galPinned = innerWidth > 900 && !reduce;
  if (!galPinned) { gallery.style.removeProperty('--gh'); return; }
  galDist = Math.max(0, galTrack.scrollWidth - galSticky.clientWidth);
  gallery.style.setProperty('--gh', (galSticky.offsetHeight + galDist) + 'px');
}
function setGalProgress(p) {
  gallery.style.setProperty('--gp', p);
  galCount.textContent = String(Math.round(p * (galItems.length - 1)) + 1).padStart(2, '0');
}
function scrollGallery() {
  if (!galPinned) return;
  const r = gallery.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const p = galDist ? clamp((gutter() - r.top) / galDist, 0, 1) : 0;
  galTrack.style.setProperty('--gx', (-p * galDist) + 'px');
  setGalProgress(p);
  galItems.forEach((it, i) => {
    const ir = it.getBoundingClientRect();
    const c = (ir.left + ir.width / 2 - innerWidth / 2) / innerWidth;
    it.style.setProperty('--ix', (c * -46) + 'px');
    it.style.setProperty('--gy', (Math.sin(i * 1.3) * 18) + 'px');
  });
}
galTrack.addEventListener('scroll', () => {
  if (galPinned) return;
  const max = galTrack.scrollWidth - galTrack.clientWidth;
  setGalProgress(max ? galTrack.scrollLeft / max : 0);
}, { passive: true });

/* Lightbox */
const lb = $('#lightbox'), lbImg = $('#lbImg');
const gl = galItems.map(it => ({ src: $('img', it).src, alt: $('img', it).alt, cap: $('figcaption', it).textContent }));
let lbI = 0, lbLast = null;
function showLb(i) {
  lbI = (i + gl.length) % gl.length;
  lbImg.classList.add('swap');
  setTimeout(() => {
    const g = gl[lbI];
    lbImg.onload = () => lbImg.classList.remove('swap');
    lbImg.src = g.src;
    lbImg.alt = g.alt;
    $('#lbCap').textContent = g.cap;
    $('#lbNum').textContent = `${lbI + 1} / ${gl.length}`;
    if (lbImg.complete) lbImg.classList.remove('swap');
  }, 160);
}
function openLb(i) { cursor.classList.remove('big'); lbLast = document.activeElement; showLb(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); body.classList.add('lock'); setTimeout(() => $('.lb-x', lb).focus(), 60); }
function closeLb() {
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); body.classList.remove('lock');
  if (lbLast) lbLast.focus({ preventScroll: true });
}
galItems.forEach((it, i) => {
  it.tabIndex = 0;
  it.setAttribute('role', 'button');
  it.setAttribute('aria-label', 'Open photo: ' + gl[i].cap);
  it.addEventListener('click', () => openLb(i));
  it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); } });
});
lb.addEventListener('click', e => {
  const b = e.target.closest('[data-lb]');
  if (b) { const a = b.dataset.lb; if (a === 'close') closeLb(); else showLb(lbI + (a === 'next' ? 1 : -1)); }
  else if (e.target === lb) closeLb();
});
let lbX = null;
lb.addEventListener('pointerdown', e => { lbX = e.clientX; });
lb.addEventListener('pointerup', e => {
  if (lbX === null) return;
  const dx = e.clientX - lbX; lbX = null;
  if (Math.abs(dx) > 50) showLb(lbI + (dx < 0 ? 1 : -1));
});

/* ---------- Booking ---------- */
const DAY = 864e5;
const today0 = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); })();
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fmtD = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const fmtS = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const B = { in: addDays(today0, 14), out: addDays(today0, 17), adults: 2, children: 0 };
const nights = () => Math.max(1, Math.round((B.out - B.in) / DAY));

const form = $('#bookForm'), fRoom = $('#fRoom'), fPkg = $('#fPkg');
const fIn = $('#fIn'), fOut = $('#fOut'), cal = $('#cal');
fRoom.innerHTML = ROOMS.map(r => `<option value="${r.id}">${r.name} · ${money(r.price)}</option>`).join('');
const room = () => ROOMS.find(r => r.id === fRoom.value) || ROOMS[0];
function pickRoom(id) { fRoom.value = id; renderSum(); }

let shownTotal = 0, totalAnim = 0;
function animateTotal(to) {
  const from = shownTotal, t0 = performance.now(), el = $('#sumTotal');
  cancelAnimationFrame(totalAnim);
  const step = now => {
    const p = reduce ? 1 : clamp((now - t0) / 700, 0, 1);
    shownTotal = from + (to - from) * (1 - Math.pow(1 - p, 3));
    el.textContent = money(shownTotal);
    if (p < 1) totalAnim = requestAnimationFrame(step);
  };
  totalAnim = requestAnimationFrame(step);
}
function renderSum() {
  const r = room(), n = nights(), pk = PKGS[fPkg.value] || PKGS.none;
  const base = r.price * n, extra = pk.price, tax = (base + extra) * .16;
  const rows = [[`${money(r.price)} × ${n} night${n > 1 ? 's' : ''}`, money(base)]];
  if (extra) rows.push([pk.name + ' extras', money(extra)]);
  rows.push(['Taxes and fees', money(tax)]);
  let html = rows.map(([a, b]) => `<div class="sum-row"><span>${a}</span><b>${b}</b></div>`).join('');
  if (B.adults + B.children > r.guests) html += `<div class="sum-row"><span style="color:var(--sun)">This room sleeps ${r.guests}. A villa may suit you better.</span></div>`;
  $('#sumRows').innerHTML = html;
  $('#vIn').textContent = fmtD(B.in);
  $('#vOut').textContent = fmtD(B.out);
  $('#sfDate').textContent = fmtS(B.in);
  $('#nAdults').textContent = B.adults;
  $('#nChildren').textContent = B.children;
  animateTotal(base + extra + tax);
}
fRoom.addEventListener('change', renderSum);
fPkg.addEventListener('change', () => {
  const pk = PKGS[fPkg.value];
  if (pk && pk.room) { fRoom.value = pk.room; B.out = addDays(B.in, pk.nights); }
  renderSum();
});
$$('.step').forEach(s => s.addEventListener('click', e => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  const key = s.dataset.step, lim = key === 'adults' ? [1, 8] : [0, 6];
  B[key] = clamp(B[key] + +b.dataset.d, lim[0], lim[1]);
  const out = $('output', s);
  if (!reduce) out.animate([{ transform: 'scale(1.4)', color: 'var(--sun)' }, { transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  renderSum();
}));

/* Offers choose package */
$$('[data-pkg]').forEach(b => b.addEventListener('click', () => {
  fPkg.value = b.dataset.pkg;
  fPkg.dispatchEvent(new Event('change'));
  go('#book');
  toast(PKGS[b.dataset.pkg].name + ' added to your plan');
}));

/* Calendar */
let calView = new Date(B.in.getFullYear(), B.in.getMonth(), 1), stage = 0, calHost = cal;
const monthStart = d => new Date(d.getFullYear(), d.getMonth(), 1);
function monthHTML(m) {
  const y = m.getFullYear(), mo = m.getMonth(), first = new Date(y, mo, 1).getDay(), days = new Date(y, mo + 1, 0).getDate();
  let h = `<div class="cal-m"><h4>${m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4><div class="cal-grid">`;
  h += ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(w => `<span class="wk">${w}</span>`).join('');
  for (let i = 0; i < first; i++) h += '<span></span>';
  for (let d = 1; d <= days; d++) {
    const dt = new Date(y, mo, d), t = +dt, cls = ['cal-d'];
    if (t === +today0) cls.push('today');
    if (t === +B.in) cls.push('start');
    if (stage === 0 && t === +B.out) cls.push('end');
    if (stage === 0 && t > +B.in && t < +B.out) cls.push('in');
    if (stage === 1 && t === +B.in) cls.push('solo');
    const dis = t < +today0 || (stage === 1 && t <= +B.in);
    h += `<button type="button" class="${cls.join(' ')}" data-t="${t}"${dis ? ' disabled' : ''} aria-label="${dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}">${d}</button>`;
  }
  return h + '</div></div>';
}
function renderCal() {
  const m2 = new Date(calView.getFullYear(), calView.getMonth() + 1, 1);
  calHost.innerHTML = `<div class="cal-top"><p>${stage ? 'Now choose your check out date' : 'Choose your check in date'}</p>
    <div class="cal-navs"><button type="button" data-nav="-1" aria-label="Previous month"${+calView <= +monthStart(today0) ? ' disabled' : ''}><svg class="ico"><use href="#i-left"/></svg></button>
    <button type="button" data-nav="1" aria-label="Next month"><svg class="ico"><use href="#i-right"/></svg></button></div></div>
    <div class="cal-months">${monthHTML(calView)}${monthHTML(m2)}</div>`;
}
function openCal(st, host = cal) {
  if (host === cal) closeDrops();
  calHost = host;
  stage = st;
  calView = monthStart(B.in);
  renderCal();
  if (host !== cal) return;
  cal.classList.add('open');
  fIn.classList.toggle('open', st === 0);
  fOut.classList.toggle('open', st === 1);
}
function closeCal() { cal.classList.remove('open'); fIn.classList.remove('open'); fOut.classList.remove('open'); }
fIn.addEventListener('click', e => { e.stopPropagation(); cal.classList.contains('open') && stage === 0 ? closeCal() : openCal(0); });
fOut.addEventListener('click', e => { e.stopPropagation(); cal.classList.contains('open') && stage === 1 ? closeCal() : openCal(1); });
function calClick(e, host) {
  e.stopPropagation();
  calHost = host;
  const nb = e.target.closest('[data-nav]');
  if (nb) { calView = new Date(calView.getFullYear(), calView.getMonth() + +nb.dataset.nav, 1); renderCal(); return; }
  const d = e.target.closest('.cal-d');
  if (!d || d.disabled) return;
  const dt = new Date(+d.dataset.t);
  if (stage === 0) {
    const len = nights();
    B.in = dt;
    B.out = addDays(dt, len);
    stage = 1;
    if (host === cal) { fIn.classList.remove('open'); fOut.classList.add('open'); }
    renderCal(); renderSum();
  } else {
    B.out = dt;
    renderSum();
    stage = 0;
    renderCal();
    if (host === cal) setTimeout(closeCal, 380);
    else setTimeout(() => { closeDrops(); toast(`${fmtS(B.in)} to ${fmtS(B.out)}, ${nights()} night${nights() > 1 ? 's' : ''}`); }, 380);
  }
}
cal.addEventListener('click', e => calClick(e, cal));
navCal.addEventListener('click', e => calClick(e, navCal));
document.addEventListener('click', closeCal);

/* Submit */
const errEl = $('#bfErr');
form.addEventListener('submit', e => {
  e.preventDefault();
  const fName = $('#fName'), fEmail = $('#fEmail');
  const name = fName.value.trim(), email = fEmail.value.trim();
  const bad = [];
  if (!name) bad.push(fName);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push(fEmail);
  $$('.field', form).forEach(f => f.classList.remove('bad'));
  if (bad.length) {
    bad.forEach(i => { const f = i.closest('.field'); void f.offsetWidth; f.classList.add('bad'); });
    errEl.textContent = 'Please add your name and a valid email address.';
    errEl.classList.add('show');
    bad[0].focus();
    return;
  }
  errEl.classList.remove('show');
  form.classList.add('sending');
  /* Connect this request to your booking engine or email service here. */
  setTimeout(() => {
    const r = room(), n = nights(), g = B.adults + B.children;
    form.classList.remove('sending');
    $('#doneTitle').textContent = `Thank you, ${name.split(' ')[0]}`;
    $('#doneText').textContent = `We have your request for the ${r.name}, ${fmtS(B.in)} to ${fmtS(B.out)}, ${n} night${n > 1 ? 's' : ''} for ${g} guest${g > 1 ? 's' : ''}. Our reservations team will reply to ${email} within a day.`;
    form.classList.add('done');
  }, reduce ? 200 : 1400);
});
$('#bfAgain').addEventListener('click', () => form.classList.remove('done'));
$$('#fName, #fEmail').forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('bad')));
renderSum();

/* ---------- Newsletter ---------- */
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#newsEmail').value.trim(), msg = $('#newsMsg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = 'Please enter a valid email address.'; return; }
  msg.textContent = 'Thank you. Your first letter arrives next month.';
  $('#newsEmail').value = '';
});

/* ---------- Concierge chat ---------- */
const chat = $('#chat'), fab = $('#chatFab'), log = $('#chatLog'), chatIn = $('#chatIn');
let chatStarted = false;
function addMsg(text, who) {
  const m = document.createElement('div');
  m.className = 'msg ' + who;
  m.textContent = text;
  log.appendChild(m);
  log.scrollTop = log.scrollHeight;
}
function botSay(text) {
  const t = document.createElement('div');
  t.className = 'msg bot typing';
  t.innerHTML = '<i></i><i></i><i></i>';
  log.appendChild(t);
  log.scrollTop = log.scrollHeight;
  setTimeout(() => { t.remove(); addMsg(text, 'bot'); }, 650 + Math.min(text.length * 10, 1000));
}
function reply(q) {
  const s = q.toLowerCase();
  for (const [keys, ans] of ANSWERS) {
    if (keys.some(k => new RegExp('\\b' + k + '\\b').test(s))) return ans;
  }
  return FALLBACK;
}
function userSay(text) { addMsg(text, 'me'); botSay(reply(text)); }
function openChat(prefill) {
  chat.classList.add('open');
  fab.classList.add('open', 'seen');
  body.classList.add('chat-open');
  chat.setAttribute('aria-hidden', 'false');
  fab.setAttribute('aria-expanded', 'true');
  fab.setAttribute('aria-label', 'Close concierge chat');
  const first = !chatStarted;
  if (first) { chatStarted = true; botSay('Hello and welcome to Lumora. How can I help you plan your stay?'); }
  if (prefill) setTimeout(() => userSay(prefill), first ? 1500 : 250);
  else if (fine) setTimeout(() => chatIn.focus(), 350);
}
function closeChat() {
  if (!chat.classList.contains('open')) return;
  chat.classList.remove('open');
  fab.classList.remove('open');
  body.classList.remove('chat-open');
  chat.setAttribute('aria-hidden', 'true');
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-label', 'Open concierge chat');
}
fab.addEventListener('click', () => chat.classList.contains('open') ? closeChat() : openChat());
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = chatIn.value.trim();
  if (!v) return;
  chatIn.value = '';
  userSay(v);
});
$$('#chatQuick button').forEach(b => b.addEventListener('click', () => userSay(b.textContent)));

/* ---------- Cursor and magnetic buttons ---------- */
const cursor = $('#cursor'), curLabel = $('span', cursor);
let mx = -100, my = -100, cx = -100, cy = -100;
if (fine && !reduce) {
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.classList.add('show');
    const t = e.target.closest && e.target.closest('[data-cursor]');
    if (t && !e.target.closest('button:not(.room-card), a')) { cursor.classList.add('big'); curLabel.textContent = t.dataset.cursor; }
    else cursor.classList.remove('big');
  }, { passive: true });
  document.addEventListener('mouseleave', () => cursor.classList.remove('show'));
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------- Back to top ---------- */
const toTop = $('#toTop'), ringP = $('#ringP');
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* ---------- Scroll driven updates ---------- */
const progress = $('#progress');
const parallaxEls = $$('[data-parallax]');
let lastY = scrollY, ticking = false;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  const p = max > 0 ? y / max : 0;
  progress.style.setProperty('--p', p);

  hero.style.setProperty('--hp', reduce ? 0 : clamp(y / vh, 0, 1));

  nav.classList.toggle('scrolled', y > 6);
  body.classList.toggle('past-hero', y > vh * .45);
  const dy = y - lastY;
  lastY = y;
  scrollVel = Math.max(scrollVel, Math.abs(dy));

  // scroll spy for the explore menu
  let cur = null;
  spy.forEach(s => { if (s.el.getBoundingClientRect().top <= vh * .38) cur = s.link; });
  if (cur !== activeLink) { activeLink = cur; markLink(cur); }

  toTop.classList.toggle('show', y > vh);
  ringP.style.strokeDashoffset = 132 * (1 - p);

  litWords();
  if (!reduce) parallaxEls.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const c = (r.top + r.height / 2 - vh / 2);
    el.style.translate = `0 ${(c * -(+el.dataset.parallax)).toFixed(1)}px`;
  });
  scrollGallery();
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { sizeGallery(); onScroll(); });

/* ---------- Main loop ---------- */
let last = performance.now();
function loop(now) {
  const dt = Math.min(now - last, 100);
  last = now;
  if (activeTour()) {
    tour.t += dt;
    tour.clock += dt;
    if (tour.t >= D) nextScene();
  }
  if (tour.i >= 0) {
    const k = clamp(tour.t / D, 0, 1);
    segs[tour.i].firstElementChild.style.width = k * 100 + '%';
    badgeP.style.strokeDashoffset = (289.03 * (1 - k)).toFixed(1);
  }
  if (mqAnims.length) {
    mqSpeed = lerp(mqSpeed, tkHover ? .2 : 1 + Math.min(scrollVel * .22, 7), .08);
    scrollVel *= .9;
    mqAnims.forEach(a => { a.playbackRate = mqSpeed; });
  }
  if (fine && !reduce) {
    cx = lerp(cx, mx, .2); cy = lerp(cy, my, .2);
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
  }
  requestAnimationFrame(loop);
}

/* ---------- Global keys ---------- */
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeLb(); closeChat(); closePops(); closeCal(); closeDrops(); setExplore(false); return; }
  if (lb.classList.contains('open')) {
    if (e.key === 'ArrowRight') showLb(lbI + 1);
    if (e.key === 'ArrowLeft') showLb(lbI - 1);
    return;
  }
  const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.closest('[role=tablist]');
  if (!typing && tour.visible && !modal.classList.contains('open')) {
    if (e.key === 'ArrowRight') nextScene();
    if (e.key === 'ArrowLeft') prevScene();
  }
});

/* ---------- Loader and start ---------- */
const loader = $('#loader'), pctEl = $('#loadPct'), barEl = $('#loadBar');
const heroImgs = layers.map(l => l.firstElementChild);
let loaded = 0;
heroImgs.forEach(im => {
  if (im.complete && im.naturalWidth) loaded++;
  else { const done = () => { loaded++; }; im.addEventListener('load', done, { once: true }); im.addEventListener('error', done, { once: true }); }
});
const t0 = performance.now();
let shownPct = 0, finished = false;
function loadTick(now) {
  const el = now - t0;
  const ready = (loaded >= heroImgs.length || (loaded >= 2 && el > 2600) || el > 7000) && el > 1100;
  const target = ready ? 100 : Math.min(96, loaded / heroImgs.length * 100 + Math.min(el / 60, 12));
  shownPct += (target - shownPct) * .12;
  pctEl.textContent = Math.round(shownPct);
  barEl.style.width = shownPct + '%';
  if (ready && shownPct > 99.3) return start();
  requestAnimationFrame(loadTick);
}
function start() {
  if (finished) return;
  finished = true;
  pctEl.textContent = '100';
  barEl.style.width = '100%';
  loader.classList.add('done');
  body.classList.add('ready');
  tour.started = true;
  runScene(0, 'flash');
  layoutHero(true);
  initCounters();
  sizeGallery();
  onScroll();
  setTimeout(() => { loader.style.display = 'none'; }, 1300);
}
requestAnimationFrame(loadTick);
requestAnimationFrame(loop);
sizeGallery();
onScroll();
}
