{
const T = window.TOPICS || [];
const TM = Object.fromEntries(T.map(t => [t.id, t]));
const GR = [
  {g:4, name:'Starter Bay', boss:'Piratenmöwe Kreisch', col:'#b35c00'},
  {g:5, name:'Sunny Beach', boss:'Krabbenkönig Crusty', col:'#d9480f'},
  {g:6, name:'Jungle Valley', boss:'Dschungelschlange Hiss', col:'#2b8a3e'},
  {g:7, name:'Frosty Peaks', boss:'Yeti Grumbel', col:'#3b5bdb'},
  {g:8, name:'Fire Mountain', boss:'Lavadrache Blaze', col:'#c92a2a'},
  {g:9, name:'Crystal Caves', boss:'Kristallgolem Brock', col:'#0b7285'},
  {g:10, name:'Storm Castle', boss:'Sturmkrake Krakos', col:'#6741d9'}];
const GM = Object.fromEntries(GR.map(g => [g.g, g]));
const $ = s => document.querySelector(s);
const main = $('#main');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ds = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ds(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return ds(d); };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GOAL = 20;

/* ---------- icons ---------- */
const I = {
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f2b705"/><circle cx="12" cy="12" r="7" fill="none" stroke="#c48a00" stroke-width="2"/><path d="M12 8v8" stroke="#c48a00" stroke-width="2.4" stroke-linecap="round"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff6b2c"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd43b"/></svg>',
  star: (on) => `<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="${on ? '#f2b705' : 'var(--chip)'}" stroke="${on ? '#c48a00' : 'var(--line)'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  heart: (on) => `<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="${on ? '#e8413c' : 'var(--chip)'}"/></svg>`,
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#ffd43b"/></svg>',
  mix: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M3 7h4l10 10h4M3 17h4l10-10h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
  box: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="12" rx="2" fill="#a0522d"/><rect x="2" y="5" width="20" height="6" rx="2" fill="#c0703a"/><rect x="10" y="5" width="4" height="16" fill="#f2b705"/></svg>',
  sword: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M14 4h6v6L9 21l-3-3zM5 14l5 5M3 21l3-3"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  trophy: (c) => `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="${c}"/><path d="M15 12h18v6a9 9 0 0 1-18 0z" fill="#fff"/><path d="M15 14h-4a4 4 0 0 0 4 6M33 14h4a4 4 0 0 1-4 6" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M21 27h6v6h-6zM16 34h16v4H16z" fill="#fff"/></svg>`
};

/* ---------- state ---------- */
const KEY = 'grammar-island-v2', KEY1 = 'grammar-island-v1';
const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fresh = (name, grade) => ({v:2, id:uid(), name:name || 'Spieler', grade:grade || 5, xp:0, coins:0, topics:{}, wrong:[], day:{d:'', n:0, goal:false, dbl:false}, streak:{last:'', n:0},
  best:{combo:0, blitz:0}, owned:['c-green','h-none','g-none','n-none'], wear:{c:'c-green', h:'h-none', g:'g-none', n:'n-none'},
  badges:{}, tot:{ok:0, all:0, rounds:0, fixed:0, boss:{}, perfect:0, dbl:0, tests:0, test90:0}, sound:true, lzk:{sel:[], date:'', sets:[], days:{}, g:0}, blitzG:grade || 5, hist:{}, p6:{days:{}, n:0, last:''}, upd:0});
let DB = {v:2, players:{}, order:[], cur:null};
let S = null, canSave = true;

function fill(o) {
  const f = fresh(); const r = Object.assign(f, o, {tot:Object.assign(f.tot, o.tot || {}), best:Object.assign(f.best, o.best || {}), wear:Object.assign(f.wear, o.wear || {}), day:Object.assign(f.day, o.day || {}), streak:Object.assign(f.streak, o.streak || {}), p6:Object.assign(f.p6, o.p6 || {}), lzk:Object.assign(f.lzk, o.lzk || {}), hist:Object.assign({}, o.hist || {})});
  r.name = String(r.name || 'Spieler').slice(0, 20); r.grade = Math.min(10, Math.max(4, parseInt(r.grade) || 5)); if (!r.id) r.id = uid();
  return r;
}
function loadLocal() {
  try { const r = localStorage.getItem(KEY); if (r) { const d = JSON.parse(r); if (d && d.players) return d; } } catch (e) {}
  try { const o = localStorage.getItem(KEY1); if (o) { const p = fill(Object.assign(JSON.parse(o), {name:'Spieler 1', grade:5})); return {v:2, players:{[p.id]:p}, order:[p.id], cur:p.id}; } } catch (e) {}
  return null;
}
function save() {
  if (S) { S.upd = Date.now(); DB.players[S.id] = S; DB.cur = S.id; }
  try { localStorage.setItem(KEY, JSON.stringify(DB)); canSave = true; } catch (e) { canSave = false; }
}
window.claude?.hot?.snapshot?.(() => ({DB}));

/* ---------- levels ---------- */
const TITLES = ['Landratte','Schiffsjunge','Deckhelfer','Matrose','Bootsmann','Steuermann','Navigator','Kapitän','Admiral','Grammar Legend'];
function lvl(xp) { let l = 1, need = 100; while (xp >= need) { xp -= need; l++; need = 100 + l * 40; } return {l, cur:xp, need}; }
const title = l => TITLES[Math.min(l - 1, TITLES.length - 1)];
const stage = l => l >= 9 ? 4 : l >= 7 ? 3 : l >= 5 ? 2 : l >= 3 ? 1 : 0; /* Stufen ab Level 1, 3, 5, 7, 9 */

/* ---------- parrot ---------- */
/* Pip: 5 Wachstumsstufen (Bilder aus Canva), Zubehör als SVG darüber.
   Maße je Stufe in Bildpixeln: Bildgröße, Kopfmitte+Radius, Augen (x,y,r), Hals (x,y,Breite). */
const PIPS = [
  {w:369, h:480, hc:[185, 178, 140], eyes:[[118, 205, 42], [268, 185, 38]], neck:[185, 312, 220]},
  {w:433, h:480, hc:[220, 128, 100], eyes:[[180, 148, 28], [278, 128, 25]], neck:[225, 226, 150]},
  {w:439, h:480, hc:[222, 120, 88], eyes:[[192, 128, 24], [280, 118, 22]], neck:[228, 206, 130]},
  {w:412, h:480, hc:[210, 128, 85], eyes:[[165, 135, 28], [255, 128, 22]], neck:[215, 214, 120]},
  {w:408, h:480, hc:[215, 145, 88], eyes:[[175, 148, 30], [268, 138, 24]], neck:[222, 230, 125]}];
const PIPSIZE = [.8, .87, .93, .97, 1];
const PIPNAME = ['Küken', 'Jungvogel', 'Teenager', 'Pirat', 'Legende'], PIPLV = [1, 3, 5, 7, 9];
const COLN = {'c-green':'green', 'c-red':'red', 'c-blue':'blue', 'c-sun':'sun', 'c-pink':'pink', 'c-gold':'gold'};
/* Hüte in Kopf-Einheiten: Mitte (0,0), Radius 100 */
const HATS = {
  'h-cap':'<path d="M-84-40Q-80-150 0-152Q80-150 84-40Z" fill="#e03131" stroke="#13303a" stroke-width="7"/><path d="M-110-42q110-34 220 0q-110 30-220 0z" fill="#a61e1a" stroke="#13303a" stroke-width="7"/><circle cx="0" cy="-150" r="10" fill="#a61e1a"/>',
  'h-pirate':'<path d="M-140-45Q-80-215 0-130Q80-215 140-45Q0-100-140-45Z" fill="#212529" stroke="#000" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="-102" r="15" fill="#fff"/><path d="M-20-75l40-14M-20-89l40 14" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  'h-crown':'<path d="M-62-72V-160l31 34 31-48 31 48 31-34V-72z" fill="#fcc419" stroke="#b35c00" stroke-width="7" stroke-linejoin="round"/><circle cx="-31" cy="-96" r="9" fill="#e8413c"/><circle cx="0" cy="-96" r="9" fill="#1c7ed6"/><circle cx="31" cy="-96" r="9" fill="#2fb344"/>',
  'h-wizard':'<path d="M-72-70L12-260L76-70Z" fill="#364fc7" stroke="#13303a" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="-70" rx="108" ry="22" fill="#2b3fa8" stroke="#13303a" stroke-width="7"/><path d="M8-190l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="#ffd43b"/><circle cx="-22" cy="-120" r="7" fill="#ffd43b"/><circle cx="35" cy="-110" r="6" fill="#ffd43b"/>',
  'h-flower':'<g transform="translate(-62 -86)">' + [0, 72, 144, 216, 288].map(a => `<circle cx="${Math.round(Math.sin(a * Math.PI / 180) * 22)}" cy="${Math.round(-Math.cos(a * Math.PI / 180) * 22)}" r="17" fill="#ff8fab" stroke="#c2255c" stroke-width="4"/>`).join('') + '<circle r="13" fill="#ffd43b" stroke="#e67700" stroke-width="4"/></g>'};
/* Halsschmuck in Einheiten: Breite 100 */
const NECKS = {
  'n-scarf':'<path d="M-52-8q52 24 104 0v18q-52 24-104 0z" fill="#e03131" stroke="#13303a" stroke-width="3"/><path d="M-30 10l-12 48 18-3 8-41z" fill="#c92a2a" stroke="#13303a" stroke-width="3"/>',
  'n-bow':'<path d="M0 6L-26-10v32zM0 6l26-16v32z" fill="#1c7ed6" stroke="#13303a" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="6" r="7" fill="#1864ab" stroke="#13303a" stroke-width="3"/>',
  'n-chain':'<path d="M-46-6q46 40 92 0" fill="none" stroke="#fcc419" stroke-width="5" stroke-dasharray="6 3"/><circle cx="0" cy="24" r="11" fill="#fcc419" stroke="#b35c00" stroke-width="3"/>'};
function glasses(g, E) {
  const [[x1, y1, r1], [x2, y2, r2]] = E; const R1 = r1 * 1.3, R2 = r2 * 1.3, sw = Math.max(4, (r1 + r2) * .12);
  const bridge = `<path d="M${x1 + R1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - R1 * .4} ${x2 - R2} ${y2}" fill="none" stroke="COL" stroke-width="${sw}" stroke-linecap="round"/>`;
  const star = (x, y, R) => { let d = ''; for (let k = 0; k < 10; k++) { const a = Math.PI / 5 * k - Math.PI / 2, rr = k % 2 ? R * .5 : R * 1.15; d += (k ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return d + 'Z'; };
  if (g === 'g-round') return bridge.replace('COL', '#7a4b1e') + `<circle cx="${x1}" cy="${y1}" r="${R1}" fill="#fff" fill-opacity=".15" stroke="#7a4b1e" stroke-width="${sw}"/><circle cx="${x2}" cy="${y2}" r="${R2}" fill="#fff" fill-opacity=".15" stroke="#7a4b1e" stroke-width="${sw}"/>`;
  if (g === 'g-cool') return bridge.replace('COL', '#13303a') + `<rect x="${x1 - R1 * 1.1}" y="${y1 - R1 * .75}" width="${R1 * 2.2}" height="${R1 * 1.5}" rx="${R1 * .45}" fill="#13303a"/><rect x="${x2 - R2 * 1.1}" y="${y2 - R2 * .75}" width="${R2 * 2.2}" height="${R2 * 1.5}" rx="${R2 * .45}" fill="#13303a"/><path d="M${x1 - R1 * .6} ${y1 - R1 * .3}h${R1 * .7}M${x2 - R2 * .6} ${y2 - R2 * .3}h${R2 * .7}" stroke="#fff" stroke-width="${sw * .7}" stroke-linecap="round" opacity=".55"/>`;
  if (g === 'g-star') return bridge.replace('COL', '#f03e93') + `<path d="${star(x1, y1, R1)}" fill="#fff" fill-opacity=".2" stroke="#f03e93" stroke-width="${sw}" stroke-linejoin="round"/><path d="${star(x2, y2, R2)}" fill="#fff" fill-opacity=".2" stroke="#f03e93" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return '';
}
function parrot(w, st, cls) {
  st = Math.max(0, Math.min(4, st | 0)); const P = PIPS[st]; const [cx, cy, r] = P.hc, [nx, ny, nw] = P.neck;
  const col = COLN[w.c] || 'green';
  const hat = HATS[w.h] ? `<g transform="translate(${cx} ${cy}) scale(${r / 100})">${HATS[w.h]}</g>` : '';
  const neck = NECKS[w.n] ? `<g transform="translate(${nx} ${ny}) scale(${nw / 100})">${NECKS[w.n]}</g>` : '';
  const top = {'h-cap':160, 'h-pirate':218, 'h-crown':168, 'h-wizard':268, 'h-flower':128}[w.h] || 0;
  const pad = Math.max(0, Math.round(r * top / 100 - cy + 6));
  return `<span class="parrot ${cls || ''}" role="img" aria-label="Papagei Pip" style="--ps:${PIPSIZE[st]}"><svg viewBox="0 ${-pad} ${P.w} ${P.h + pad}" overflow="visible"><image href="img/pip${st}-${col}.webp" x="0" y="0" width="${P.w}" height="${P.h}"/>${neck}${glasses(w.g, P.eyes)}${hat}</svg></span>`;
}
const SHOP = [
  {id:'c-green', n:'Dschungelgrün', p:0}, {id:'c-red', n:'Tomatenrot', p:40}, {id:'c-blue', n:'Ozeanblau', p:40}, {id:'c-pink', n:'Flamingo', p:60}, {id:'c-sun', n:'Sonnenuntergang', p:80}, {id:'c-gold', n:'Goldgefieder', p:250},
  {id:'h-none', n:'Ohne Hut', p:0}, {id:'h-flower', n:'Blüte', p:30}, {id:'h-cap', n:'Basecap', p:50}, {id:'h-pirate', n:'Piratenhut', p:90}, {id:'h-wizard', n:'Zauberhut', p:140}, {id:'h-crown', n:'Krone', p:300},
  {id:'g-none', n:'Ohne Brille', p:0}, {id:'g-round', n:'Lesebrille', p:40}, {id:'g-cool', n:'Sonnenbrille', p:70}, {id:'g-star', n:'Sternbrille', p:110},
  {id:'n-none', n:'Ohne Schmuck', p:0}, {id:'n-bow', n:'Fliege', p:30}, {id:'n-scarf', n:'Schal', p:50}, {id:'n-chain', n:'Goldkette', p:180}];
const CATS = [['c', 'Gefieder'], ['h', 'Hüte'], ['g', 'Brillen'], ['n', 'Halsschmuck']];

/* ---------- badges ---------- */
const BADGES = [
  ['first', 'Erster Schritt', 'Die erste richtige Antwort', '#2fb344', s => s.tot.ok >= 1],
  ['ok100', 'Hundert!', '100 richtige Antworten', '#1c7ed6', s => s.tot.ok >= 100],
  ['ok500', 'Grammatik-Profi', '500 richtige Antworten', '#364fc7', s => s.tot.ok >= 500],
  ['ok1000', 'Tausendsassa', '1000 richtige Antworten', '#862e9c', s => s.tot.ok >= 1000],
  ['combo10', 'Heiße Serie', '10 richtige Antworten am Stück', '#ff6b2c', s => s.best.combo >= 10],
  ['combo25', 'Unaufhaltsam', '25 richtige Antworten am Stück', '#e03131', s => s.best.combo >= 25],
  ['perfect', 'Fehlerfrei', 'Eine Runde ohne Fehler', '#f2b705', s => s.tot.perfect >= 1],
  ['perfect10', 'Perfektionist', '10 fehlerfreie Runden', '#e67700', s => s.tot.perfect >= 10],
  ['reader5', 'Bücherwurm', '5 Infotexte gelesen', '#0ca678', s => T.filter(t => s.topics[t.id]?.info).length >= 5],
  ['readerAll', 'Wissensinsel', 'Alle Infotexte gelesen', '#087f5b', s => T.every(t => s.topics[t.id]?.info)],
  ['streak3', 'Dranbleiber', '3 Tage in Folge geübt', '#ff922b', s => s.streak.n >= 3],
  ['streak7', 'Wochenheld', '7 Tage in Folge geübt', '#f76707', s => s.streak.n >= 7],
  ['streak30', 'Eiserner Wille', '30 Tage in Folge geübt', '#d9480f', s => s.streak.n >= 30],
  ['goal', 'Tagesziel', 'Das Tagesziel geschafft', '#12b886', s => s.day.goal || s.badges.goal],
  ['blitz15', 'Blitzschnell', '15 Treffer in einer Blitz-Runde', '#fab005', s => s.best.blitz >= 15],
  ['blitz25', 'Lichtgeschwindigkeit', '25 Treffer in einer Blitz-Runde', '#f59f00', s => s.best.blitz >= 25],
  ['fixer', 'Reparatur-Profi', '10 Fehler aus der Fehlerkiste repariert', '#a0522d', s => s.tot.fixed >= 10],
  ['shop', 'Shopping-Tour', 'Das erste Teil im Shop gekauft', '#f06595', s => s.owned.length > 4],
  ...GR.map(g => ['boss' + g.g, g.boss.split(' ')[0] + ' besiegt', 'Den Boss von Klasse ' + g.g + ' besiegt', g.col, s => s.tot.boss[g.g]]),
  ...GR.map(g => ['stars' + g.g, 'Klasse ' + g.g + ' gemeistert', 'Alle Themen von Klasse ' + g.g + ' mit 2 Sternen', g.col, s => T.filter(t => t.g == g.g).every(t => (s.topics[t.id]?.stars || 0) >= 2)]),
  ['p6first', 'Vokabel-Start', 'Zum ersten Mal Phase-6-Lernen eingetragen', '#1098ad', s => Object.keys(s.p6.days).length >= 1],
  ['p6week', 'Vokabel-Woche', 'An 7 Tagen Phase-6-Lernen eingetragen', '#0c8599', s => Object.keys(s.p6.days).length >= 7],
  ['p6month', 'Vokabel-Profi', 'An 30 Tagen Phase-6-Lernen eingetragen', '#0b7285', s => Object.keys(s.p6.days).length >= 30],
  ['dbl', 'Doppelt stark', 'An einem Tag Tagesziel und Vokabeln geschafft', '#e64980', s => s.tot.dbl >= 1],
  ['dbl10', 'Doppel-Meister', '10-mal Doppel-Bonus geholt', '#c2255c', s => s.tot.dbl >= 10],
  ['test1', 'Testpilot', 'Eine Probe-LZK gemacht', '#495057', s => (s.tot.tests || 0) >= 1],
  ['test90', 'Bestens vorbereitet', 'Eine Probe-LZK mit mindestens 90 % geschafft', '#2b8a3e', s => (s.tot.test90 || 0) >= 1],
  ['lvl10', 'Legende', 'Level 10 erreicht', '#f2b705', s => lvl(s.xp).l >= 10]];

/* ---------- sound & fx ---------- */
let AC = null;
function tone(notes) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    for (const [f, d] of notes) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .7; }
  } catch (e) {}
}
const sOk = () => tone([[660, .12], [990, .18]]), sBad = () => tone([[220, .25]]), sWin = () => tone([[523, .12], [659, .12], [784, .12], [1047, .3]]);
const fx = $('#fx'), cx = fx.getContext('2d'); let parts = [], raf = 0;
function confetti(n = 120) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  fx.width = innerWidth; fx.height = innerHeight;
  const cols = ['#ff5a3c', '#f2b705', '#2fb344', '#1c7ed6', '#f06595'];
  for (let i = 0; i < n; i++) parts.push({x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 4, c: rnd(cols), r: Math.random() * 6 + 4, a: Math.random() * 6, life: 120});
  if (!raf) raf = requestAnimationFrame(step);
}
function step() {
  cx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter(p => p.life-- > 0);
  for (const p of parts) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore(); }
  raf = parts.length ? requestAnimationFrame(step) : 0;
  if (!raf) cx.clearRect(0, 0, fx.width, fx.height);
}
function toast(html, icon) {
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = (icon || I.star(true)) + '<div>' + html + '</div>';
  $('#toasts').append(d); setTimeout(() => d.remove(), 3800);
}
function floatText(txt, el) {
  const r = (el || main).getBoundingClientRect(); const d = document.createElement('div'); d.className = 'float'; d.textContent = txt;
  d.style.left = (r.left + r.width / 2 - 30) + 'px'; d.style.top = (r.top + 10) + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1000);
}

/* ---------- progress helpers ---------- */
const tp = id => S.topics[id] || (S.topics[id] = {m:0, last:0, stars:0, info:false, seen:0, ok:0});
function eff(id) { const t = S.topics[id]; if (!t || !t.seen) return 0; const days = (Date.now() - t.last) / 864e5; return t.m * Math.pow(.5, days / 14); }
const due = id => { const t = S.topics[id]; return t && t.seen >= 4 && eff(id) < 60; };
function addXP(n) {
  const before = lvl(S.xp).l; S.xp += n; const after = lvl(S.xp).l;
  if (after > before) {
    setTimeout(() => { sWin(); confetti(160); toast('Level ' + after + '! Du bist jetzt <b>' + title(after) + '</b>.' + (stage(after) > stage(before) ? ' ' + ['', 'Pip ist kein Küken mehr!', 'Pip ist jetzt ein Teenager!', 'Pip ist jetzt ein echter Pirat – mit Augenklappe!', 'Pip ist eine Legende der Sieben Meere!'][stage(after)] : ''), I.trophy('#f2b705')); }, 400);
  }
}
function checkBadges() {
  const got = [];
  for (const [id, n, d, c, f] of BADGES) if (!S.badges[id] && f(S)) { S.badges[id] = Date.now(); got.push(n); toast('Neues Abzeichen: <b>' + esc(n) + '</b><br><small>' + esc(d) + '</small>', I.trophy(c)); }
  return got;
}
function tickDay() {
  const t = today();
  if (S.day.d !== t) S.day = {d:t, n:0, goal:false, dbl:false};
}
function markDay() {
  if (S.streak.last === today()) return;
  S.streak.n = S.streak.last === yesterday() ? S.streak.n + 1 : 1; S.streak.last = today();
  if (S.streak.n > 1) toast(S.streak.n + ' Tage in Folge geübt! Weiter so!', I.flame);
}
function dblCheck() {
  if (S.day.goal && S.p6.days[today()] && !S.day.dbl) { S.day.dbl = true; S.tot.dbl++; S.coins += 20; setTimeout(() => { sWin(); confetti(); toast('Doppel-Bonus! Grammatik und Vokabeln an einem Tag: +20 Münzen', I.coin); }, 600); }
}
function header() {
  const on = !!S; document.querySelectorAll('.pstat').forEach(e => e.hidden = !on);
  if (!on) return;
  const L = lvl(S.xp);
  $('#who').textContent = S.name;
  $('#lvl').innerHTML = `<span>Lv ${L.l}</span><span class="xp"><i style="width:${Math.round(L.cur / L.need * 100)}%"></i></span>`;
  $('#lvl').title = `${title(L.l)} · ${L.cur} / ${L.need} XP bis Level ${L.l + 1}`;
  $('#coins').innerHTML = I.coin + S.coins;
  $('#streak').innerHTML = I.flame + (S.streak.last === today() || S.streak.last === yesterday() ? S.streak.n : 0);
  $('#snd').innerHTML = S.sound ? I.on : I.off;
}

/* ---------- item parsing & checking ---------- */
function parse(str) {
  if (str.startsWith('w:')) { const alts = str.slice(2).split('||').map(x => x.trim()); return {k:'w', s:alts[0], alts}; }
  if (str.startsWith('e:')) { const m = str.slice(2).match(/^(.*?)\[(.+?)>(.+?)\](.*)$/); let post = m[4].trim(), pu = ''; const pm = post.match(/^([.!?,;]+)\s*(.*)$/); if (pm) { pu = pm[1]; post = pm[2]; } return {k:'e', pre:m[1].trim(), bad:m[2], good:m[3].split('/'), post, pu}; }
  if (str.startsWith('t:')) { const [a, b] = str.slice(2).split('=>'); const c = a.indexOf(':'); return {k:'t', ins:a.slice(0, c).trim(), src:a.slice(c + 1).trim(), ans:b.split('/').map(x => x.trim())}; }
  let only = false; if (str.startsWith('m:')) { only = true; str = str.slice(2); }
  const m = str.match(/^(.*?)\{(.+?)\}(.*)$/); const p = m[2].split('|');
  return {k:'g', pre:m[1], post:m[3], ans:p[0].split('/').map(x => x.trim()), dis:p.slice(1).map(x => x.trim()), only};
}
function norm(s) {
  s = ' ' + String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?,;:"]/g, ' ').replace(/\s+/g, ' ') + ' ';
  s = s.replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not')
    .replace(/\bcan not\b/g, 'cannot').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');
  return s.replace(/\s+/g, ' ').trim();
}
const same = (a, list) => list.some(x => norm(x) === norm(a));

/* ---------- round building ---------- */
function itemsOf(tid) { return TM[tid].items.map((s, i) => ({tid, i, q:parse(s)})); }
function pick(tid, n, style) {
  const all = shuf(itemsOf(tid));
  const by = k => all.filter(x => x.q.k === k);
  let want;
  if (style === 'guided') want = [['g', Math.ceil(n * .6)], ['w', 2], ['e', 2]];
  else want = [['g', Math.ceil(n * .45)], ['t', 2], ['w', 1], ['e', 1]];
  let out = [];
  for (const [k, c] of want) out.push(...by(k).slice(0, c));
  for (const x of all) if (out.length < n && !out.includes(x)) out.push(x);
  return shuf(out.slice(0, n)).map(x => ({...x, mc: style === 'guided' || !!x.q.only}));
}
function gradeTopics(g) { return T.filter(t => t.g == g); }
function practiced() { return T.filter(t => S.topics[t.id]?.seen); }

/* ---------- views ---------- */
let view = 'home', vArg = null, Q = null;
function go(v, arg) {
  if (Q && Q.timer) clearInterval(Q.timer);
  Q = null;
  if (!S && v !== 'players' && v !== 'newp') v = DB.order.length ? 'players' : 'newp';
  view = v; vArg = arg; if (S) tickDay(); header();
  $('#nav').hidden = !S;
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', String(b.dataset.v === v || (b.dataset.v === 'home' && (v === 'grade' || v === 'info')) || (b.dataset.v === 'players' && v === 'newp') || (b.dataset.v === 'lzk' && v === 'lzk'))));
  ({home, grade, info, shop, badges, stats, players, newp, lzk})[v](arg);
  if (!canSave) main.insertAdjacentHTML('afterbegin', '<div class="tip" style="border-color:var(--bad)">Achtung: Dein Fortschritt kann auf diesem Gerät gerade nicht gespeichert werden.</div>');
  scrollTo({top:0});
}

const SAY = ['Hi! Ready for some grammar?', 'Let’s go, captain!', 'Practice makes perfect!', 'Jeden Tag ein bisschen – so wirst du richtig gut!', 'Hast du heute schon dein Tagesziel geschafft?', 'Squawk! I love the simple past!', 'Fehler sind Schätze: Ab in die Fehlerkiste und reparieren!', 'Mehr Münzen = mehr coole Sachen für mich!'];

function mapSVG() {
  const P = {4:[130, 440], 5:[350, 455], 6:[575, 440], 7:[785, 345], 8:[600, 205], 9:[370, 190], 10:[150, 165]};
  const IW = {4:419, 5:456, 6:485, 7:486, 8:423, 9:507, 10:404}, IH = 158;
  const st = g => { const ts = gradeTopics(g); return ts.reduce((a, t) => a + (S.topics[t.id]?.stars || 0), 0) + '/' + ts.length * 3; };
  const isl = g => { const [x, y] = P[g], G = GM[g], mine = S.grade == g;
    return `<g class="zone" data-g="${g}" tabindex="0" role="button" aria-label="Klasse ${g} öffnen">
<ellipse cx="${x}" cy="${y + 30}" rx="92" ry="20" fill="#0d7a94" opacity=".45"/><image href="img/isl${g}.webp" x="${x - IW[g] / 420 * IH / 2}" y="${y + 40 - IH}" width="${IW[g] / 420 * IH}" height="${IH}"/>
<rect class="pill" x="${x - 104}" y="${y + 34}" width="208" height="52" rx="26" fill="${mine ? G.col : '#fff'}" stroke="${G.col}" stroke-width="3"/>
<text x="${x}" y="${y + 57}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="${mine ? '#fff' : '#13303a'}">Klasse ${g} · ${G.name}</text>
<text x="${x}" y="${y + 77}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="${mine ? '#fff' : G.col}">★ ${st(g)}${mine ? ' · deine Klasse' : ''}${S.tot.boss[g] ? ' · Boss besiegt' : ''}</text></g>`; };
  return `<svg viewBox="0 0 900 560" role="img" aria-label="Inselkarte mit sieben Inseln für Klasse 4 bis 10">
<rect width="900" height="560" fill="#1592b0"/>
<g stroke="#5cc8e0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"><path d="M30 60q15-8 30 0t30 0"/><path d="M760 520q15-8 30 0t30 0"/><path d="M800 80q15-8 30 0t30 0"/><path d="M250 330q15-8 30 0t30 0"/><path d="M470 300q15-8 30 0t30 0"/></g>
<path d="M130 440Q240 500 350 455Q460 410 575 440Q720 480 785 345Q790 230 600 205Q480 170 370 190Q260 210 150 165" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>
${GR.map(g => isl(g.g)).join('')}
<g transform="translate(475 330)"><path d="M-30 0h60l-10 16h-40z" fill="#8a5a2b"/><path d="M-2 0v-44l26 36z" fill="#fff"/><path d="M-2-44v44" stroke="#5c3a1e" stroke-width="3"/></g>
</svg>`;
}

function p6Card() {
  const t = today(), m = S.p6.days[t], days = Object.keys(S.p6.days).length;
  const n = S.p6.last === t || S.p6.last === yesterday() ? S.p6.n : 0;
  return `<div class="card p6"><h3 style="font-size:20px">Vokabeln mit Phase 6</h3>
  ${m ? `<p style="margin:6px 0;font-weight:700">Heute eingetragen: ${m >= 20 ? '20 Minuten oder mehr' : m + ' Minuten'}. Stark!${n > 1 ? ` Schon ${n} Tage in Folge.` : ''}</p>`
  : `<p class="muted" style="margin:6px 0;font-weight:700">Lerne deine Vokabeln wie gewohnt in Phase 6. Danach trägst du hier ein, wie lange du gelernt hast – das bringt Münzen und XP.</p>
  <div class="seg" role="group" aria-label="Minuten in Phase 6">${[5, 10, 15, 20].map(v => `<button data-p6="${v}">${v === 20 ? '20+ Min.' : v + ' Min.'}</button>`).join('')}</div>`}
  <p style="margin:10px 0 0;font-size:15px"><a href="https://www.phase6.de" target="_blank" rel="noopener">Phase 6 öffnen</a> <span class="muted">· ${days} Vokabeltage insgesamt</span></p></div>`;
}
const P6R = {5:[10, 20], 10:[15, 30], 15:[20, 40], 20:[25, 50]};
function p6Log(v) {
  const t = today(); if (S.p6.days[t]) return;
  S.p6.days[t] = v; S.p6.n = S.p6.last === yesterday() ? S.p6.n + 1 : 1; S.p6.last = t;
  const [c, x] = P6R[v]; S.coins += c; addXP(x); markDay();
  toast(`Vokabeln eingetragen: +${c} Münzen und +${x} XP`, I.coin); sOk();
  dblCheck(); checkBadges(); save(); home(); header();
}

function home() {
  const L = lvl(S.xp); const n = Math.min(S.day.n, GOAL); const pct = n / GOAL;
  const fixN = S.wrong.length; const pr = practiced().length;
  main.innerHTML = `<div class="home">
<div><div class="map">${mapSVG()}</div><div class="gbtns">${GR.map(g => { const ts = gradeTopics(g.g); const st = ts.reduce((a, t) => a + (S.topics[t.id]?.stars || 0), 0); return `<button data-gg="${g.g}" style="border-color:${g.col}${S.grade == g.g ? ';background:' + g.col + ';color:#fff' : ''}"><b style="color:${S.grade == g.g ? '#fff' : g.col}">Klasse ${g.g}</b><span>${g.name}</span><small style="${S.grade == g.g ? 'color:#fff' : ''}">★ ${st}/${ts.length * 3}</small></button>`; }).join('')}</div></div>
<div class="side">
 <div class="card pip">${parrot(S.wear, stage(L.l))}<div><div class="bubble">${esc(S.tot.all ? rnd(SAY) : `Hi ${S.name}, I’m Pip! Fang am besten mit Klasse ${S.grade} an – oder wiederhole zuerst eine frühere Klasse.`)}</div>
  <p style="margin:8px 0 0;font-weight:800">${title(L.l)} · Level ${L.l}</p></div></div>
 <div class="card goal"><svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="none" stroke="var(--chip)" stroke-width="10"/><circle cx="40" cy="40" r="32" fill="none" stroke="${pct >= 1 ? '#2fb344' : '#ff5a3c'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(pct * 201).toFixed(1)} 201" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="currentColor">${n}/${GOAL}</text></svg>
  <div><h3 style="font-size:20px">Tagesziel Grammatik</h3><span class="muted" style="font-weight:700">${pct >= 1 ? 'Geschafft! Die Schatztruhe ist dein.' : GOAL + ' richtige Antworten heute – dann gibt es eine Schatztruhe mit 30 Münzen.'} Mit Vokabeln am selben Tag: Doppel-Bonus!</span></div></div>
 ${p6Card()}
 <div class="card acts">
  <button class="btn" id="lzkb" style="background:#13303a;box-shadow:0 4px 0 #000">Test-Training <small>für die nächste LZK</small></button>
  <button class="btn sec" id="mix">${I.mix} Tagesmix: Wiederholung <small>${pr ? '10 Aufgaben' : 'ab dem 1. Thema'}</small></button>
  <button class="btn" id="fixb" ${fixN ? '' : 'disabled'}>${I.box} Fehlerkiste <small>${fixN} ${fixN === 1 ? 'Aufgabe' : 'Aufgaben'}</small></button>
  <div style="margin-top:6px"><div style="display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap"><b>Blitz-Runde · 60 Sekunden</b><span class="muted" style="font-weight:700">Rekord ${S.best.blitz}</span></div>
  <div class="seg" style="margin:8px 0" role="group" aria-label="Klasse für die Blitz-Runde">${GR.map(g => `<button data-bg="${g.g}" aria-pressed="${S.blitzG == g.g}">Kl. ${g.g}</button>`).join('')}<button data-bg="0" aria-pressed="${S.blitzG == 0}">Alle</button></div>
  <button class="btn ghost" id="blitz" style="width:100%">${I.bolt} Blitz-Runde starten</button></div>
 </div>
</div></div>`;
  main.querySelectorAll('.zone').forEach(z => { z.onclick = () => go('grade', +z.dataset.g); z.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('grade', +z.dataset.g); } }; });
  main.querySelectorAll('[data-gg]').forEach(b => b.onclick = () => go('grade', +b.dataset.gg));
  main.querySelectorAll('[data-p6]').forEach(b => b.onclick = () => p6Log(+b.dataset.p6));
  $('#mix').onclick = () => startReview();
  $('#lzkb').onclick = () => go('lzk');
  $('#fixb').onclick = () => startFix();
  $('#blitz').onclick = () => startBlitz(S.blitzG);
  main.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => { S.blitzG = +b.dataset.bg; save(); main.querySelectorAll('[data-bg]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
}

function players() {
  main.innerHTML = `<div class="who"><h2>Wer spielt?</h2><p class="muted" style="font-weight:700;margin:6px 0 18px">Jeder Spieler hat seinen eigenen Fortschritt, seine Münzen und seinen eigenen Pip.</p>
  <div class="pgrid">${DB.order.map(id => { const p = DB.players[id]; const L = lvl(p.xp); return `<button class="pcard" data-pl="${esc(id)}">${parrot(p.wear, stage(L.l))}<b></b><span>Klasse ${p.grade} · Level ${L.l}</span></button>`; }).join('')}
  <button class="pcard new" id="np"><span class="plus">+</span><b>Neuer Spieler</b><span>Name eingeben und los</span></button></div></div>`;
  main.querySelectorAll('[data-pl]').forEach(b => { b.querySelector('b').textContent = DB.players[b.dataset.pl].name; b.onclick = () => { S = DB.players[b.dataset.pl]; tickDay(); save(); go('home'); }; });
  $('#np').onclick = () => go('newp');
}
function newp() {
  const first = !DB.order.length;
  main.innerHTML = `<div class="card who" style="max-width:560px;margin:auto">
  ${first ? `<div style="text-align:center">${parrot({c:'c-green', h:'h-none', g:'g-none', n:'n-none'}, 0)}</div><h2 style="text-align:center">Willkommen auf Grammar Island!</h2><p style="text-align:center;font-weight:700" class="muted">Ich bin Pip. Wie heißt du?</p>` : '<h2>Neuer Spieler</h2>'}
  <form id="pf" class="pform"><label for="pname">Dein Name</label><input id="pname" maxlength="20" autocomplete="off" required>
  <label for="pgrade">In welcher Klasse bist du?</label><select id="pgrade">${GR.map(g => `<option value="${g.g}" ${g.g === 5 ? 'selected' : ''}>Klasse ${g.g}</option>`).join('')}</select>
  <p class="muted" style="margin:0;font-size:15px">Du kannst trotzdem alle Klassen üben. Die Klasse lässt sich später unter „Fortschritt“ ändern.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap">${first ? '' : '<button type="button" class="btn ghost" id="pc">Abbrechen</button>'}<button class="btn" type="submit">Los geht’s!</button></div></form></div>`;
  const f = $('#pf');
  f.onsubmit = e => { e.preventDefault(); const nm = $('#pname').value.trim().slice(0, 20); if (!nm) { $('#pname').focus(); return; }
    const p = fresh(nm, +$('#pgrade').value); DB.players[p.id] = p; DB.order.push(p.id); S = p; tickDay(); save(); go('home'); };
  const pc = $('#pc'); if (pc) pc.onclick = () => go(S ? 'home' : 'players');
  $('#pname').focus();
}
function grade(g) {
  const G = GM[g]; const ts = gradeTopics(g);
  const secs = gradeSections(g);
  main.innerHTML = `<div class="ghead" style="background:${G.col}"><button class="back" id="bk" aria-label="Zurück zur Karte">← Karte</button>
  <div style="margin-right:auto"><h2>Klasse ${g} · ${G.name}</h2><p>${esc(gradeNote(g))} ${ts.length} Themen. Erst den Infotext lesen, dann geführt üben, dann frei üben.</p></div>
  <button class="btn" id="boss" style="background:#13303a;box-shadow:0 4px 0 #000">${I.sword} Boss: ${esc(G.boss)}</button></div>
  ${secs.map(s => `<section class="unit">${s.h ? `<h3 class="uh">${esc(s.h)}</h3>` : ''}${s.sub ? `<p class="muted ugr">${esc(s.sub)}</p>` : ''}
   ${s.own.length ? `<div class="grid">${s.own.map(id => tcard(TM[id])).join('')}</div>` : ''}
   ${s.rep.length ? `<div class="reps"><span>Wiederholen:</span>${s.rep.map(id => `<button class="chip" data-i="${id}">${esc(TM[id].t)} <small>Kl. ${TM[id].g}</small></button>`).join('')}</div>` : ''}</section>`).join('')}`;
  $('#bk').onclick = () => go('home');
  $('#boss').onclick = () => startBoss(g);
  main.querySelectorAll('[data-i]').forEach(b => b.onclick = () => go('info', b.dataset.i));
  main.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => startTopic(b.dataset.gd, 'guided'));
  main.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => startTopic(b.dataset.fr, 'free'));
}

function info(id) {
  const t = TM[id]; const p = tp(id);
  if (!p.info) { p.info = true; addXP(15); S.coins += 3; save(); setTimeout(() => toast('+15 XP und 3 Münzen fürs Lesen!', I.coin), 300); checkBadges(); header(); }
  main.innerHTML = `<div class="info card"><button class="btn ghost" id="bk" style="margin-bottom:14px">← Klasse ${t.g}</button>
  <h2>${esc(t.t)}</h2><div class="txt">${t.info}</div><div class="tip">Merke: ${t.tip}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sec" id="gd">Geführt üben</button><button class="btn" id="fr">Frei üben</button></div></div>`;
  $('#bk').onclick = () => go('grade', t.g);
  $('#gd').onclick = () => startTopic(id, 'guided');
  $('#fr').onclick = () => startTopic(id, 'free');
}

function shop() {
  const st = stage(lvl(S.xp).l);
  main.innerHTML = `<div class="shop"><div class="card prev">${parrot(S.wear, st)}<h3 style="font-size:24px;margin-top:6px">Pip</h3><p class="muted" style="font-weight:700;margin:4px 0">Du hast ${I.coin.replace('<svg', '<svg style="width:18px;vertical-align:-3px"')} ${S.coins} Münzen</p>
  <p class="muted" style="font-size:15px;margin:0 0 8px">Pip wird mit deinem Level erwachsen:</p>
  <div class="stages">${PIPNAME.map((n, i) => `<div class="${i === st ? 'on' : i > st ? 'lock' : ''}">${parrot({c:S.wear.c, h:'h-none', g:'g-none', n:'n-none'}, i)}<small>${n}<br>${i ? 'ab Level ' + PIPLV[i] : 'Start'}</small></div>`).join('')}</div></div>
  <div>${CATS.map(([c, n]) => `<h3 style="font-size:22px">${n}</h3><div class="items">${SHOP.filter(s => s.id[0] === c).map(s => { const own = S.owned.includes(s.id), worn = S.wear[c] === s.id; const w = {...S.wear, [c]:s.id};
   return `<div class="item ${worn ? 'worn' : ''}">${parrot(w, st)}<b>${esc(s.n)}</b>${worn ? '<span class="muted" style="font-weight:800">Angelegt</span>' : own ? `<button class="btn sec" data-w="${s.id}">Anlegen</button>` : `<button class="btn" data-b="${s.id}" ${S.coins < s.p ? 'disabled' : ''}>${I.coin} ${s.p}</button>`}</div>`; }).join('')}</div>`).join('')}</div></div>`;
  main.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { S.wear[b.dataset.w[0]] = b.dataset.w; save(); shop(); });
  main.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const s = SHOP.find(x => x.id === b.dataset.b); if (S.coins < s.p) return; S.coins -= s.p; S.owned.push(s.id); S.wear[s.id[0]] = s.id; sWin(); confetti(60); checkBadges(); save(); header(); shop(); });
}

function badges() {
  const n = Object.keys(S.badges).length;
  main.innerHTML = `<h2 style="margin-bottom:6px">Erfolge</h2><p class="muted" style="font-weight:700;margin:0 0 16px">${n} von ${BADGES.length} Abzeichen gesammelt</p>
  <div class="badges">${BADGES.map(([id, nm, d, c]) => `<div class="badge ${S.badges[id] ? '' : 'off'}">${I.trophy(c)}<div><b>${esc(nm)}</b><span>${esc(d)}</span></div></div>`).join('')}</div>`;
}

let statPid = null;
function stats(pid) {
  if (pid) statPid = pid; if (!statPid || !DB.players[statPid]) statPid = S.id;
  const P = DB.players[statPid];
  const acc = P.tot.all ? Math.round(P.tot.ok / P.tot.all * 100) : 0;
  const effP = id => { const t = P.topics[id]; if (!t || !t.seen) return 0; return t.m * Math.pow(.5, (Date.now() - t.last) / 864e5 / 14); };
  const pr = T.filter(t => P.topics[t.id]?.seen);
  const weak = pr.map(t => ({t, e:effP(t.id)})).sort((a, b) => a.e - b.e).slice(0, 5);
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
  const gmax = Math.max(10, ...days.map(d => P.hist[ds(d)] || 0));
  const wd = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const p6days = Object.keys(P.p6.days).length, p6min = Object.values(P.p6.days).reduce((a, b) => a + b, 0);
  main.innerHTML = `<h2>Fortschritt</h2><p class="muted" style="font-weight:700;margin:6px 0 12px">Für Schüler und Eltern. Alle Spieler auf diesem Gerät:</p>
  <div class="seg" role="group" aria-label="Spieler wählen">${DB.order.map(id => `<button data-sp="${esc(id)}" aria-pressed="${id === statPid}"></button>`).join('')}</div>
  <div class="kpis"><div><b>${P.tot.ok}</b><span>richtige Antworten</span></div><div><b>${acc}%</b><span>Trefferquote</span></div><div><b>${pr.length}/${T.length}</b><span>Themen geübt</span></div><div><b>${P.streak.n}</b><span>Tage in Folge (zuletzt)</span></div><div><b>${p6days}</b><span>Vokabeltage (Phase 6)</span></div><div><b>${P.wrong.length}</b><span>in der Fehlerkiste</span></div></div>
  <div class="card" style="margin-bottom:20px"><h3 style="font-size:22px;margin-bottom:4px">Die letzten 14 Tage</h3><p class="muted" style="margin:0 0 10px;font-size:15px">Balken: richtige Grammatik-Antworten · Punkt: Phase-6-Lernen eingetragen (${p6min} Minuten insgesamt, selbst eingetragen)</p>
  <div class="days">${days.map(d => { const k = ds(d), g = P.hist[k] || 0, m = P.p6.days[k]; return `<div title="${k}: ${g} richtige Antworten${m ? ', ' + m + ' Min. Phase 6' : ''}"><span class="db"><i style="height:${Math.round(g / gmax * 100)}%"></i></span><span class="dn">${g || ''}</span><span class="dp ${m ? 'on' : ''}"></span><span class="dl">${wd[d.getDay()]}</span></div>`; }).join('')}</div></div>
  ${weak.length ? `<div class="card" style="margin-bottom:20px"><h3 style="font-size:22px;margin-bottom:8px">Diese Themen brauchen Übung</h3>${weak.map(w => `<div class="trow"><span>${esc(w.t.t)} <small>Kl. ${w.t.g}</small></span><div class="mbar"><i style="width:${Math.round(w.e)}%"></i></div>${statPid === S.id ? `<button class="btn sec" style="min-height:40px;padding:6px 12px" data-fr="${w.t.id}">Üben</button>` : '<span></span>'}</div>`).join('')}</div>` : ''}
  ${GR.map(g => { const ts = gradeTopics(g.g); const n = ts.filter(t => P.topics[t.id]?.seen).length; return `<details class="card gsec" ${g.g == P.grade ? 'open' : ''}><summary><b style="color:${g.col}">Klasse ${g.g} · ${g.name}</b><span class="muted">${n}/${ts.length} geübt${P.tot.boss[g.g] ? ' · Boss besiegt' : ''}</span></summary>${ts.map(t => { const p = P.topics[t.id] || {}; const e = Math.round(effP(t.id)); return `<div class="trow"><span>${esc(t.t)} <small>${p.seen ? Math.round((p.ok || 0) / p.seen * 100) + '% richtig (' + p.seen + ')' : 'noch nicht geübt'}</small></span><div class="mbar" title="Können ${e}%"><i style="width:${e}%"></i></div><span class="stars">${[1, 2, 3].map(i => I.star(i <= (p.stars || 0))).join('')}</span></div>`; }).join('')}</details>`; }).join('')}
  <div class="card" style="margin-top:20px"><h3 style="font-size:22px;margin-bottom:10px">Spieler verwalten</h3>
   <div class="pform" style="max-width:520px"><label for="sn">Name</label><input id="sn" maxlength="20" autocomplete="off">
   <label for="sg">Klasse</label><select id="sg">${GR.map(g => `<option value="${g.g}" ${g.g == P.grade ? 'selected' : ''}>Klasse ${g.g}</option>`).join('')}</select>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sec" id="ssave">Speichern</button><span class="confirm" id="sdel"><button class="btn ghost" id="d1">Spieler löschen</button></span></div></div></div>
  <div class="card" style="margin-top:20px"><h3 style="font-size:22px;margin-bottom:6px">Sicherung</h3>
   <p class="muted" style="margin:0 0 12px;font-size:15px">Speichert alle Spielstände in eine Datei. Damit kannst du den Fortschritt sichern oder auf einen anderen PC mitnehmen. Beim Laden werden Spieler ergänzt oder durch neuere Stände ersetzt.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn sec" id="bx">Sicherung speichern</button><button class="btn ghost" id="bc">Als Text kopieren</button><label class="btn ghost" for="bi">Sicherung laden</label><input type="file" id="bi" accept=".json,application/json" hidden></div><p id="bmsg" style="font-weight:700;margin:10px 0 0"></p></div>`;
  main.querySelectorAll('[data-sp]').forEach(b => { b.textContent = DB.players[b.dataset.sp].name; b.onclick = () => stats(b.dataset.sp); });
  $('#sn').value = P.name;
  main.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => startTopic(b.dataset.fr, 'free'));
  $('#ssave').onclick = () => { const nm = $('#sn').value.trim().slice(0, 20); if (!nm) return; P.name = nm; P.grade = +$('#sg').value; P.upd = Date.now(); save(); header(); stats(); toast('Gespeichert', I.star(true)); };
  $('#d1').onclick = () => { $('#sdel').innerHTML = '<span style="font-weight:800">Wirklich löschen? Alles von diesem Spieler ist dann weg.</span><button class="btn" id="d2">Ja, löschen</button><button class="btn ghost" id="d3">Abbrechen</button>';
    $('#d3').onclick = () => stats();
    $('#d2').onclick = () => { delete DB.players[P.id]; DB.order = DB.order.filter(x => x !== P.id); if (S && S.id === P.id) S = null; statPid = null; save(); go(S ? 'stats' : DB.order.length ? 'players' : 'newp'); }; };
  const msg = t => { $('#bmsg').textContent = t; };
  $('#bx').onclick = () => { try { const b = new Blob([JSON.stringify(DB)], {type:'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'grammar-island-sicherung-' + today() + '.json'; document.body.append(a); a.click(); a.remove(); msg('Sicherung erstellt. Sie liegt im Download-Ordner.'); } catch (e) { msg('Speichern als Datei geht hier nicht – nimm „Als Text kopieren“.'); } };
  $('#bc').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(DB)); msg('In die Zwischenablage kopiert.'); } catch (e) { msg('Kopieren war nicht möglich.'); } };
  $('#bi').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const n = importData(await f.text()); msg(n ? n + ' Spielstand/Spielstände geladen.' : 'Nichts Neueres gefunden – deine Stände sind aktuell.'); if (S) S = DB.players[S.id] || S; header(); } catch (er) { msg('Diese Datei ist keine gültige Grammar-Island-Sicherung.'); } };
}
function importData(txt) {
  const d = JSON.parse(txt); if (!d || typeof d.players !== 'object') throw new Error('bad');
  let n = 0;
  for (const id of (Array.isArray(d.order) ? d.order : Object.keys(d.players))) {
    const p = d.players[id]; if (!p || typeof p !== 'object') continue;
    const np = fill(p); const loc = DB.players[np.id];
    if (!loc || (np.upd || 0) > (loc.upd || 0)) { DB.players[np.id] = np; if (!DB.order.includes(np.id)) DB.order.push(np.id); n++; }
  }
  save(); return n;
}

/* ---------- Red Line & Test-Training (LZK) ---------- */
const RLB = Object.fromEntries((window.RL || []).map(B => [B.kl, B]));
function rlTag(t) { const r = (t.rl || []).find(x => !x.rep) || (t.rl || [])[0]; return r ? `Red Line ${r.b} · Unit ${r.u}` : ''; }
function tcard(t) {
  const p = S.topics[t.id] || {}; const e = Math.round(eff(t.id));
  return `<div class="card tcard">
   <div class="meta"><span class="stars" aria-label="${p.stars || 0} von 3 Sternen">${[1, 2, 3].map(i => I.star(i <= (p.stars || 0))).join('')}</span>${due(t.id) ? '<span class="tag">Wiederholen!</span>' : p.info ? '<span>Info gelesen</span>' : '<span>Neu</span>'}</div>
   <h3>${esc(t.t)}</h3><p class="muted" style="margin:0;font-size:15px">${esc(t.d)}</p>
   <div><div class="meta"><span>Können</span><span>${e}%</span></div><div class="mbar"><i style="width:${e}%"></i></div></div>
   <div class="row"><button class="btn ghost" data-i="${t.id}">Info</button><button class="btn sec" data-gd="${t.id}">Geführt</button><button class="btn" data-fr="${t.id}">Frei</button></div></div>`;
}
/* Gliederung einer Klasse: Red-Line-Units (Klasse 5–9) oder einfache Liste */
function gradeSections(g) {
  const B = RLB[g], ts = gradeTopics(g);
  if (!B) return [{h:'', sub:'', own:ts.map(t => t.id), rep:[], pts:[]}];
  const shown = new Set(), out = [];
  for (const U of B.units) {
    const ids = [...new Set(U.gr.flatMap(x => x[1]))].filter(id => TM[id]);
    const own = ids.filter(id => TM[id].g == g && !shown.has(id)); own.forEach(id => shown.add(id));
    out.push({h:`Unit ${U.u}: ${U.t}`, sub:U.gr.map(x => x[0]).join(' · '), own, rep:ids.filter(id => !own.includes(id)), pts:U.gr, unit:U.u});
  }
  const extra = ts.filter(t => !shown.has(t.id)).map(t => t.id);
  if (extra.length) out.push({h:'Weitere Themen', sub:`Diese Themen stehen nicht in den Grammatik-Übersichten von Red Line ${B.b}. Sie sind trotzdem nützlich – zum Vertiefen oder als Vorgriff.`, own:extra, rep:[], pts:[]});
  return out;
}
function gradeNote(g) {
  const B = RLB[g];
  if (B) return `Geordnet nach Red Line ${B.b} (Klett): Units mit ihren Grammatikthemen.`;
  if (g == 4) return 'Einfache Satzmuster aus dem Englischunterricht der Grundschule (vor Red Line 1).';
  if (g == 10) return 'Red Line 6 für Klasse 10 ist bei Klett noch in Arbeit. Diese Themen sind deshalb nicht nach Red Line geordnet – sie vertiefen und erweitern den Stoff.';
  return '';
}

const LZKN = 20;
function lzkInfoDays() {
  const L = S.lzk; if (!L.date) return '';
  const d = Math.round((new Date(L.date + 'T00:00') - new Date(today() + 'T00:00')) / 864e5);
  const trained = L.days[today()] ? ' Heute hast du schon trainiert.' : '';
  if (d > 1) return `<p class="lzkd"><b>Noch ${d} Tage bis zur LZK.</b> Plan: jeden Tag eine Trainingsrunde. Am Tag vor der LZK machst du eine Probe-LZK.${trained}</p>`;
  if (d === 1) return `<p class="lzkd"><b>Morgen ist die LZK!</b> Heute ist der perfekte Tag für eine Probe-LZK.${trained}</p>`;
  if (d === 0) return `<p class="lzkd"><b>Heute ist die LZK.</b> Eine kurze Aufwärmrunde – und dann viel Erfolg!</p>`;
  return `<p class="lzkd muted">Der eingetragene Termin ist vorbei. Trag einen neuen ein oder lösche ihn.</p>`;
}
function lzk(g) {
  const L = S.lzk; g = +(g || L.g || S.grade); L.g = g;
  const sel = new Set(L.sel.filter(id => TM[id])); L.sel = [...sel];
  const box = (id, pts) => { const lab = (pts || []).filter(x => x[1].includes(id)).map(x => x[0]); return `<label class="ck"><input type="checkbox" data-ck="${id}" ${sel.has(id) ? 'checked' : ''}><span>${esc(TM[id].t)}${TM[id].g != g ? ` <small>Kl. ${TM[id].g}</small>` : ''}${lab.length ? `<i>${esc(lab.join(' · '))}</i>` : ''}</span></label>`; };
  const secs = gradeSections(g);
  const list = secs.map((s, k) => {
    const ids = [...new Set([...s.own, ...s.rep])];
    const all = ids.length && ids.every(id => sel.has(id));
    const inner = ids.map(id => box(id, s.pts)).join('');
    return `<fieldset class="lunit"><legend>${s.h ? esc(s.h) : 'Themen'}</legend>${ids.length > 1 ? `<label class="ck all"><input type="checkbox" data-sec="${k}" ${all ? 'checked' : ''}><span>${s.unit ? 'ganze Unit' : 'alle'}</span></label>` : ''}${inner}</fieldset>`;
  }).join('');
  const selT = L.sel.map(id => TM[id]);
  const ready = selT.length ? Math.round(selT.reduce((a, t) => a + eff(t.id), 0) / selT.length) : 0;
  const weak = selT.map(t => ({t, e:eff(t.id)})).sort((a, b) => a.e - b.e).slice(0, 3).filter(x => x.e < 60);
  main.innerHTML = `<div class="lzkw">
  <div class="card"><h2 style="font-size:30px">Test-Training für die LZK</h2>
   <p class="muted" style="font-weight:700;margin:4px 0 14px">1. Klasse wählen · 2. Themen der LZK ankreuzen · 3. üben. Du kannst die Klasse wechseln und weitere Themen dazunehmen – deine Auswahl bleibt erhalten.</p>
   <label for="lg" style="font-weight:800">Klasse</label>
   <select id="lg">${GR.map(x => `<option value="${x.g}" ${x.g == g ? 'selected' : ''}>Klasse ${x.g}${RLB[x.g] ? ' · Red Line ' + RLB[x.g].b : ''}</option>`).join('')}</select>
   <p class="muted" style="font-size:15px;font-weight:700">${esc(gradeNote(g))}</p>
   <div id="llist">${list}</div></div>
  <div class="side">
   <div class="card"><h3 style="font-size:22px">Deine LZK-Auswahl</h3>
    ${selT.length ? `<div class="selc">${selT.map(t => `<button class="chip" data-rm="${t.id}" aria-label="${esc(t.t)} entfernen">${esc(t.t)} <small>Kl. ${t.g}</small> ✕</button>`).join('')}</div>
    <div class="meta" style="margin-top:12px"><span>So gut bist du vorbereitet</span><span>${ready}%</span></div><div class="mbar"><i style="width:${ready}%"></i></div>
    ${weak.length ? `<p style="font-size:15px;font-weight:700;margin:8px 0 0">Am meisten üben: ${weak.map(x => `<a href="#" data-inf="${x.t.id}">${esc(x.t.t)}</a>`).join(', ')}</p>` : ''}
    <button class="btn ghost" id="lclr" style="margin-top:10px;min-height:40px;padding:6px 12px">Auswahl leeren</button>`
    : '<p class="muted" style="font-weight:700">Noch nichts ausgewählt. Kreuze links die Themen an, die in deiner LZK drankommen.</p>'}
   </div>
   <div class="card acts">
    <button class="btn sec" id="lgd" ${selT.length ? '' : 'disabled'}>Training geführt <small>mit Auswahl und Tipps</small></button>
    <button class="btn" id="lfr" ${selT.length ? '' : 'disabled'}>Training frei <small>selbst schreiben</small></button>
    <button class="btn" id="ltest" style="background:#13303a;box-shadow:0 4px 0 #000" ${selT.length ? '' : 'disabled'}>Probe-LZK <small>${LZKN} Aufgaben · Auswertung erst am Ende</small></button>
   </div>
   <div class="card"><h3 style="font-size:20px">Wann ist die LZK?</h3>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="date" id="ld" value="${L.date || ''}" min="${today()}" aria-label="Datum der LZK">${L.date ? '<button class="btn ghost" id="ldx" style="min-height:40px;padding:6px 12px">Termin löschen</button>' : ''}</div>
    ${lzkInfoDays()}</div>
   <div class="card"><h3 style="font-size:20px">Meine LZKs</h3>
    <p class="muted" style="font-size:15px;font-weight:700;margin:4px 0 8px">Speichere deine Auswahl, z. B. „LZK Unit 3“, und lade sie später wieder.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="lname" maxlength="30" placeholder="Name der LZK" aria-label="Name der LZK" style="flex:1;min-width:140px"><button class="btn sec" id="lsave" style="min-height:44px;padding:6px 14px" ${selT.length ? '' : 'disabled'}>Speichern</button></div>
    ${L.sets.length ? L.sets.map((s, i) => `<div class="trow" style="grid-template-columns:1fr auto auto"><span>${esc(s.n)} <small>${s.ids.length} Themen${s.d ? ' · ' + s.d.split('-').reverse().join('.') : ''}</small></span><button class="btn ghost" data-ld="${i}" style="min-height:40px;padding:6px 12px">Laden</button><button class="btn ghost" data-del="${i}" style="min-height:40px;padding:6px 12px" aria-label="${esc(s.n)} löschen">✕</button></div>`).join('') : ''}
   </div>
  </div></div>`;
  const upd = () => { save(); lzk(g); };
  $('#lg').onchange = e => lzk(+e.target.value);
  main.querySelectorAll('[data-ck]').forEach(c => c.onchange = () => { const id = c.dataset.ck; L.sel = L.sel.filter(x => x !== id); if (c.checked) L.sel.push(id); upd(); });
  main.querySelectorAll('[data-sec]').forEach(c => c.onchange = () => { const s = secs[+c.dataset.sec]; const ids = [...new Set([...s.own, ...s.rep])]; L.sel = L.sel.filter(x => !ids.includes(x)); if (c.checked) L.sel.push(...ids); upd(); });
  main.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { L.sel = L.sel.filter(x => x !== b.dataset.rm); upd(); });
  main.querySelectorAll('[data-inf]').forEach(a => a.onclick = e => { e.preventDefault(); go('info', a.dataset.inf); });
  const lc = $('#lclr'); if (lc) lc.onclick = () => { L.sel = []; upd(); };
  $('#lgd').onclick = () => startLzk('guided');
  $('#lfr').onclick = () => startLzk('free');
  $('#ltest').onclick = () => startTest();
  $('#ld').onchange = e => { L.date = e.target.value || ''; upd(); };
  const lx = $('#ldx'); if (lx) lx.onclick = () => { L.date = ''; upd(); };
  $('#lsave').onclick = () => { const n = $('#lname').value.trim() || ('LZK ' + (L.sets.length + 1)); L.sets.unshift({n:n.slice(0, 30), ids:L.sel.slice(), d:L.date}); L.sets = L.sets.slice(0, 12); toast('Gespeichert: ' + esc(n), I.box); upd(); };
  main.querySelectorAll('[data-ld]').forEach(b => b.onclick = () => { const s = L.sets[+b.dataset.ld]; L.sel = s.ids.filter(id => TM[id]); if (s.d) L.date = s.d; upd(); });
  main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { L.sets.splice(+b.dataset.del, 1); upd(); });
}
/* Aufgaben aus mehreren Themen mischen; schwächere Themen bekommen mehr Aufgaben */
function mixList(ids, n, style) {
  const ts = shuf(ids.filter(id => TM[id])); if (!ts.length) return [];
  const w = ts.map(id => 1 + (100 - eff(id)) / 50); const sum = w.reduce((a, b) => a + b, 0);
  let cnt = w.map(x => Math.max(1, Math.round(x / sum * n)));
  while (cnt.reduce((a, b) => a + b, 0) > Math.max(n, ts.length)) { const i = cnt.indexOf(Math.max(...cnt)); cnt[i]--; }
  let list = []; ts.forEach((id, i) => list.push(...pick(id, cnt[i], style)));
  if (list.length < n) { const more = shuf(ts.flatMap(id => pick(id, 12, style))).filter(x => !list.some(y => y.tid === x.tid && y.i === x.i)); list.push(...more.slice(0, n - list.length)); }
  return shuf(list).slice(0, Math.max(n, ts.length));
}
function startLzk(style) { begin({mode:'lzk', style, list:mixList(S.lzk.sel, 12, style)}); }
function startTest() { begin({mode:'test', list:mixList(S.lzk.sel, LZKN, 'free'), log:[]}); }
function given(it) {
  const q = it.q;
  if (q.k === 'g') return it.mc ? (Q.sel != null ? Q.opts[Q.sel] : '') : ($('#gin')?.value || '');
  if (q.k === 'w') return Q.built.map(x => x.w).join(' ');
  if (q.k === 'e') return Q.sel != null ? Q.toks[Q.sel] + ($('#ein') ? ' → ' + $('#ein').value : '') : '';
  return $('#tin')?.value || '';
}
function recordQuiet(it, ok) {
  const p = tp(it.tid); p.seen++; p.last = Date.now(); S.tot.all++;
  const wi = S.wrong.findIndex(x => x.t === it.tid && x.i === it.i);
  tickDay();
  if (ok) {
    p.ok++; S.tot.ok++; Q.ok++; p.m = Math.min(100, p.m + (100 - p.m) * .2);
    if (wi >= 0) { S.wrong.splice(wi, 1); S.tot.fixed++; }
    markDay(); S.day.n++; S.hist[today()] = (S.hist[today()] || 0) + 1;
    if (S.day.n >= GOAL && !S.day.goal) { S.day.goal = true; S.coins += 30; Q.coins += 30; dblCheck(); }
  } else {
    Q.bad++; p.m = Math.max(0, p.m - 10);
    if (wi < 0) { S.wrong.push({t:it.tid, i:it.i}); if (S.wrong.length > 80) S.wrong.shift(); }
  }
  save();
}
function rightText(q) {
  if (q.k === 'g') return `${q.pre}${q.ans[0]}${q.post}`.replace(/\s*\([^)]*\)\s*$/, '').trim();
  if (q.k === 'w') return q.s;
  if (q.k === 'e') return `${q.pre} ${q.good[0]}${q.pu} ${q.post}`.trim() + `  (${q.bad} → ${q.good[0]})`;
  return q.ans[0];
}
function finishTest() {
  const R = Q; R.done = true; S.tot.rounds++; S.tot.tests = (S.tot.tests || 0) + 1;
  const n = R.log.length, ok = R.log.filter(x => x.ok).length, pct = n ? Math.round(ok / n * 100) : 0;
  if (pct >= 90) S.tot.test90 = (S.tot.test90 || 0) + 1;
  const xp = ok * 10 + (pct >= 90 ? 40 : 0), coins = ok * 2 + (pct >= 90 ? 20 : pct >= 75 ? 10 : 0);
  addXP(xp); S.coins += coins; R.coins += coins; S.lzk.days[today()] = 1;
  const by = {}; for (const x of R.log) { const b = by[x.it.tid] = by[x.it.tid] || {ok:0, n:0}; b.n++; if (x.ok) b.ok++; }
  const nb = checkBadges(); save(); header();
  if (pct >= 75) { sWin(); confetti(); }
  const wrong = R.log.filter(x => !x.ok);
  const L = lvl(S.xp);
  main.innerHTML = `<div class="res card" style="text-align:left">
   <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${parrot(S.wear, stage(L.l))}<div><h2>Probe-LZK: ${ok} von ${n} richtig (${pct} %)</h2>
   <p class="muted" style="font-weight:700;margin:0">${pct >= 90 ? 'Hervorragend vorbereitet!' : pct >= 75 ? 'Gut vorbereitet – schau dir die Fehler unten noch einmal an.' : pct >= 50 ? 'Du bist auf dem Weg. Übe die Themen mit den meisten Fehlern noch einmal.' : 'Lies die Infotexte noch einmal und trainiere die Themen – dann klappt es.'} Das ist eine Übungsauswertung, keine Schulnote.</p>
   <p style="font-weight:800;margin:6px 0 0">+${xp} XP · +${R.coins} Münzen${nb.length ? ' · Neue Abzeichen: ' + nb.map(esc).join(', ') : ''}</p></div></div>
   <h3 style="font-size:22px;margin-top:18px">Ergebnis nach Themen</h3>
   ${Object.entries(by).map(([id, b]) => `<div class="trow"><span>${esc(TM[id].t)} <small>${b.ok}/${b.n} richtig</small></span><div class="mbar"><i style="width:${Math.round(b.ok / b.n * 100)}%"></i></div><button class="btn ghost" data-inf="${id}" style="min-height:40px;padding:6px 12px">Info</button></div>`).join('')}
   ${wrong.length ? `<h3 style="font-size:22px;margin-top:18px">Deine Fehler – so ist es richtig</h3>${wrong.map(x => `<div class="werr"><div class="muted" style="font-size:14px;font-weight:800">${esc(TM[x.it.tid].t)}</div>${x.it.q.k === 't' ? `<div>${esc(x.it.q.ins)}: <i>${esc(x.it.q.src)}</i></div>` : ''}<div>Deine Antwort: <s>${esc(x.given || '—')}</s></div><div>Richtig: <b>${esc(rightText(x.it.q))}</b></div></div>`).join('')}<p class="muted" style="font-weight:700">Alle Fehler liegen jetzt in deiner Fehlerkiste.</p>` : ''}
   <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
    <button class="btn ghost" id="rb">Zum Test-Training</button><button class="btn sec" id="ra">Neue Probe-LZK</button>${wrong.length ? '<button class="btn" id="rf">Fehler üben</button>' : ''}</div></div>`;
  Q = null; view = 'lzk';
  $('#rb').onclick = () => go('lzk');
  $('#ra').onclick = () => startTest();
  const rf = $('#rf'); if (rf) rf.onclick = () => startFix();
  main.querySelectorAll('[data-inf]').forEach(b => b.onclick = () => go('info', b.dataset.inf));
}

/* ---------- quiz ---------- */
const MODES = {guided:'Geführt', free:'Frei', review:'Tagesmix', fix:'Fehlerkiste', boss:'Boss-Kampf', blitz:'Blitz-Runde', lzk:'Test-Training', test:'Probe-LZK'};
const isGd = () => Q.mode === 'guided' || (Q.mode === 'lzk' && Q.style === 'guided');
const backOf = R => R.tid ? ['grade', TM[R.tid].g] : R.mode === 'boss' ? ['grade', R.g] : R.mode === 'lzk' || R.mode === 'test' ? ['lzk'] : ['home'];
function startTopic(tid, mode) { begin({mode, tid, list:pick(tid, mode === 'guided' ? 8 : 10, mode)}); }
function startReview() {
  let pool = practiced(); if (!pool.length) pool = gradeTopics(S.grade);
  const ranked = pool.map(t => ({t, s:(100 - eff(t.id)) + Math.random() * 35})).sort((a, b) => b.s - a.s).slice(0, 5);
  let list = []; for (const r of ranked) list.push(...pick(r.t.id, 2, 'free'));
  const w = shuf(S.wrong).slice(0, 3).filter(x => TM[x.t]).map(x => ({tid:x.t, i:x.i, q:parse(TM[x.t].items[x.i]), mc:false}));
  list = shuf([...w, ...list]).slice(0, 10);
  begin({mode:'review', list});
}
function startFix() {
  const list = shuf(S.wrong).slice(0, 10).filter(x => TM[x.t] && TM[x.t].items[x.i]).map(x => ({tid:x.t, i:x.i, q:parse(TM[x.t].items[x.i]), mc:false}));
  if (list.length) begin({mode:'fix', list});
}
function startBoss(g) {
  const ts = shuf(gradeTopics(g)); let list = [];
  for (let k = 0; list.length < 16 && k < 4; k++) for (const t of ts) { const it = pick(t.id, 6, 'free')[k]; if (it && list.length < 16) list.push({...it, mc:it.mc || (Math.random() < .4 && it.q.k === 'g')}); }
  begin({mode:'boss', g, list:shuf(list), hearts:3, hp:10, hpMax:10});
}
function startBlitz(g) {
  const ts = g ? gradeTopics(g) : T; let list = [];
  for (const t of ts) list.push(...itemsOf(t.id).filter(x => x.q.k === 'g').map(x => ({...x, mc:true})));
  begin({mode:'blitz', g, list:shuf(list), endAt:Date.now() + 60000});
}
function begin(o) {
  Q = Object.assign({idx:0, ok:0, bad:0, combo:0, maxCombo:0, xp:0, coins:0, answered:false, lvl0:lvl(S.xp).l, badges0:Object.keys(S.badges).length}, o);
  if (Q.mode === 'blitz') Q.timer = setInterval(() => { const left = Math.max(0, Q.endAt - Date.now()); const el = $('#tm'); if (el) el.textContent = Math.ceil(left / 1000) + 's'; if (!left) { clearInterval(Q.timer); finish(); } }, 250);
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', 'false'));
  renderQ();
}
function mcOpts(it) {
  const q = it.q; let d = q.dis.slice();
  if (d.length < 2 && !TM[it.tid].nofill) { const others = shuf(TM[it.tid].items.map(parse).filter(x => x.k === 'g').map(x => x.ans[0]).filter(a => norm(a) !== norm(q.ans[0]) && !d.includes(a))); d.push(...others.slice(0, 3 - d.length)); }
  return shuf([q.ans[0], ...d.slice(0, 3)]);
}
function bossSVG(g) {
  return `<img src="img/boss${g}.webp" id="bsvg" alt="${esc(GM[g].boss)}">`;
}
function renderQ() {
  if (Q.mode !== 'blitz' && Q.idx >= Q.list.length) return finish();
  if (Q.mode === 'blitz' && Q.idx >= Q.list.length) { Q.list.push(...shuf(Q.list)); }
  const it = Q.list[Q.idx], q = it.q, t = TM[it.tid];
  Q.answered = false; Q.sel = null; Q.built = [];
  const total = Q.list.length;
  let top = `<div class="qtop"><button class="btn ghost" id="quit" style="min-height:44px;padding:6px 12px" aria-label="Runde beenden">✕</button>`;
  if (Q.mode === 'blitz') top += `<span class="timer" id="tm">${Math.ceil((Q.endAt - Date.now()) / 1000)}s</span><div class="prog"><i style="width:${Math.min(100, Q.ok * 4)}%"></i></div><b style="font-family:Fredoka;font-size:22px">${Q.ok}</b>`;
  else top += `<div class="prog"><i style="width:${Q.idx / total * 100}%"></i></div>`;
  if (Q.mode === 'boss') top += `<span class="hearts">${[1, 2, 3].map(i => I.heart(i <= Q.hearts)).join('')}</span>`;
  top += Q.mode === 'test' ? `<b class="muted">${Q.idx + 1}/${total}</b></div>` : `<span class="combo" id="cmb">${Q.combo >= 2 ? Q.combo + 'er Serie' : ''}</span></div>`;
  let boss = Q.mode === 'boss' ? `<div class="boss">${bossSVG(Q.g)}<div class="hp"><b>${esc(GM[Q.g].boss)}</b><div class="hpb"><i style="width:${Q.hp / Q.hpMax * 100}%"></i></div><small class="muted" style="font-weight:700">Jede richtige Antwort trifft den Boss. Drei Fehler und du musst fliehen!</small></div></div>` : '';
  const label = `${MODES[Q.mode]} · ${esc(t.t)}`;
  let body = '';
  if (q.k === 'g') {
    if (it.mc) { Q.opts = mcOpts(it); body = `<div class="qlabel">${label} · Wähle die richtige Lösung</div><div class="qtext">${esc(q.pre)}<span class="blank" id="blank">?</span>${esc(q.post)}</div><div class="opts">${Q.opts.map((o, i) => `<button class="opt" data-o="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`; }
    else body = `<div class="qlabel">${label} · Setze die richtige Form ein</div><div class="qtext">${esc(q.pre)}<input id="gin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke">${esc(q.post)}</div>`;
  } else if (q.k === 'w') {
    Q.pool = shuf(q.s.split(' ').map((w, i) => ({w, i}))); if (Q.pool.map(x => x.w).join(' ') === q.s && Q.pool.length > 2) Q.pool.reverse();
    body = `<div class="qlabel">${label} · Bilde einen richtigen Satz – tippe die Wörter in der richtigen Reihenfolge an</div><div class="wline" id="wl" aria-label="Dein Satz"></div><div class="pool" id="pool"></div>`;
  } else if (q.k === 'e') {
    const toks = [...(q.pre ? q.pre.split(/\s+/) : []), q.bad + q.pu, ...(q.post ? q.post.split(/\s+/) : [])]; Q.toks = toks; Q.badI = q.pre ? q.pre.split(/\s+/).length : 0;
    const free = !it.mc && !isGd();
    body = `<div class="qlabel">${label} · Fehlersuche: Ein Wort ist falsch. Tippe es an${free ? ' und schreibe die Verbesserung' : ''}.</div><div class="pool" id="etoks">${toks.map((w, i) => `<button class="chip" data-t="${i}">${esc(w)}</button>`).join('')}</div>${free ? '<div class="fix"><label for="ein" style="font-weight:800">Richtig heißt es:</label><input id="ein" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' : ''}`;
  } else if (q.k === 't') {
    body = `<div class="qlabel">${label} · Schreibe den Satz um</div><div style="font-weight:800;margin-bottom:8px">${esc(q.ins)}</div><div class="src">${esc(q.src)}</div><input class="tin" id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Dein Satz">`;
  }
  const showTip = isGd(); const tst = Q.mode === 'test';
  main.innerHTML = `<div class="quiz">${top}${boss}<div class="card qcard">${body}<div id="fbx"></div>
  <div class="qact">${showTip ? '<button class="btn ghost" id="tipb">Tipp anzeigen</button>' : tst ? '<button class="btn ghost" id="skip">Weiß ich nicht</button>' : '<span></span>'}<button class="btn sec" id="chk">${it.mc && q.k === 'g' ? 'Antwort wählen' : tst ? 'Weiter' : 'Prüfen'}</button></div></div></div>`;
  if (it.mc && q.k === 'g') $('#chk').disabled = true;
  $('#quit').onclick = () => { if (Q.timer) clearInterval(Q.timer); save(); go(...backOf(Q)); };
  const sk = $('#skip'); if (sk) sk.onclick = () => checkTest(true);
  if (showTip) $('#tipb').onclick = () => { $('#fbx').innerHTML = `<div class="tip">${t.tip}</div>`; $('#tipb').remove(); };
  main.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (Q.answered) return; Q.sel = +b.dataset.o; check(); });
  if (q.k === 'w') drawW();
  if (q.k === 'e') main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (Q.answered) return; Q.sel = +b.dataset.t; main.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); const ei = $('#ein'); if (ei) { ei.focus(); } else check(); });
  $('#chk').onclick = () => Q.answered ? next() : check();
  const inp = $('#gin') || $('#tin');
  if (inp && matchMedia('(pointer:fine)').matches) inp.focus();
}
function drawW() {
  $('#wl').innerHTML = Q.built.map((x, k) => `<button class="chip on" data-b="${k}">${esc(x.w)}</button>`).join('') || '<span class="muted" style="font-weight:700;padding:0 6px">Hier entsteht dein Satz</span>';
  $('#pool').innerHTML = Q.pool.map((x, k) => `<button class="chip" data-p="${k}">${esc(x.w)}</button>`).join('');
  main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (Q.answered) return; Q.built.push(...Q.pool.splice(+b.dataset.p, 1)); drawW(); });
  main.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (Q.answered) return; Q.pool.push(...Q.built.splice(+b.dataset.b, 1)); drawW(); });
}
function check() {
  if (Q.answered) return;
  if (Q.mode === 'test') return checkTest();
  const it = Q.list[Q.idx], q = it.q; let ok = false, right = '';
  if (q.k === 'g') {
    right = q.ans[0];
    if (it.mc) { if (Q.sel == null) return; ok = same(Q.opts[Q.sel], q.ans); main.querySelectorAll('[data-o]').forEach((b, i) => { if (same(Q.opts[i], q.ans)) b.classList.add('ok'); else if (i === Q.sel) b.classList.add('bad'); }); $('#blank').textContent = q.ans[0]; }
    else { const v = $('#gin').value; if (!v.trim()) { $('#gin').focus(); return; } ok = same(v, q.ans); $('#gin').disabled = true; }
  } else if (q.k === 'w') {
    if (Q.pool.length) { $('#fbx').innerHTML = '<div class="fb bad">Benutze alle Wörter.</div>'; return; }
    { const b = norm(Q.built.map(x => x.w).join(' ')); ok = q.alts.some(a => norm(a) === b); right = q.s; }
  } else if (q.k === 'e') {
    if (Q.sel == null) { $('#fbx').innerHTML = '<div class="fb bad">Tippe zuerst das falsche Wort an.</div>'; return; }
    const ei = $('#ein'); ok = Q.sel === Q.badI;
    if (ei) { if (!ei.value.trim()) { ei.focus(); return; } ok = ok && same(ei.value, q.good); ei.disabled = true; }
    main.querySelectorAll('[data-t]').forEach((b, i) => { b.classList.remove('on'); if (i === Q.badI) b.classList.add(ok ? 'ok' : 'bad'); });
    right = `${q.pre} ${q.good[0]}${q.pu} ${q.post}`.trim() + `  (${q.bad} → ${q.good[0]})`;
  } else if (q.k === 't') {
    const v = $('#tin').value; if (!v.trim()) { $('#tin').focus(); return; } ok = same(v, q.ans); right = q.ans[0]; $('#tin').disabled = true;
  }
  Q.answered = true;
  record(it, ok);
  const t = TM[it.tid];
  if (ok) $('#fbx').innerHTML = `<div class="fb ok">${esc(rnd(['Richtig!', 'Super!', 'Well done!', 'Klasse!', 'Awesome!', 'Genau!', 'Great job!', 'Perfekt!']))}${q.k === 'w' ? `<span class="s">${esc(right)}</span>` : ''}</div>`;
  else $('#fbx').innerHTML = `<div class="fb bad">Leider nicht. Richtig ist: <b>${esc(right)}</b><span class="s">${t.tip}</span></div>`;
  if (Q.mode === 'blitz') { setTimeout(() => { if (Q && Q.mode === 'blitz') next(); }, ok ? 450 : 1400); return; }
  if (Q.mode === 'boss') { if (Q.hp <= 0 || Q.hearts <= 0) { $('#chk').textContent = 'Ergebnis'; } }
  $('#chk').textContent = Q.idx + 1 >= Q.list.length || (Q.mode === 'boss' && (Q.hp <= 0 || Q.hearts <= 0)) ? 'Ergebnis ansehen' : 'Weiter';
  $('#chk').disabled = false; $('#chk').focus();
}
function checkTest(skip) {
  const it = Q.list[Q.idx], q = it.q; let ok = false;
  const need = (el, msg) => { if (msg) $('#fbx').innerHTML = `<div class="fb bad">${msg}</div>`; if (el) el.focus(); };
  if (!skip) {
    if (q.k === 'g') { if (it.mc) { if (Q.sel == null) return; ok = same(Q.opts[Q.sel], q.ans); } else { const v = $('#gin').value; if (!v.trim()) return need($('#gin')); ok = same(v, q.ans); } }
    else if (q.k === 'w') { if (Q.pool.length) return need(null, 'Benutze alle Wörter.'); const b = norm(Q.built.map(x => x.w).join(' ')); ok = q.alts.some(a => norm(a) === b); }
    else if (q.k === 'e') { if (Q.sel == null) return need(null, 'Tippe zuerst das falsche Wort an.'); const ei = $('#ein'); ok = Q.sel === Q.badI; if (ei) { if (!ei.value.trim()) return need(ei); ok = ok && same(ei.value, q.good); } }
    else { const v = $('#tin').value; if (!v.trim()) return need($('#tin')); ok = same(v, q.ans); }
  }
  Q.answered = true;
  Q.log.push({it, ok, given:skip ? '' : given(it)});
  recordQuiet(it, ok);
  Q.idx++; if (Q.idx >= Q.list.length) finishTest(); else renderQ();
}
function record(it, ok) {
  const p = tp(it.tid); p.seen++; p.last = Date.now(); S.tot.all++;
  const wi = S.wrong.findIndex(x => x.t === it.tid && x.i === it.i);
  tickDay();
  if (ok) {
    p.ok++; S.tot.ok++; Q.ok++; Q.combo++; Q.maxCombo = Math.max(Q.maxCombo, Q.combo); S.best.combo = Math.max(S.best.combo, Q.combo);
    p.m = Math.min(100, p.m + (100 - p.m) * (isGd() ? .12 : .2));
    const base = {guided:8, free:12, review:12, fix:12, boss:15, blitz:6, lzk:isGd() ? 8 : 12}[Q.mode];
    const xp = base + Math.min(10, Math.max(0, Q.combo - 1) * 2); const c = isGd() || Q.mode === 'blitz' ? 1 : 2;
    addXP(xp); S.coins += c; Q.xp += xp; Q.coins += c;
    if (wi >= 0) { S.wrong.splice(wi, 1); S.tot.fixed++; }
    markDay(); S.day.n++; S.hist[today()] = (S.hist[today()] || 0) + 1;
    if (S.day.n >= GOAL && !S.day.goal) { S.day.goal = true; S.coins += 30; Q.coins += 30; setTimeout(() => { sWin(); confetti(); toast('Tagesziel geschafft! Schatztruhe: +30 Münzen', I.box); }, 300); dblCheck(); }
    sOk(); floatText('+' + xp + ' XP', $('#chk'));
    if (Q.mode === 'boss') { Q.hp--; const b = $('#bsvg'); if (b) { b.classList.remove('shake'); void b.getBoundingClientRect(); b.classList.add('shake'); } const hb = main.querySelector('.hpb i'); if (hb) hb.style.width = (Q.hp / Q.hpMax * 100) + '%'; }
    if ([5, 10, 15, 20].includes(Q.combo)) toast(Q.combo + 'er Serie! Bonus-XP!', I.bolt);
  } else {
    Q.bad++; Q.combo = 0; p.m = Math.max(0, p.m - 10);
    if (wi < 0) { S.wrong.push({t:it.tid, i:it.i}); if (S.wrong.length > 80) S.wrong.shift(); }
    sBad();
    if (Q.mode === 'boss') { Q.hearts--; const h = main.querySelector('.hearts'); if (h) h.innerHTML = [1, 2, 3].map(i => I.heart(i <= Q.hearts)).join(''); }
  }
  const cm = $('#cmb'); if (cm) { cm.textContent = Q.combo >= 2 ? Q.combo + 'er Serie' : ''; cm.classList.remove('pop'); void cm.offsetWidth; cm.classList.add('pop'); }
  checkBadges(); header(); save();
}
function next() {
  if (!Q) return;
  if (Q.mode === 'boss' && (Q.hp <= 0 || Q.hearts <= 0)) return finish();
  if (Q.mode === 'blitz' && Date.now() >= Q.endAt) return finish();
  Q.idx++; renderQ();
}
function finish() {
  if (!Q || Q.done) return; if (Q.mode === 'test') return finishTest(); Q.done = true; if (Q.timer) clearInterval(Q.timer);
  const n = Q.ok + Q.bad, pct = n ? Q.ok / n : 0; S.tot.rounds++;
  let headline = '', sub = '', bonus = 0, win = false;
  if (Q.mode === 'blitz') {
    const rec = Q.ok > S.best.blitz; S.best.blitz = Math.max(S.best.blitz, Q.ok); bonus = Q.ok;
    headline = rec ? 'Neuer Rekord: ' + Q.ok + '!' : Q.ok + ' Treffer!'; sub = rec ? 'So schnell war Pip noch nie!' : 'Dein Rekord liegt bei ' + S.best.blitz + '.'; win = rec;
  } else if (Q.mode === 'boss') {
    win = Q.hp <= 0;
    if (win) { const first = !S.tot.boss[Q.g]; S.tot.boss[Q.g] = true; bonus = first ? 80 : 30; headline = GM[Q.g].boss + ' ist besiegt!'; sub = first ? 'Erster Sieg über diesen Boss: Riesen-Bonus!' : 'Wieder gewonnen – stark!'; addXP(first ? 100 : 40); Q.xp += first ? 100 : 40; }
    else { headline = 'Rückzug!'; sub = 'Der Boss hat noch ' + Q.hp + ' Lebenspunkte. Übe die Themen und versuch es nochmal!'; bonus = 5; }
  } else {
    if (Q.bad === 0 && n >= 5) { S.tot.perfect++; bonus += 15; }
    bonus += 5;
    if (Q.tid) {
      const p = tp(Q.tid); const before = p.stars || 0; let s = before;
      if (Q.mode === 'guided' && pct >= .75) s = Math.max(s, 1);
      if (Q.mode === 'free' && pct >= .75) s = Math.max(s, 2);
      if (Q.mode === 'free' && pct >= .9 && p.m >= 70) s = 3;
      p.stars = s;
      if (s > before) { sub = (s - before > 1 ? 'Neue Sterne' : 'Neuer Stern') + ' für dieses Thema! '; bonus += 10 * (s - before); }
      if (s < 3) sub += Q.mode === 'guided' ? (pct >= .75 ? 'Jetzt bist du bereit für die freie Übung.' : 'Lies den Infotext noch einmal und versuch es erneut.') : (pct >= .75 ? 'Für den 3. Stern: frei üben mit 90 % oder mehr.' : 'Übe noch eine Runde – du schaffst das!');
      else sub += 'Alle 3 Sterne – du beherrschst dieses Thema!';
    } else sub = Q.mode === 'fix' ? 'Jede richtige Antwort hat einen Fehler aus der Kiste entfernt.' : Q.mode === 'lzk' ? 'Gut trainiert für deine LZK! Bereit für eine Probe-LZK?' : 'Wiederholung hält dein Wissen frisch.';
    if (Q.mode === 'lzk') S.lzk.days[today()] = 1;
    headline = pct === 1 ? 'Perfekte Runde!' : pct >= .75 ? 'Stark gemacht!' : pct >= .5 ? 'Gut geübt!' : 'Dranbleiben!';
    win = pct >= .75;
  }
  S.coins += bonus; Q.coins += bonus;
  const nb = checkBadges(); save(); header();
  if (win) { sWin(); confetti(); }
  const back = backOf(Q);
  const L = lvl(S.xp);
  main.innerHTML = `<div class="res card">${parrot(S.wear, stage(L.l))}<h2>${esc(headline)}</h2><p class="muted" style="font-weight:700;margin:0">${esc(sub)}</p>
  <div class="big"><div><b>${Q.ok}/${n}</b><span>richtig</span></div><div><b>+${Q.xp}</b><span>XP</span></div><div><b>+${Q.coins}</b><span>Münzen</span></div><div><b>${Q.maxCombo}</b><span>beste Serie</span></div></div>
  ${L.l > Q.lvl0 ? `<p style="font-weight:800">Level up! Du bist jetzt ${title(L.l)} (Level ${L.l}).</p>` : ''}
  ${nb.length ? `<p style="font-weight:800">Neue Abzeichen: ${nb.map(esc).join(', ')}</p>` : ''}
  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px">
   <button class="btn ghost" id="rb">Zurück</button>
   <button class="btn sec" id="ra">Nochmal</button>
   ${Q.tid && Q.mode === 'guided' ? '<button class="btn" id="rn">Frei üben</button>' : ''}
   ${S.wrong.length && Q.mode !== 'fix' ? `<button class="btn" id="rf">Fehlerkiste (${S.wrong.length})</button>` : ''}</div></div>`;
  const R = Q; Q = null;
  $('#rb').onclick = () => go(...back);
  $('#ra').onclick = () => R.tid ? startTopic(R.tid, R.mode) : R.mode === 'boss' ? startBoss(R.g) : R.mode === 'blitz' ? startBlitz(R.g) : R.mode === 'fix' ? (S.wrong.length ? startFix() : go('home')) : R.mode === 'lzk' ? startLzk(R.style) : startReview();
  const rn = $('#rn'); if (rn) rn.onclick = () => startTopic(R.tid, 'free');
  const rf = $('#rf'); if (rf) rf.onclick = () => startFix();
  view = back[0]; vArg = back[1];
}

/* ---------- global events ---------- */
document.addEventListener('keydown', e => {
  if (!Q || Q.done) return;
  if (e.key === 'Enter') { e.preventDefault(); Q.answered ? next() : check(); return; }
  const it = Q.list[Q.idx]; const tag = document.activeElement?.tagName;
  if (!Q.answered && it.mc && it.q.k === 'g' && tag !== 'INPUT' && /^[1-4]$/.test(e.key) && Q.opts[+e.key - 1] != null) { Q.sel = +e.key - 1; check(); }
});
$('#nav').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) go(b.dataset.v); });
$('#snd').onclick = () => { if (!S) return; S.sound = !S.sound; save(); header(); if (S.sound) sOk(); };
$('#who').onclick = () => go('players');

function start(d) {
  const loc = loadLocal(); const hot = d && d.DB && d.DB.players ? d.DB : null;
  const src = loc || hot;
  if (src) { DB = {v:2, players:{}, order:[], cur:src.cur}; for (const id of (src.order || Object.keys(src.players))) { if (src.players[id]) { const p = fill(src.players[id]); DB.players[p.id] = p; DB.order.push(p.id); } } }
  try { localStorage.setItem(KEY + '-test', '1'); localStorage.removeItem(KEY + '-test'); } catch (e) { canSave = false; }
  S = DB.order.length === 1 ? DB.players[DB.order[0]] : null;
  go(S ? 'home' : DB.order.length ? 'players' : 'newp');
}
const h = window.claude?.hot;
h?.ready ? h.ready(start) : start(h?.data ?? {});
}
