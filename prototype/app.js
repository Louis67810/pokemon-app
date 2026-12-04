/* Opal — prototype web fonctionnel.
   Données de démonstration (prix fictifs), sauvegardées dans le navigateur (localStorage). */
(() => {
'use strict';

/* ---------------- icônes (exportées de Figma) ---------------- */
const ICON = {
  home: '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M17.519 7.749a.75.75 0 0 0-1.5 0h1.5Zm-14 0a.75.75 0 0 0-1.5 0h1.5Zm14.72 2.53a.75.75 0 1 0 1.06-1.06l-1.06 1.06ZM9.769.749l.53-.53a.75.75 0 0 0-1.06 0l.53.53Zm-9.53 8.47a.75.75 0 1 0 1.06 1.06L.239 9.219Zm4.53 10.28h10v-1.5h-10v1.5Zm12.75-2.75v-9h-1.5v9h1.5Zm-14 0v-9h-1.5v9h1.5Zm15.78-7.53-9-9-1.06 1.06 9 9 1.06-1.06Zm-10.06-9-9 9 1.06 1.06 9-9-1.06-1.06Zm5.53 19.28a2.75 2.75 0 0 0 2.75-2.75h-1.5c0 .69-.56 1.25-1.25 1.25v1.5Zm-10-1.5c-.69 0-1.25-.56-1.25-1.25h-1.5a2.75 2.75 0 0 0 2.75 2.75v-1.5Z"/></svg>',
  homeOn: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2.351 13.214c-.353-2.298-.53-3.446-.095-4.465.434-1.018 1.398-1.715 3.325-3.108L7.021 4.6C9.418 2.867 10.617 2 12 2c1.383 0 2.582.867 4.979 2.6l1.44 1.041c1.927 1.393 2.89 2.09 3.325 3.108.434 1.019.258 2.167-.095 4.465l-.301 1.958c-.5 3.257-.751 4.885-1.919 5.856C18.261 22 16.554 22 13.139 22h-2.278c-3.415 0-5.122 0-6.29-.971-1.168-.971-1.418-2.6-1.918-5.856l-.302-1.959Z" fill="currentColor"/><path d="m8.749 18.491.25 3.509h6l.251-3.509A3.258 3.258 0 0 0 12 15a3.258 3.258 0 0 0-3.25 3.491Z" fill="#080808"/></svg>',
  coll: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M8 4h9a3 3 0 0 1 3 3v10"/></svg>',
  market: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  bell: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  cam: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="6" width="10" height="12" rx="1.5"/></svg>',
  search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  down: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  heart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5 5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
  chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="chev"><path d="m9 18 6-6-6-6"/></svg>',
  folder: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></svg>',
  link: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.7-1.7"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  tri: '<svg viewBox="0 0 12 8"><path d="M5.06.68a1.2 1.2 0 0 1 1.88 0l4.4 5.4c.62.77.08 1.92-.92 1.92H1.58C.58 8 .04 6.85.66 6.08L5.06.68Z" fill="currentColor"/></svg>',
  trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>',
  gem: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9z"/><path d="M2 9h20"/></svg>',
  coin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 3 5 2 5 5a2.5 2.5 0 0 1-5 0M12 5v2M12 17v2" stroke-linecap="round"/></svg>',
  reset: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
};

/* ---------------- catalogue (images de la sélection Figma) ---------------- */
const CATALOG = [
  { id:'umbreon',  name:'Noctali ex',     set:'Évolutions Prismatiques', no:'161/131', rarity:'Illustration spéciale rare', lang:'FR', img:'assets/card-umbreon.png',  price:1180.00, glow:['#3A7DBA','#DCBB00','#D999C3'], seed:7, holo:{ rarity:'rare ultra', subtypes:'basic v', supertype:'pokémon', types:'darkness' } },
  { id:'venusaur', name:'Florizarre VMAX', set:'Starter Set VMAX (JP)',   no:'002/021', rarity:'RRR',                         lang:'JP', img:'assets/card-venusaur.png', price:14.90,   glow:['#D25984','#25612D','#4A849C'], seed:3, holo:{ rarity:'rare holo vmax', subtypes:'vmax', supertype:'pokémon', types:'grass' } },
  { id:'dawn',     name:'Aurore',          set:'Phantasmal Flames',       no:'118/094', rarity:'Full Art Supporter',          lang:'EN', img:'assets/card-dawn-full.png', price:96.50,   glow:['#3A7DBA','#69C8F0','rgba(105,240,211,.84)'], seed:11, aspect:479/686, cutout:true, holo:{ rarity:'rare ultra', subtypes:'supporter', supertype:'trainer' } },
];
const byId = id => CATALOG.find(c => c.id === id);

/* historique de prix déterministe (marche aléatoire, 366 points, finit au prix actuel) */
function rng(seed){ let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
const HIST = {};
CATALOG.forEach(c => {
  const r = rng(c.seed), pts = [1];
  for (let i = 1; i < 366; i++) pts.push(pts[i-1] * (1 + (r() - .47) * .045));
  const k = c.price / pts[pts.length-1];
  HIST[c.id] = pts.map(v => Math.round(v * k * 100) / 100);
});
const changePct = (id, days=7) => { const h = HIST[id], a = h[h.length-1-days], b = h[h.length-1]; return (b - a) / a * 100; };

/* ---------------- état ---------------- */
const KEY = 'opal-proto-v2';
const DEFAULT = () => ({
  name:'Louis', currency:'€', notif:true, game:'pokemon', sort:'value-desc',
  items:[ { id:'umbreon',  qty:1, paid:890,  added:Date.now()-86400e3*40, cond:'NM' },
          { id:'dawn',     qty:1, paid:74,   added:Date.now()-86400e3*12, cond:'NM' },
          { id:'venusaur', qty:1, paid:11.5, added:Date.now()-86400e3*20, cond:'NM' } ],
  alerts:{}, wish:{}, dis:{}, recent:[], grade:{}, packs:{ 0:6, 1:4, 2:3, 3:1 }, stats:{ scans:0, adds:0, views:0, searches:0 }, claimed:{}, xp:0,
});
let S;
try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = DEFAULT(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

const ui = { tab:'home', q:'', detail:null, range:'7J', cond:'NM', src:'Tous', vrange:'7 j', compo:'set', cseg:'cards', folder:'all', trade:{ give:[], get:[] }, smode:'scan', labStep:0 };

/* ---------------- utilitaires ---------------- */
const $ = s => document.querySelector(s);
const RATE = { '€':1, '$':1.08 };
const money = (v, cur=S.currency) => {
  const n = (v * RATE[cur]).toLocaleString('fr-FR', { minimumFractionDigits:2, maximumFractionDigits:2 }).replace(/ | /g, ' ');
  return cur === '$' ? n + '$' : n + ' €';
};
/* prix court pour les tuiles : sans centimes au-delà de 1 000 */
const short = v => v * RATE[S.currency] >= 1000
  ? Math.round(v * RATE[S.currency]).toLocaleString('fr-FR').replace(/ | /g, ' ') + (S.currency === '$' ? '$' : ' €')
  : money(v);
const pctTxt =p => (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(Math.round(p)) + '%';
const chg = p => `<span class="chg ${p < -0.5 ? 'down' : Math.abs(p) <= 0.5 ? 'flat' : ''}">${pctTxt(p)}${Math.abs(p) > 0.5 ? ICON.tri : ''}</span>`;
const total = () => S.items.reduce((s, it) => s + byId(it.id).price * it.qty, 0);
const paidTotal = () => S.items.reduce((s, it) => s + it.paid * it.qty, 0);
const count = () => S.items.reduce((s, it) => s + it.qty, 0);
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }
const haptic = (ms=10) => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms); } catch {} };

/* ---------------- badges (anciennes « tâches ») ---------------- */
const TASKS = [
  { id:'scan',   t:'Scanne ta première carte',      d:'Touche le bouton Scan',            xp:50,  goal:1,    val:() => S.stats.scans },
  { id:'add3',   t:'Ajoute 3 cartes',               d:'Scan ou recherche, au choix',      xp:80,  goal:3,    val:() => S.stats.adds },
  { id:'view',   t:'Ouvre la fiche d\'une carte',   d:'Touche une carte sur l\'accueil',  xp:20,  goal:1,    val:() => S.stats.views },
  { id:'alert',  t:'Crée une alerte de prix',       d:'La cloche, dans une fiche carte',  xp:40,  goal:1,    val:() => Object.values(S.alerts).filter(Boolean).length },
  { id:'search', t:'Fais une recherche',            d:'Onglet Recherche',       xp:20,  goal:1,    val:() => S.stats.searches },
  { id:'value',  t:'Atteins 1 500 € de collection', d:'Ta valeur totale',                 xp:150, goal:1500, val:() => total(), money:true },
];
const taskState = t => S.claimed[t.id] ? 'done' : t.val() >= t.goal ? 'ready' : 'todo';
function updateRing(){
  const done = TASKS.filter(t => S.claimed[t.id]).length;
  const C = 2 * Math.PI * 17.9, f = Math.max(.06, done / TASKS.length);
  $('#ringArc').setAttribute('stroke-dasharray', `${(C*f).toFixed(1)} ${C.toFixed(1)}`);
  $('#ringArc').setAttribute('stroke', done === TASKS.length ? '#82E877' : '#383838');
}

/* ---------------- rendu des onglets ---------------- */
const V = {};

/* ---------------- cartes holo (moteur ribi-holo / pokemon-cards-css) ---------------- */
const Holo = window.Ribi && window.Ribi.HoloCard;
const LIVE = new Set();
/* zoomScale/setCenter adaptés au téléphone : la carte s'agrandit au centre de l'écran de l'app, pas de la fenêtre */
class OpalHolo extends (Holo || class {}) {
  zoomScale(){ return this._zoom || 1; }
  slotWidth(){ return this.mount.clientWidth; }
  setCenter(){
    const box = this._center || $('#screen'), c = box.getBoundingClientRect(), m = this.mount.getBoundingClientRect();
    const k = c.width / (box.offsetWidth || c.width) || 1;
    this.springTranslate.set(this._noMove ? { x:0, y:0 } : { x:(c.left + c.width / 2 - m.left - m.width / 2) / k, y:(c.top + c.height / 2 - m.top - m.height / 2) / k });
  }
  toggle(){ if (this._onTap && this._onTap(this) === false) return; super.toggle(); }
}
function holo(mount, c, { zoom = 1, noMove = false, onZoom, onTap } = {}){
  if (!Holo) { mount.innerHTML = `<img src="${c.img}" alt="" style="width:100%;border-radius:4.55%/3.5%">`; return null; }
  const before = new Set(window.Ribi.afterFrame);
  const h = new OpalHolo(mount, { engine:'css', onZoom: onZoom || (() => {}) });
  h._af = [...window.Ribi.afterFrame].filter(f => !before.has(f));
  h._zoom = zoom; h._noMove = noMove; h._onTap = onTap;
  h.setAttrs(c.holo || {});
  /* carte détourée (image avec transparence) : proportions de l'image, sans arrondi, reflets limités à la carte */
  if (c.aspect){ mount.style.setProperty('--card-aspect', c.aspect); h.root.style.setProperty('--card-aspect', c.aspect); }
  if (c.cutout){ h.root.style.setProperty('--card-radius', '0'); h.root.classList.add('cutout'); }
  h.setImages({ front:c.img, back:'assets/card-back.webp', mask: c.cutout ? new URL(c.img, location.href).href : undefined });
  h.rotator.setAttribute('aria-label', c.name);
  h.updateLayout();
  LIVE.add(h);
  return h;
}
/* libère les cartes dont le DOM a été remplacé */
function gcHolos(){ LIVE.forEach(h => { if (!document.body.contains(h.root)){ h._af.forEach(f => window.Ribi.afterFrame.delete(f)); h.setAuto({ enabled:false }); LIVE.delete(h); } }); }
/* fait tourner une carte sur elle-même (le « turn » de ribi-holo), sans l'agrandir */
function spin(h, from = 0){
  if (!h) return;
  h.springRotateDelta.set({ x:from, y:0 }, { hard:true });
  const t = h.beginTurn();
  h.springRotateDelta.set({ x:from + 360, y:0 }).then(() => { h.endTurn(t); h.springRotateDelta.set({ x:0, y:0 }, { hard:true }); });
  h.settle(1200);
}
const zoomOn = on => { $('#screen').classList.toggle('is-zoomed', on); };

/* ---------------- accueil (Figma « Mobile Design - 45 ») ---------------- */
const PITCH = 198.5, SLIDE_W = 193, SIDE = 168 / 193;
const homeList = () => {
  const q = norm(ui.q.trim()), s = S.sort;
  return S.items.map(it => ({ it, c: byId(it.id) }))
    .filter(({ c }) => !q || norm(`${c.name} ${c.set} ${c.no} ${c.lang}`).includes(q))
    .sort((a, b) => s === 'value-asc' ? a.c.price - b.c.price
                  : s === 'change' ? changePct(b.c.id) - changePct(a.c.id)
                  : s === 'recent' ? b.it.added - a.it.added
                  : s === 'name' ? a.c.name.localeCompare(b.c.name)
                  : b.c.price - a.c.price);
};
const valueSeries = days => {
  const out = [];
  for (let d = days; d >= 0; d--) out.push(S.items.reduce((s, it) => {
    if (it.added > Date.now() - d * 864e5 + 864e5) return s;
    const h = HIST[it.id]; return s + h[h.length - 1 - d] * it.qty;
  }, 0));
  return out;
};
const countSeries = days => { const out = []; for (let d = days; d >= 0; d--) out.push(S.items.filter(it => it.added <= Date.now() - d * 864e5 + 864e5).reduce((s, it) => s + it.qty, 0)); return out; };
/* courbe lissée (Catmull-Rom → Bézier), même allure que « Vector 3593 » de Figma */
function smoothPath(pts){
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++){
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
function spark(series){
  /* on échantillonne 7 points, comme le tracé Figma (bas-gauche → haut-droite sur 382 x 122,5) */
  const N = 7, s = Array.from({ length:N }, (_, i) => series[Math.round(i / (N - 1) * (series.length - 1))]);
  const mn = Math.min(...s), mx = Math.max(...s);
  const pts = s.map((v, i) => [i / (N - 1) * 382, mx === mn ? 61 : 122.5 - (v - mn) / (mx - mn) * 122.5]);
  const d = smoothPath(pts);
  return `<svg class="spark" viewBox="0 0 382 123" fill="none"><path d="${d}H382V122.5H0Z" fill="url(#gSpark)"/><path d="${d}" stroke="#E0F684" stroke-width="2"/></svg>`;
}
/* « Vector 3592 » : trait en U flou en bas du panneau */
const uStroke = (y, col, op) => `<g filter="url(#fb6)"><path d="M-20 ${y}L-9.363 ${y + 38.786}C-4.955 ${y + 54.858} 9.654 ${y + 66} 26.32 ${y + 66}H358.68C375.346 ${y + 66} 389.955 ${y + 54.858} 394.363 ${y + 38.786}L405 ${y}" stroke-width="27" stroke="${col}" stroke-opacity="${op}"/></g>`;
const panelBorder = `<svg class="pb" viewBox="0 0 390 154" preserveAspectRatio="none" fill="none"><rect x=".5287" y=".5287" width="388.943" height="152.943" rx="23.4713" stroke="url(#gBorder)" stroke-opacity=".52" stroke-width="1.05747"/></svg>`;
const panelGrey = (val, pct, sub, c, act, id) => `<button class="panel grey" data-act="${act}" ${id ? `data-id="${id}"` : ''}>
  <span class="pfill"></span>
  <svg class="pd" viewBox="0 0 390 154" fill="none">
    <g filter="url(#fb46)"><ellipse class="g0" cx="274" cy="219.664" rx="95" ry="104.664" fill="#3A7DBA"/></g>
    <g filter="url(#fb46)"><ellipse class="g1" cx="262.67" cy="278.805" rx="54.9083" ry="57.1954" fill="#69C8F0"/></g>
    <g filter="url(#fb46)"><ellipse class="g2" cx="270.949" cy="222.387" rx="48.3716" ry="107.387" fill="#69F0D3" fill-opacity=".84"/></g>
    <g filter="url(#fb63)"><ellipse class="g2" cx="562" cy="241.5" rx="98" ry="77.5" fill="#69F0D3" fill-opacity=".21"/></g>
    <g filter="url(#fb63)"><ellipse class="g2" cx="11" cy="209.5" rx="106" ry="77.5" fill="#69F0D3" fill-opacity=".21"/></g>
    ${uStroke(99, '#6F6F6F', .18)}
  </svg>
  <span class="txt"><span class="hd"><b>${val}</b>${chg(pct)}</span><span class="sub2">${sub}</span></span>
  <span class="fanw"><span class="fan f1"><img src="${c.img}" alt=""></span><span class="fan f2"><img src="${c.img}" alt=""></span><span class="fan f3"><img src="${c.img}" alt=""></span></span>
  ${panelBorder}</button>`;
const panelTeal = (val, pct, sub, series, act) => `<button class="panel teal" data-act="${act}">
  <span class="pfill"></span>
  <svg class="pd" viewBox="0 0 390 154" fill="none">${uStroke(93, '#84F5E0', .08)}</svg>
  <span class="txt"><span class="hd"><b>${val}</b>${chg(pct)}</span><span class="sub2">${sub}</span></span>
  ${spark(series)}
  ${panelBorder}</button>`;

/* calques fixes du cadre Figma : lueur sous la carte (couleurs de la carte au centre), bords sombres, reflet et lueurs turquoise */
const decoUnder = () => `<svg class="deco under" viewBox="0 0 430 932" fill="none" aria-hidden="true">
  <g id="cglow">
    <g filter="url(#fb46)"><ellipse class="g0" cx="204" cy="271.245" rx="95" ry="94.2447" fill="#3A7DBA"/></g>
    <g filter="url(#fb46)"><ellipse class="g1" cx="192.67" cy="324.498" rx="54.9083" ry="51.5018" fill="#69C8F0"/></g>
    <g filter="url(#fb46)"><ellipse class="g2" cx="200.949" cy="273.697" rx="48.3716" ry="96.6972" fill="#69F0D3" fill-opacity=".84"/></g>
  </g>
  <rect x="-1" y="25" width="71" height="402" fill="url(#gEdgeL)"/>
  <rect x="340" y="141" width="90" height="286" fill="url(#gEdgeR)"/>
</svg>`;
const decoOver = () => `<svg class="deco over" viewBox="0 0 430 932" fill="none" aria-hidden="true">
  <g filter="url(#fb30)"><rect x="493.325" y="-12" width="58.8273" height="329.751" rx="29.4136" transform="rotate(34.6165 493.325 -12)" fill="#fff" fill-opacity=".08"/></g>
  <g filter="url(#fb63)"><ellipse class="g2" cx="492" cy="281.5" rx="98" ry="77.5" fill="#69F0D3" fill-opacity=".21"/></g>
  <g filter="url(#fb63)"><ellipse class="g0" cx="-59" cy="249.5" rx="106" ry="77.5" fill="#69F0D3" fill-opacity=".21"/></g>
  <g filter="url(#fb63)"><ellipse class="g2" cx="-64" cy="433.5" rx="100" ry="63.5" fill="#69F0D3" fill-opacity=".22"/></g>
  <g filter="url(#fb63)"><ellipse class="g2" cx="-50" cy="759.5" rx="100" ry="63.5" fill="#69F0D3" fill-opacity=".07"/></g>
  <g filter="url(#fb63)"><ellipse class="g1" cx="477" cy="537.5" rx="100" ry="63.5" fill="#69CAF0" fill-opacity=".22"/></g>
  <g filter="url(#fb63)"><ellipse class="g2" cx="482" cy="429.5" rx="100" ry="63.5" fill="#69F0D3" fill-opacity=".06"/></g>
</svg>`;

V.home = () => {
  const list = homeList();
  if (!S.items.length) return `<div class="home">${decoUnder()}${decoOver()}<div class="empty" style="top:150px;left:0;right:0"><b>Ton album est vide</b>Scanne ta première carte pour voir sa valeur s'ajouter ici.<br><button class="btn w" data-act="add">${ICON.plus} Ajouter une carte</button></div></div>`;
  if (!list.length) return `<div class="home">${decoUnder()}${decoOver()}<div class="empty" style="top:150px;left:0;right:0"><b>Aucune carte</b>Rien ne correspond à « ${esc(ui.q)} ».<br><button class="btn g" data-act="clear-q">Effacer la recherche</button></div></div>`;
  const t = total(), d7 = valueSeries(7), ch7 = d7[0] ? (d7[7] - d7[0]) / d7[0] * 100 : 0;
  const ranked = S.items.map(i => byId(i.id)).sort((a, b) => b.price - a.price), top = ranked[0];
  /* l'éventail montre une carte « à plat » (comme Noctali dans Figma) */
  const fan = ranked.find(c => !c.cutout) || top;
  const cs30 = countSeries(30), n = count(), n30 = cs30[0], pv = t - paidTotal();
  return `<div class="home">
  ${decoUnder()}
  <div class="prices" id="prices"></div>
  <div class="prow r2">
    ${panelGrey(short(fan.price), changePct(fan.id), `${esc(fan.name)}, ta carte la plus chère.`, fan, 'open', fan.id)}
    ${panelTeal((pv >= 0 ? '+' : '−') + short(Math.abs(pv)), paidTotal() ? pv / paidTotal() * 100 : 0, 'Ta plus-value depuis l\'achat.', valueSeries(30), 'coll-cards')}
  </div>
  <div class="prow r1">
    ${panelGrey(short(t), ch7, 'Valeur totale de ta collection.', fan, 'coll-cards')}
    ${panelTeal(n + (n > 1 ? ' cartes' : ' carte'), n30 ? (n - n30) / n30 * 100 : 100, 'Dans ta collection, sur 30 jours.', cs30, 'coll-cards')}
  </div>
  <div class="carousel" id="car">
    <div class="track" id="track">${Array.from({ length:carTotal(list.length) }, (_, i) => list[i % list.length].c).map((c, i) => `<div class="slide" data-i="${i}" data-id="${c.id}"><div class="mount"></div></div>`).join('')}</div>
  </div>
  ${decoOver()}
  ${homeMore()}
</div>`;
};

/* ---------------- accueil : stats sous les panneaux (reprises du wireframe UX) ---------------- */
const VRANGE = { '24 h':1, '7 j':7, '30 j':30, '1 an':365, 'Tout':365 };
const COMPO = {
  set:  { l:'Sets',    key:c => c.set },
  lang: { l:'Langues', key:c => ({ FR:'Français', EN:'Anglais', JP:'Japonais' })[c.lang] || c.lang },
  rare: { l:'Rareté',  key:c => c.rarity },
};
function bigChart(series){
  const W = 350, H = 96, mn = Math.min(...series), mx = Math.max(...series), n = series.length - 1;
  const N = Math.min(series.length, 24), s = Array.from({ length:N }, (_, i) => series[Math.round(i / (N - 1) * n)]);
  const pts = s.map((v, i) => [i / (N - 1) * W, 6 + (1 - (v - mn) / ((mx - mn) || 1)) * (H - 12)]);
  const d = smoothPath(pts);
  return `<svg class="vchart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" fill="none"><defs><linearGradient id="gV" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#E0F684" stop-opacity=".3"/><stop offset="1" stop-color="#E0F684" stop-opacity="0"/></linearGradient></defs><path d="${d}V${H}H0Z" fill="url(#gV)"/><path d="${d}" stroke="#E0F684" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
const RECOS = [
  { id:'alert', i:'bell', t:'Alertes de prix', d:'Sois prévenu dès qu\'une de tes cartes bouge de plus de 5 %.', b:'Créer une alerte', act:'open-top' },
  { id:'scan',  i:'cam',  t:'Scanne ta prochaine carte', d:'Sa valeur s\'ajoute tout de suite à ta collection.', b:'Scanner', act:'scan' },
  { id:'sets',  i:'folder', t:'Complète tes sets', d:'Vois ce qu\'il te manque et combien ça coûte.', b:'Voir mes sets', act:'coll-sets' },
];
function homeMore(){
  const t = total(), inv = paidTotal(), r = ui.vrange || '7 j', days = VRANGE[r];
  const vs = r === 'Tout' ? valueSeries(365).filter(v => v > 0) : valueSeries(days);
  const d0 = vs[0] || t, dv = t - d0, dp = d0 ? dv / d0 * 100 : 0;
  const cards = S.items.map(it => ({ it, c: byId(it.id) }));
  const movers = cards.slice().sort((a, b) => Math.abs(changePct(b.c.id)) - Math.abs(changePct(a.c.id)));
  const best = cards.slice().sort((a, b) => changePct(b.c.id) - changePct(a.c.id))[0];
  const m = COMPO[ui.compo || 'set'], groups = {};
  cards.forEach(({ it, c }) => { const k = m.key(c); (groups[k] = groups[k] || { k, v:0, n:0, img:[] }); groups[k].v += c.price * it.qty; groups[k].n += it.qty; groups[k].img.push(c.img); });
  const g = Object.values(groups).sort((a, b) => b.v - a.v), gmax = g[0] ? g[0].v : 1;
  const sets = Object.entries(SETS).map(([n, tt]) => ({ n, t:tt, o:S.items.filter(i => byId(i.id).set === n).length })).filter(s => s.o).sort((a, b) => b.o / b.t - a.o / a.t);
  const near = sets[0];
  const recos = RECOS.filter(x => !S.dis[x.id]);
  return `<div class="more">
    <section class="box vbox">
      <div class="lbl">VALEUR DE TA COLLECTION</div>
      <div class="big">${money(t)}</div>
      <div class="row" style="gap:8px;margin-top:6px">${chg(dp)}<span class="s">${dv >= 0 ? '+' : '−'}${money(Math.abs(dv))} sur ${r === 'Tout' ? 'toute la période' : r}</span></div>
      ${bigChart(vs.length > 1 ? vs : [t, t])}
      <div class="seg">${Object.keys(VRANGE).map(k => `<button class="${r === k ? 'on' : ''}" data-act="vrange" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="row inv"><span class="s">Investi</span><b>${money(inv)}</b><span class="sp"></span><span class="s">Plus-value</span><b style="color:${t >= inv ? 'var(--green)' : 'var(--red)'}">${t >= inv ? '+' : '−'}${money(Math.abs(t - inv))}</b></div>
    </section>

    ${recos.length ? `<div class="shd"><b>À essayer</b><span>${recos.length} idée${recos.length > 1 ? 's' : ''}</span></div>
    <div class="hs">${recos.map(x => `<div class="box reco"><div class="row"><span class="ric">${ICON[x.i]}</span><span class="sp"></span><button class="xbtn" data-act="dismiss" data-k="${x.id}" aria-label="Masquer">${ICON.x}</button></div><b>${x.t}</b><span class="s">${x.d}</span><button class="btn g sm" data-act="${x.act}">${x.b}</button></div>`).join('')}</div>` : ''}

    <div class="shd"><b>Ce qui bouge chez toi</b><button data-act="coll-cards">Tout voir</button></div>
    <div class="hs">${movers.map(({ c }) => `<button class="mv" data-act="open" data-id="${c.id}"><span class="cimg"><img src="${c.img}" alt=""></span><span class="cn">${esc(c.name)}</span><span class="row" style="gap:6px"><span class="cp">${short(c.price)}</span>${chg(changePct(c.id))}</span></button>`).join('')}</div>

    <div class="shd"><b>Mes collections</b><button data-act="coll-sets">Tout voir</button></div>
    <div class="box list">${sets.map(s => `<button class="li" data-act="coll-sets"><span class="sthumb">${CATALOG.filter(c => c.set === s.n).slice(0, 1).map(c => `<img src="${c.img}" alt="">`).join('')}</span><span class="sp"><b>${esc(s.n)}</b><span class="bar" style="margin-top:8px"><i style="width:${Math.max(2, s.o / s.t * 100)}%"></i></span></span><span class="s" style="width:60px;text-align:right">${s.o}/${s.t}</span>${ICON.chev}</button>`).join('')}</div>

    <div class="shd"><b>Composition de ta valeur</b></div>
    <div class="seg">${Object.entries(COMPO).map(([k, o]) => `<button class="${(ui.compo || 'set') === k ? 'on' : ''}" data-act="compo" data-k="${k}">${o.l}</button>`).join('')}</div>
    <div class="stack">${g.map((x, i) => `<button class="box crow" data-act="coll-cards"><div class="row"><span class="fanmini">${x.img.slice(0, 3).map((s, j) => `<img src="${s}" alt="" style="transform:rotate(${(j - 1) * 7}deg)">`).join('')}</span><span class="sp"><b>${esc(x.k)}</b><span class="s">${x.n} carte${x.n > 1 ? 's' : ''}</span></span><span style="text-align:right"><b>${short(x.v)}</b><span class="s">${Math.round(x.v / (t || 1) * 100)} %</span></span>${ICON.chev}</div><div class="bar" style="margin-top:12px"><i style="width:${Math.max(3, x.v / gmax * 100)}%;${i ? 'background:#E0F684;opacity:.45' : 'background:#E0F684'}"></i></div></button>`).join('')}</div>

    <div class="shd"><b>Cette semaine</b></div>
    <div class="stack">
      ${best ? `<button class="box row wk" data-act="open" data-id="${best.c.id}"><span class="wimg"><img src="${best.c.img}" alt=""></span><span class="sp"><span class="lbl">CARTE DU JOUR</span><b>${esc(best.c.name)}</b><span class="s">${pctTxt(changePct(best.c.id))} en 7 jours</span></span>${ICON.chev}</button>` : ''}
      ${near ? `<button class="box row wk" data-act="coll-sets"><span class="ric">${ICON.folder}</span><span class="sp"><b>Plus que ${near.t - near.o} cartes pour finir ${esc(near.n)}</b><span class="bar" style="margin-top:8px"><i style="width:${Math.max(2, near.o / near.t * 100)}%"></i></span></span>${ICON.chev}</button>` : ''}
    </div>
  </div>`;
}

/* carrousel : glisser, molette, flèches ; la carte du centre est vivante (holo), un tap la fait tourner et l'agrandit */
/* boucle infinie : la liste est répétée (au moins 7 cartes), chaque carte se place à l'écart le plus court du centre */
const car = { pos:0, list:[], holos:[], n:0, total:0 };
const mod = (a, n) => ((a % n) + n) % n;
const carTotal = n => n < 2 ? n : n * Math.ceil(7 / n);
const carIdx = () => mod(car.pos, car.total);                 /* slide au centre */
const carCard = () => car.list[mod(car.pos, car.n)] && car.list[mod(car.pos, car.n)].c;
const slideOff = i => { const T = car.total, o = mod(i - car.pos, T); return car.n < 2 ? i - car.pos : o >= T / 2 ? o - T : o; };
function mountCarousel(){
  const el = $('#car'); if (!el) return;
  car.list = homeList(); car.holos = []; car.n = car.list.length; car.total = carTotal(car.n);
  if (car.n < 2) car.pos = 0;
  if (car.fresh !== false){ car.pos = Math.floor((car.n - 1) / 2); car.fresh = false; }
  el.querySelectorAll('.slide').forEach((s, i) => {
    const c = car.list[i % car.n].c;
    car.holos[i] = holo(s.querySelector('.mount'), c, {
      zoom:1,
      onTap: () => { const o = slideOff(i); if (o) goSlide(car.pos + o); else openDetail(c.id); return false; },
    });
  });
  layoutCarousel(false);
  bindCarouselDrag(el);
  scrollFx();
}
function layoutCarousel(anim = true, dx = 0){
  const el = $('#car'); if (!el) return;
  const W = el.clientWidth, track = $('#track');
  track.classList.toggle('drag', !anim);
  /* Figma : carte centrale à x = 102 sur 430 (légèrement à gauche du centre) */
  track.style.transform = `translateX(${W * 102 / 430 - car.pos * PITCH + dx}px)`;
  el.querySelectorAll('.slide').forEach((s, i) => {
    const o = slideOff(i), off = o + (-dx / PITCH), a = Math.min(Math.abs(off), 1);
    s.style.left = (car.pos + o) * PITCH + 'px';
    s.style.transform = `scale(${1 - (1 - SIDE) * a})`;
    s.style.opacity = 1 - .56 * a;
    s.style.visibility = Math.abs(o) > 2 ? 'hidden' : '';
    s.classList.toggle('center', o === 0);
    s.style.zIndex = 10 - Math.round(Math.abs(off));
    s.classList.toggle('side', o !== 0);
  });
  const c = carCard();
  if (c){
    const sc = $('#screen').style; c.glow.forEach((col, k) => sc.setProperty('--g' + k, col));
    renderPrices(c);
  }
}
/* défilement façon Opal : la scène du haut remonte moins vite que la page et s'efface */
function scrollFx(){
  const el = $('#car'); if (!el || ui.tab !== 'home') return;
  const y = Math.max(0, $('#view').scrollTop), p = Math.min(1, y / 280);
  car.fade = 1 - p;
  el.style.transform = `translateY(${y * .35}px) scale(${1 - p * .08})`;
  const g = $('#cglow'); if (g) g.style.opacity = 1 - p;
  const pr = $('#prices'); if (pr) pr.style.opacity = 1 - Math.min(1, y / 360) * .7;
  document.querySelectorAll('#car .slide > .mount').forEach(m => { m.style.opacity = car.fade; });
}
function renderPrices(c){
  const p = $('#prices'); if (!p) return;
  const it = S.items.find(i => i.id === c.id), h = HIST[c.id], d7 = c.price - h[h.length - 8], pv = (c.price - it.paid) * it.qty;
  p.innerHTML = `<div class="col"><div class="l">Prix</div><div class="v">${short(c.price)}</div></div>
    <div class="col"><div class="l">7 jours</div><div class="v">${d7 >= 0 ? '+' : '−'}${short(Math.abs(d7))}</div></div>
    <div class="col"><div class="l">Plus-value</div><div class="v">${pv >= 0 ? '+' : '−'}${short(Math.abs(pv))}</div></div>`;
}
function goSlide(p){
  if (car.n < 2) p = 0;
  if (p === car.pos){ layoutCarousel(); return; }
  car.pos = p; layoutCarousel(); haptic(8);
}
function bindCarouselDrag(el){
  let x0 = null, dx = 0, moved = false;
  el.addEventListener('pointerdown', e => { if ($('#screen').classList.contains('is-zoomed')) return; x0 = e.clientX; dx = 0; moved = false; });
  el.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const k = el.getBoundingClientRect().width / el.offsetWidth || 1;
    dx = (e.clientX - x0) / k;
    if (Math.abs(dx) > 6) moved = true;
    if (moved) layoutCarousel(false, dx);
  });
  const end = () => {
    if (x0 === null) return; x0 = null;
    if (moved){ const steps = Math.round(-dx / PITCH) || (Math.abs(dx) > 40 ? -Math.sign(dx) : 0); goSlide(car.pos + steps); layoutCarousel(); }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', end);
  el.addEventListener('click', e => { if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  let wheelLock = 0;
  el.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8 || Date.now() < wheelLock) return;
    e.preventDefault(); wheelLock = Date.now() + 350; goSlide(car.pos + Math.sign(e.deltaX));
  }, { passive:false });
}
function showZoomInfo(c){
  let info = $('#zoominfo');
  if (!info){
    $('#screen').insertAdjacentHTML('beforeend', `<div class="zoominfo" id="zoominfo"></div><button class="btn w zoomcta" id="zoomcta" data-act="zoom-open">Voir la fiche</button>`);
    info = $('#zoominfo');
  }
  info.innerHTML = `<b>${esc(c.name)}</b><span>${esc(c.set)} · ${c.no} · ${short(c.price)}</span>`;
  $('#zoomcta').dataset.id = c.id;
}
const closeZoom = () => { const h = car.holos[carIdx()]; if (h && h.active) h.deactivate(); else zoomOn(false); };

/* ---------------- Recherche ---------------- */
function addRecent(t){ t = (t || '').trim(); if (!t) return; S.recent = [t, ...(S.recent || []).filter(x => norm(x) !== norm(t))].slice(0, 6); save(); }
const rowCard = (c, sub) => {
  const own = S.items.some(i => i.id === c.id);
  return `<button class="li" data-act="open" data-id="${c.id}"><img src="${c.img}" alt="" class="rimg"><span class="sp"><b>${esc(c.name)}</b><span class="s" style="display:block">${sub || `${esc(c.set)} · ${c.no} · ${c.lang}`}</span>${own ? '<span class="tag">Dans ta collection</span>' : ''}</span><span class="r"><b>${short(c.price)}</b><br>${chg(changePct(c.id))}</span></button>`;
};
V.search = () => {
  const q = norm(ui.q.trim());
  if (!q){
    const rec = S.recent || [], tr = CATALOG.slice().sort((a, b) => changePct(b.id) - changePct(a.id));
    return `<div class="page"><div class="h1">Recherche</div><div class="sub">Une carte, un set, un numéro. Tape dans la barre du haut.</div>
      ${rec.length ? `<div class="shd" style="margin-top:6px"><b>Récentes</b><button data-act="clear-recent">Effacer</button></div>
        <div class="chips">${rec.map(t => `<button class="chip" data-act="recent" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="shd"><b>Ça bouge cette semaine</b></div>
      <div class="box list">${tr.map(c => rowCard(c)).join('')}</div></div>`;
  }
  const l = CATALOG.filter(c => norm(`${c.name} ${c.set} ${c.no} ${c.lang} ${c.rarity}`).includes(q));
  return `<div class="page"><div class="h1">Recherche</div><div class="sub">${l.length} résultat${l.length > 1 ? 's' : ''} pour « ${esc(ui.q.trim())} »</div>
    ${l.length ? `<div class="box list">${l.map(c => rowCard(c)).join('')}</div>`
      : `<div class="empty" style="margin:20px 0">Aucune carte trouvée.<br>Essaie un autre nom ou un numéro.</div>`}
    <div class="fine" style="margin-top:14px">Le catalogue de la démo compte ${CATALOG.length} cartes.</div></div>`;
};

/* ---------------- Marché : tendances et explications, jamais un conseil d'achat ou de vente ---------------- */
const hi30 = id => Math.max(...HIST[id].slice(-31));
const offerMin = c => { const o = SOURCES.slice().sort((a, b) => a[3] - b[3])[0]; return { src:o[0], price:c.price * o[3], note:o[4] }; };
const dayWhy = c => {
  const d7 = changePct(c.id), d30 = changePct(c.id, 30), off = (c.price / hi30(c.id) - 1) * 100;
  if (d7 >= 2) return `Elle gagne ${pctTxt(d7)} en 7 jours, après ${pctTxt(d30)} sur 30 jours.`;
  if (d7 <= -2) return `Elle recule de ${Math.abs(Math.round(d7))} % en 7 jours et se trouve ${Math.abs(Math.round(off))} % sous son plus haut des 30 derniers jours.`;
  return `Prix stable cette semaine (${pctTxt(d7)}), ${pctTxt(d30)} sur 30 jours.`;
};
V.market = () => {
  const day = CATALOG[Math.floor(Date.now() / 864e5) % CATALOG.length];
  const mov = CATALOG.slice().sort((a, b) => changePct(b.id) - changePct(a.id));
  const deals = CATALOG.filter(c => c.price / hi30(c.id) - 1 <= -.05).sort((a, b) => a.price / hi30(a.id) - b.price / hi30(b.id));
  const watched = CATALOG.filter(c => S.alerts[c.id]), wished = CATALOG.filter(c => S.wish[c.id]);
  const T = ui.trade, sum = ids => ids.reduce((t, id) => t + byId(id).price, 0), g = sum(T.give), r = sum(T.get), diff = r - g;
  const verdict = !T.give.length && !T.get.length ? 'Choisis des cartes de chaque côté.'
    : Math.abs(diff) <= 5 ? 'Échange équilibré (à ±5 € près).'
    : diff > 0 ? `Tu reçois ${money(diff)} de plus que tu ne donnes.` : `Tu donnes ${money(-diff)} de plus que tu ne reçois.`;
  const chipsFor = side => `<div class="chips" style="margin:0 0 10px">${CATALOG.map(c => `<button class="chip ${T[side].includes(c.id) ? 'on' : ''}" data-act="trade" data-side="${side}" data-id="${c.id}">${esc(c.name)}</button>`).join('')}</div>`;
  return `<div class="page"><div class="h1">Marché</div><div class="sub">Ce qui bouge, et pourquoi.</div>
    <button class="box dayc" data-act="open" data-id="${day.id}"><img src="${day.img}" alt=""><span class="sp"><span class="lbl">CARTE DU JOUR</span><b class="big2" style="display:block;font-size:20px">${esc(day.name)}</b><span class="s" style="display:block;margin:2px 0 8px">${short(day.price)} · ${pctTxt(changePct(day.id))} sur 7 j</span><span class="why" style="display:block">${dayWhy(day)}</span></span></button>

    <div class="shd"><b>Hausses et baisses</b><span>7 jours</span></div>
    <div class="box list">${mov.map(c => rowCard(c)).join('')}</div>

    <div class="shd"><b>Bonnes affaires</b></div>
    ${deals.length ? `<div class="box list">${deals.map(c => rowCard(c, `${Math.abs(Math.round((c.price / hi30(c.id) - 1) * 100))} % sous son plus haut sur 30 j`)).join('')}</div>`
      : `<div class="box"><div class="s">Aucune carte n'est nettement sous son plus haut récent pour l'instant.</div></div>`}

    <div class="shd"><b>Cartes surveillées</b></div>
    ${watched.length ? `<div class="box list">${watched.map(c => rowCard(c)).join('')}</div>`
      : `<div class="box"><div class="s">Touche la cloche sur une fiche carte pour la surveiller.</div></div>`}

    <div class="shd"><b>Ta wishlist</b></div>
    ${wished.length ? `<div class="box list">${wished.map(c => { const o = offerMin(c); return rowCard(c, `Moins cher : ${money(o.price)} sur ${o.src} · ${esc(o.note)}`); }).join('')}</div>`
      : `<div class="box"><div class="s">Touche le cœur sur une fiche carte pour l'ajouter ici. Tu verras l'annonce la moins chère.</div></div>`}

    <div class="shd"><b>Calculateur d'échange</b></div>
    <div class="box">
      <div class="lbl" style="margin-bottom:8px">TU DONNES · ${money(g)}</div>${chipsFor('give')}
      <div class="lbl" style="margin:6px 0 8px">TU REÇOIS · ${money(r)}</div>${chipsFor('get')}
      <div class="verdict ${T.give.length || T.get.length ? (Math.abs(diff) <= 5 ? 'ok' : '') : ''}">${verdict}</div>
      <div class="fine">Prix du marché pour des cartes en NM.</div>
    </div>
    <div class="fine" style="margin:18px 4px 0">On montre une tendance et son explication, jamais un conseil d'acheter ou de vendre. Données de démonstration.</div>
  </div>`;
};

/* ---------------- Profil (s'ouvre par le cercle en haut à droite) ---------------- */
V.profile = () => {
  const t = total(), pv = t - paidTotal();
  const spent = S.items.filter(i => Date.now() - i.added < 30 * 864e5).reduce((a, i) => a + i.paid * i.qty, 0);
  const finished = Object.entries(SETS).filter(([n, tot]) => S.items.filter(i => byId(i.id).set === n).length >= tot).length;
  const nb = TASKS.filter(t => S.claimed[t.id]).length;
  return `<div class="page">
    <div class="prof"><div class="av">${esc((S.name || '?')[0].toUpperCase())}</div>
      <input id="nameIn" value="${esc(S.name)}" maxlength="18" aria-label="Ton prénom"><div class="sub" style="margin:4px 0 0">Collectionneur Pokémon</div></div>
    <div class="stats" style="grid-template-columns:1fr 1fr">
      <div class="box"><div class="lbl">CARTES</div><b>${count()}</b></div>
      <div class="box"><div class="lbl">SETS FINIS</div><b>${finished}</b></div>
      <div class="box"><div class="lbl">PLUS-VALUE</div><b style="color:${pv >= 0 ? 'var(--green)' : 'var(--red)'}">${pv >= 0 ? '+' : '−'}${short(Math.abs(pv))}</b></div>
      <div class="box"><div class="lbl">DÉPENSÉ (30 J)</div><b>${short(spent)}</b></div>
    </div>
    <div class="shd" style="margin-top:22px"><b>Badges</b><span>${nb}/${TASKS.length}</span></div>
    <div class="stack">${TASKS.map(t => {
      const st = taskState(t), v = Math.min(t.val(), t.goal), p = v / t.goal * 100;
      return `<button class="task ${st}" data-act="task" data-id="${t.id}">
        <span class="ic">${st === 'done' ? ICON.check : ICON.spark}</span>
        <span class="sp"><div class="t">${t.t}</div><div class="d">${st === 'ready' ? 'Touche pour le débloquer' : t.money ? `${money(v)} / ${money(t.goal)}` : t.d}</div>
          ${st === 'todo' ? `<div class="bar"><i style="width:${p}%"></i></div>` : ''}</span>
        <span class="xp">${st === 'done' ? 'Débloqué' : st === 'ready' ? 'Prêt' : ''}</span></button>`;
    }).join('')}</div>
    <div class="shd"><b>Réglages</b></div>
    <div class="box" style="padding:4px 16px;margin-bottom:12px">
      <button class="opt" data-act="notif"><span class="ic">${ICON.bell}</span><span class="sp">Notifications de prix</span><span class="sw ${S.notif ? 'on' : ''}"></span></button>
      <button class="opt" data-act="currency"><span class="ic">${ICON.coin}</span><span class="sp">Devise</span><span class="val">${S.currency === '€' ? 'Euro (€)' : 'Dollar ($)'}</span></button>
      <button class="opt" data-act="sheet" data-sheet="game"><span class="ic">${ICON.gem}</span><span class="sp">Jeu</span><span class="val">Pokémon</span></button>
      <button class="opt" data-act="reset"><span class="ic">${ICON.reset}</span><span class="sp">Réinitialiser la démo</span></button>
    </div>
    <div class="sub" style="text-align:center;margin:18px 0 0">Prototype · prix fictifs de démonstration</div>
  </div>`;
};

function renderTab(anim = true){
  const v = $('#view');
  zoomOn(false);
  v.dataset.tab = ui.tab;
  v.innerHTML = V[ui.tab]();
  gcHolos();
  if (ui.tab === 'home') mountCarousel();
  if (anim){ v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); }
  hlTabs();
  updateRing();
  const ni = $('#nameIn');
  if (ni) ni.addEventListener('change', () => { S.name = ni.value.trim() || 'Moi'; save(); renderTab(false); });
}
function hlTabs(){
  const cur = $('#coll').classList.contains('on') ? 'coll' : ui.tab;
  document.querySelectorAll('.tab').forEach(b => {
    const on = b.dataset.tab === cur, k = b.querySelector('.ti').dataset.icon;
    b.classList.toggle('on', on);
    b.querySelector('.ti').innerHTML = k === 'home' && on ? ICON.homeOn : ICON[k];
  });
}
function goTab(t){ if (ui.tab === t){ $('#view').scrollTo({ top:0, behavior:'smooth' }); return; } ui.tab = t;
  if (ui.q){ ui.q = ''; $('#q').value = ''; } $('#view').scrollTop = 0; renderTab(); haptic(); }

/* ---------------- fiche carte (s'ouvre par-dessus, depuis le bas) ---------------- */
const CONDS = { 'NM':1, 'EX':.78, 'GD':.55, 'PSA 9':1.9, 'PSA 10':3.4 };
const RANGES = { '7J':7, '1M':30, '3M':90, '1A':365 };
const condPrice = (c, cond = ui.cond) => c.price * CONDS[cond];
function chartSVG(id){
  const k = CONDS[ui.cond], h = HIST[id].slice(-RANGES[ui.range] - 1).map(v => v * k);
  const mn = Math.min(...h), mx = Math.max(...h), W = 380, H = 140, pad = 10;
  const pts = h.map((v, i) => [i / (h.length - 1) * W, pad + (1 - (v - mn) / ((mx - mn) || 1)) * (H - pad * 2)]);
  const up = h[h.length-1] >= h[0], col = up ? '#82E877' : '#FF6B6B';
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  return { h, pts, svg:`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".25"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${d}L${W} ${H}L0 ${H}Z" fill="url(#cg)"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <line id="cx" x1="0" x2="0" y1="0" y2="${H}" stroke="#444" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" opacity="0"/>
    <circle id="cd" r="4" fill="${col}" opacity="0"/></svg>` };
}
/* score de potentiel : tendance 90 j, rareté, ancienneté du set (indicateur, pas un conseil) */
function potential(c){
  const t90 = changePct(c.id, 90), rare = /spéciale|full art|rrr/i.test(c.rarity) ? 1 : 0;
  const score = Math.max(5, Math.min(98, Math.round(50 + t90 * 1.2 + rare * 18)));
  return { score, why:[
    t90 >= 0 ? `Tendance 90 j en hausse (${pctTxt(t90)})` : `Tendance 90 j en baisse (${pctTxt(t90)})`,
    rare ? `Rareté élevée (${c.rarity})` : `Rareté courante (${c.rarity})`,
    c.lang === 'JP' ? 'Version japonaise : marché plus étroit' : 'Set encore en boutique',
  ]};
}
const SOURCES = [['Cardmarket','NM','Vendeur pro · 4,9 ★',1.0,'+ envoi 1,50 €'],['Vinted','NM','Particulier · protection acheteur',.93,'+ envoi 4,50 €'],['Leboncoin','NM','Lyon · remise en main propre',.9,'sans frais'],['eBay','EX','Enchère · fin dans 2 j',.8,'+ envoi 3,90 €'],['Vinted','EX','Particulier · protection acheteur',.78,'+ envoi 4,50 €']];
function detailHTML(id){
  const c = byId(id), it = S.items.find(i => i.id === id), owned = !!it;
  const days = RANGES[ui.range], ch = chartSVG(id), p = condPrice(c), pot = potential(c);
  const offers = SOURCES.filter(x => ui.src === 'Tous' || x[0] === ui.src).slice().sort((a, b) => a[3] - b[3]);
  const h = HIST[id], sales = [3, 6, 9].map((d, i) => [new Date(Date.now() - d * 864e5).toLocaleDateString('fr-FR', { day:'numeric', month:'short' }), i === 2 ? 'EX' : 'NM', h[h.length - 1 - d] * (i === 2 ? .78 : 1)]);
  return { ch, html:`
    <div class="nav"><button class="rb" data-act="close-detail" aria-label="Fermer">${ICON.down}</button>
      <span class="row" style="gap:8px"><button class="rb ${S.wish[id] ? 'on' : ''}" data-act="wish" aria-label="Wishlist">${ICON.heart}</button>
      <button class="rb ${S.alerts[id] ? 'on' : ''}" data-act="alert" aria-label="Alerte de prix">${ICON.bell}</button></span></div>
    <div class="hero"><div class="glow"><i style="background:${c.glow[0]}"></i><i style="background:${c.glow[1]}"></i><i style="background:${c.glow[2]}"></i></div>
      <div class="mount" id="dMount"></div></div>
    <div class="detail">
      <div class="nm">${esc(c.name)}</div><div class="st">${esc(c.set)} · ${c.no} · ${esc(c.rarity)} · ${c.lang}</div>
      <div class="pr"><span class="price" id="dPrice">${money(p)}</span>${chg(changePct(id, days))}</div>
      <div class="seg">${Object.keys(CONDS).map(k => `<button class="${ui.cond === k ? 'on' : ''}" data-act="cond" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="chart" id="chart">${ch.svg}<div class="tip" id="tip"></div></div>
      <div class="ranges">${Object.keys(RANGES).map(r => `<button class="${ui.range === r ? 'on' : ''}" data-act="range" data-r="${r}">${r}</button>`).join('')}</div>

      <div class="box dsec"><div class="row"><div class="sp"><div class="lbl">SCORE DE POTENTIEL</div><div class="big2">${pot.score} <span>/ 100</span></div></div>${ICON.spark}</div>
        <div class="bar" style="margin:10px 0 12px"><i style="width:${pot.score}%"></i></div>
        ${pot.why.map(t => `<div class="why">${esc(t)}</div>`).join('')}
        <div class="fine">Indicateur, pas un conseil d'investissement.</div></div>

      ${S.grade && S.grade[id] ? `<div class="box dsec"><div class="lbl">GRADE LAB</div><div class="big2">PSA ${S.grade[id].lo} – ${S.grade[id].hi} <span>confiance ${S.grade[id].conf.toLowerCase()}</span></div>
        <div class="why">${S.grade[id].gain >= 0 ? `Gain attendu après frais : +${money(S.grade[id].gain)}` : `Gain attendu après frais : −${money(Math.abs(S.grade[id].gain))}`}</div><div class="fine">Estimation, pas un conseil d'investissement.</div></div>` : ''}
      <div class="shd"><b>Acheter cette carte</b><span>${SOURCES.length} annonces</span></div>
      <div class="chips">${['Tous','Vinted','Leboncoin','Cardmarket','eBay'].map(k => `<button class="chip ${ui.src === k ? 'on' : ''}" data-act="src" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="box list">${offers.map(x => `<div class="li"><span class="src">${x[0]}</span><span class="sp"><span class="row" style="gap:6px"><b>${x[1]}</b>${x[3] < .95 ? `<span class="tag">−${Math.round((1 - x[3]) * 100)} %</span>` : ''}</span><span class="s">${x[2]}</span></span><span class="r"><b>${money(c.price * x[3])}</b><span class="s">${x[4]}</span></span></div>`).join('')}</div>
      <div class="fine" style="margin:8px 4px 20px">Tu achètes sur la plateforme de l'annonce. On affiche l'écart avec le prix du marché.</div>

      <div class="shd"><b>Ventes récentes</b></div>
      <div class="box list">${sales.map(r => `<div class="li"><span class="s" style="width:64px">${r[0]}</span><span class="sp">${r[1]}</span><b>${money(r[2])}</b></div>`).join('')}</div>

      <div class="shd"><b>Dans ta collection</b></div>
      ${owned ? `<div class="kv">
        <div class="box"><div class="lbl">PRIX D'ACHAT</div><b>${money(it.paid)}</b></div>
        <div class="box"><div class="lbl">QUANTITÉ</div><div class="row" style="margin-top:4px"><button class="step" data-act="qty" data-d="-1">−</button><b style="margin:0;min-width:18px;text-align:center">${it.qty}</b><button class="step" data-act="qty" data-d="1">+</button></div></div>
      </div>
      <div class="box" style="margin-bottom:12px"><div class="row"><div class="sp"><div class="lbl">PLUS-VALUE</div><b style="font-size:20px;color:${c.price >= it.paid ? 'var(--green)' : 'var(--red)'}">${c.price >= it.paid ? '+' : '−'}${money(Math.abs(c.price - it.paid) * it.qty)}</b></div><div class="lbl">${pctTxt((c.price - it.paid) / it.paid * 100)} depuis l'achat</div></div></div>
      <button class="btn r full" data-act="remove">${ICON.trash} Retirer de la collection</button>`
      : `<div class="box" style="margin-bottom:12px"><div class="s">Tu n'as pas encore cette carte.</div></div>
      <button class="btn w full" data-act="add-card" data-id="${id}">${ICON.plus} Ajouter à ma collection</button>`}
    </div>` };
}
function openDetail(id, fresh = true){
  const c = byId(id); if (!c) return;
  if (fresh){ ui.cond = 'NM'; ui.src = 'Tous'; S.stats.views++; save(); }
  ui.detail = id;
  const p = $('#push'), y = p.scrollTop, { ch, html } = detailHTML(id);
  p.innerHTML = html;
  p.classList.add('on');
  if (!fresh) p.scrollTop = y;
  bindChart(ch); gcHolos();
  const dh = holo($('#dMount'), c, { zoom:1, noMove:true, onTap: h => { spin(h); haptic(15); return false; } });
  if (dh) dh.setAuto({ enabled:true, amp:9, freq:.3 });
}
function bindChart({ h, pts }){
  const el = $('#chart'), tip = $('#tip'), cx = el.querySelector('#cx'), cd = el.querySelector('#cd');
  const move = e => {
    const r = el.getBoundingClientRect(), x = Math.max(0, Math.min(1, ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width));
    const i = Math.round(x * (h.length - 1)), [px, py] = pts[i];
    cx.setAttribute('x1', px); cx.setAttribute('x2', px); cx.setAttribute('opacity', 1);
    cd.setAttribute('cx', px); cd.setAttribute('cy', py); cd.setAttribute('opacity', 1);
    const d = new Date(Date.now() - (h.length - 1 - i) * 864e5);
    tip.textContent = `${money(h[i])} · ${d.toLocaleDateString('fr-FR', { day:'numeric', month:'short' })}`;
    tip.style.left = Math.max(50, Math.min(r.width - 50, x * r.width)) + 'px'; tip.style.opacity = 1;
    $('#dPrice').textContent = money(h[i]);
  };
  const out = () => { tip.style.opacity = 0; cx.setAttribute('opacity', 0); cd.setAttribute('opacity', 0); $('#dPrice').textContent = money(condPrice(byId(ui.detail))); };
  el.addEventListener('pointermove', move); el.addEventListener('touchmove', move, { passive:true });
  el.addEventListener('pointerleave', out); el.addEventListener('touchend', out);
}
/* à la fermeture, on rafraîchit l'écran du dessous (collection ou onglet) sans le remonter */
function refreshUnder(){
  if ($('#coll').classList.contains('on')) renderColl(false);
  else { const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; }
}
function closeDetail(){ $('#push').classList.remove('on'); ui.detail = null; refreshUnder(); setTimeout(() => { if (!ui.detail){ $('#push').innerHTML = ''; gcHolos(); } }, 450); }

/* ---------------- écran Collection (wireframe : Cartes, Collections, Dossiers, Boosters) ---------------- */
const SETS = { 'Évolutions Prismatiques':180, 'Starter Set VMAX (JP)':21, 'Phantasmal Flames':130 };
const FOLDERS = [
  { id:'all',  n:'Classeur principal', f:() => true },
  { id:'grails', n:'Grails', f:c => c.price >= 100, smart:'Valeur ≥ 100 €' },
  { id:'jp', n:'Japonaises', f:c => c.lang === 'JP', smart:'Langue = JP' },
  { id:'sell', n:'À vendre', f:(c, it) => it.qty > 1, smart:'Doublons' },
];
const PACKS = [['Booster Évolutions Prismatiques', 6, 8.1], ['Booster 151', 6, 9.4], ['Booster Destinées de Paldea', 5, 5.2], ['ETB Évolutions Prismatiques', 55, 62]];
const collItems = () => {
  const fo = FOLDERS.find(f => f.id === ui.folder) || FOLDERS[0];
  return S.items.map(it => ({ it, c: byId(it.id) })).filter(({ it, c }) => fo.f(c, it)).sort((a, b) => b.c.price * b.it.qty - a.c.price * a.it.qty);
};
function collHTML(){
  const seg = ui.cseg || 'cards';
  let body = '';
  if (seg === 'cards'){
    const l = collItems(), fo = FOLDERS.find(f => f.id === ui.folder);
    body = `${fo && fo.id !== 'all' ? `<div class="chips" style="margin-bottom:12px"><span class="chip on">${esc(fo.n)}</span><button class="chip" data-act="folder" data-k="all">Tout voir ${ICON.x}</button></div>` : ''}
      <div class="ctl"><span>${l.reduce((s, x) => s + x.it.qty, 0)} cartes</span><span class="sp"></span><b>${money(l.reduce((s, x) => s + x.c.price * x.it.qty, 0))}</b></div>
      ${l.length ? `<div class="cgrid">${l.map(({ it, c }) => `<button class="ccell" data-act="open" data-id="${c.id}"><span class="cimg"><img src="${c.img}" alt="">${it.qty > 1 ? `<span class="qty">×${it.qty}</span>` : ''}</span><span class="cn">${esc(c.name)}</span><span class="row" style="gap:6px"><span class="cp">${short(c.price)}</span><span class="cc ${changePct(c.id) < 0 ? 'down' : ''}">${pctTxt(changePct(c.id))}</span></span></button>`).join('')}</div>`
        : `<div class="empty" style="margin:20px 0">Aucune carte dans ce dossier.</div>`}`;
  } else if (seg === 'sets'){
    const rows = Object.entries(SETS).map(([n, t]) => { const mine = S.items.filter(i => byId(i.id).set === n); return { n, t, o: mine.length, cs: CATALOG.filter(c => c.set === n) }; }).sort((a, b) => b.o / b.t - a.o / a.t);
    body = rows.map(r => `<div class="box setrow"><div class="row"><span class="sthumb">${r.cs.slice(0, 1).map(c => `<img src="${c.img}" alt="">`).join('')}</span><span class="sp"><b>${esc(r.n)}</b><span class="s">${r.o} / ${r.t} cartes · ${Math.round(r.o / r.t * 100)} %</span></span></div>
      <div class="bar" style="margin:12px 0 8px"><i style="width:${Math.max(1.5, r.o / r.t * 100)}%"></i></div>
      <div class="s">Il te faudrait environ ${money((r.t - r.o) * 13.8)} pour le finir</div>
      <div class="setcards">${r.cs.map(c => { const own = S.items.some(i => i.id === c.id); return `<button class="${own ? '' : 'miss'}" data-act="open" data-id="${c.id}"><img src="${c.img}" alt=""><span>${own ? 'Possédée' : 'Manquante'}</span></button>`; }).join('')}</div></div>`).join('');
  } else if (seg === 'folders'){
    body = `<div class="fgrid">${FOLDERS.map(f => { const l = S.items.filter(it => f.f(byId(it.id), it)); const v = l.reduce((s, it) => s + byId(it.id).price * it.qty, 0);
      return `<button class="fold" data-act="folder" data-k="${f.id}"><span class="fcards">${l.slice(0, 3).map(it => `<img src="${byId(it.id).img}" alt="">`).join('')}</span><span class="ffront">${f.smart ? ICON.link : ICON.folder}</span><b>${esc(f.n)} <span>${l.length}</span></b><span class="s">${f.smart ? 'Intelligent · ' : ''}${short(v)}</span></button>`; }).join('')}</div>
      <div class="fine" style="margin-top:14px">Les dossiers intelligents se remplissent tout seuls avec leur règle.</div>`;
  } else {
    const paid = PACKS.reduce((s, p, i) => s + (S.packs[i] || 0) * p[1], 0), got = PACKS.reduce((s, p, i) => s + (S.packs[i] || 0) * p[2] * 1.35, 0);
    body = `<div class="box" style="margin-bottom:12px"><div class="row"><div class="sp"><div class="lbl">OUVERTS</div><div class="big2">${PACKS.reduce((s, p, i) => s + (S.packs[i] || 0), 0)} <span>boosters</span></div></div><div style="text-align:right"><div class="lbl">PAYÉ / TIRÉ</div><b>${short(paid)} / ${short(got)}</b></div></div></div>
      <div class="box list">${PACKS.map((p, i) => `<div class="li"><span class="sp"><b>${p[0]}</b><span class="s">Valeur moyenne tirée : ${money(p[2])}</span></span><span class="row" style="gap:8px"><button class="step" data-act="pack" data-i="${i}" data-d="-1">−</button><b style="min-width:18px;text-align:center">${S.packs[i] || 0}</b><button class="step" data-act="pack" data-i="${i}" data-d="1">+</button></span></div>`).join('')}</div>
      <div class="fine" style="margin-top:10px">Note ce que tu ouvres : l'app calcule si tes boosters ont été rentables.</div>`;
  }
  return `<div class="nav"><button class="rb" data-act="close-coll" aria-label="Retour">${ICON.back}</button><span class="ttl">Collection</span><button class="rb" data-act="add" aria-label="Ajouter">${ICON.plus}</button></div>
    <div class="page">
      <div class="csum"><span class="big2">${short(total())}</span><span class="s">${count()} cartes · ${S.items.length} différentes</span></div>
      <div class="seg">${[['cards','Cartes'],['sets','Collections'],['folders','Dossiers'],['packs','Boosters']].map(([k, t]) => `<button class="${seg === k ? 'on' : ''}" data-act="cseg" data-k="${k}">${t}</button>`).join('')}</div>
      ${body}
    </div>`;
}
function renderColl(reset){ const el = $('#coll'), y = el.scrollTop; el.innerHTML = collHTML(); if (!reset) el.scrollTop = y; }
function openColl(seg = 'cards', folder = 'all'){ ui.cseg = seg; ui.folder = folder; renderColl(true); $('#coll').classList.add('on'); $('#coll').scrollTop = 0; hlTabs(); haptic(); }
function closeColl(){ $('#coll').classList.remove('on'); const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; }

/* ---------------- feuilles du bas ---------------- */
const SORTS = { 'value-desc':'Valeur (décroissante)', 'value-asc':'Valeur (croissante)', change:'Variation 7 jours', recent:'Ajout récent', name:'Nom (A → Z)' };
const SHEETS = {
  sort: () => `<h3>Trier</h3><div class="sub">Ordre des cartes sur l'accueil</div>
    ${Object.entries(SORTS).map(([k, l]) => `<button class="choice ${S.sort === k ? 'on' : ''}" data-act="sort" data-k="${k}">${l}<span class="ck">${S.sort === k ? ICON.check : ''}</span></button>`).join('')}`,
  game: () => `<h3>Jeu</h3><div class="sub">Choisis l'univers de ta collection</div>
    <button class="choice on" data-act="close-sheet"><span class="gi"><img src="assets/game-pokemon.png" alt=""></span>Pokémon<span class="ck">${ICON.check}</span></button>
    <button class="choice" disabled><span class="gi">OP</span>One Piece<span class="val" style="margin-left:auto;color:#666;font-size:13px">Bientôt</span></button>
    <button class="choice" disabled><span class="gi">LO</span>Lorcana<span class="val" style="margin-left:auto;color:#666;font-size:13px">Bientôt</span></button>
    <div class="sub" style="margin-top:14px">Le cercle en haut à droite ouvre ton profil. L'anneau montre tes badges : ${TASKS.filter(t => S.claimed[t.id]).length}/${TASKS.length}.</div>`,
  add: () => `<h3>Ajouter une carte</h3><div class="sub">Scanne-la ou cherche-la dans le catalogue</div>
    <div class="big-choice">
      <button data-act="scan"><span class="ic">${ICON.cam}</span><span><b>Scanner</b><br><span>Avec l'appareil photo</span></span></button>
      <button data-act="sheet" data-sheet="catalog"><span class="ic">${ICON.search}</span><span><b>Rechercher</b><br><span>Par nom, set ou numéro</span></span></button>
    </div>`,
  catalog: () => `<h3>Catalogue</h3>
    <label class="field">${ICON.search}<input id="catQ" placeholder="Nom, set, numéro…" autocomplete="off"></label>
    <div id="catList">${catalogList('')}</div>`,
};
function catalogList(q){
  q = norm(q);
  const l = CATALOG.filter(c => !q || norm(`${c.name} ${c.set} ${c.no}`).includes(q));
  return l.length ? l.map(c => `<button class="cat" data-act="add-card" data-id="${c.id}"><img src="${c.img}" alt=""><span class="sp"><div style="font-weight:600">${esc(c.name)}</div><div class="sub" style="margin:2px 0 0;font-size:13px">${esc(c.set)} · ${c.no}</div></span><span style="font-weight:600;margin-right:6px">${money(c.price)}</span><span class="add">${ICON.plus}</span></button>`).join('')
    : `<div class="sub" style="text-align:center;margin:20px 0">Aucune carte trouvée</div>`;
}
function openSheet(k){
  $('#sheetPanel').innerHTML = SHEETS[k]();
  $('#sheet').classList.add('on');
  const cq = $('#catQ');
  if (cq) cq.addEventListener('input', () => $('#catList').innerHTML = catalogList(cq.value));
}
const closeSheet = () => $('#sheet').classList.remove('on');

/* ---------------- ajout / scan ---------------- */
function addCard(id, via){
  const c = byId(id), it = S.items.find(i => i.id === id);
  if (it) it.qty++; else S.items.push({ id, qty:1, paid:c.price, added:Date.now(), cond:'NM' });
  S.stats.adds++; if (via === 'scan') S.stats.scans++;
  save(); haptic(30);
  toast(`+${money(c.price)} ajoutés à ta collection`);
  ui.tab = 'home'; ui.q = ''; $('#q').value = '';
  renderTab(); $('#view').scrollTo({ top:0 });
}
let stream = null, scanPick = null, labPick = null;
const SMSG = { scan:['Place ta carte dans le cadre'], lab:['Grade Lab · 1/2 : photographie le recto', 'Grade Lab · 2/2 : photographie le verso'] };
async function openScan(mode = 'scan'){
  closeSheet();
  ui.smode = mode; ui.labStep = 0;
  const sc = $('#scan');
  sc.className = 'scan on';
  sc.innerHTML = `<div class="fake"></div><video playsinline muted autoplay></video>
    <div class="sbar"><button class="rb" data-act="close-scan" aria-label="Fermer">${ICON.x}</button>
      <div class="mseg" id="mseg"><button data-act="smode" data-k="scan">Scanner</button><button data-act="smode" data-k="lab">Grade Lab</button></div><span style="width:40px"></span></div>
    <div class="frame"><i></i><i></i><i></i><i></i><div class="laser"></div></div>
    <div class="msg" id="scanMsg"></div>
    <button class="shutter" data-act="shoot" aria-label="Photographier"></button>
    <button class="demo" data-act="shoot">Carte démo</button>
    <div class="reveal" id="reveal"></div>`;
  setSMode(mode);
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:'environment' }, audio:false });
    const v = sc.querySelector('video'); if (v) v.srcObject = stream;
  } catch { const m = $('#scanMsg'); if (m) m.textContent = 'Caméra indisponible : utilise la carte démo'; }
}
function setSMode(k){
  ui.smode = k; ui.labStep = 0;
  document.querySelectorAll('#mseg button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  const r = $('#reveal'); if (r){ r.classList.remove('on'); r.classList.remove('lab'); }
  const m = $('#scanMsg'); if (m) m.textContent = SMSG[k][0];
}
function stopStream(){ if (stream){ stream.getTracks().forEach(t => t.stop()); stream = null; } }
function closeScan(){ stopStream(); $('#scan').className = 'scan'; setTimeout(() => { if (!$('#scan').classList.contains('on')) $('#scan').innerHTML = ''; }, 350); }

/* Grade Lab : estimation simulée à partir de la carte (pas d'analyse d'image dans ce prototype) */
const GRADE_MULT = { 6:.8, 7:1.1, 8:1.4, 9:1.9, 10:3.4 };
const GRADE_FEE = 40;
const DEFECTS = {
  Centrage:['Centrage 55/45, à peine décalé', 'Centrage 62/38, décalé vers la gauche'],
  Coins:['Coin haut droit très légèrement émoussé', 'Deux coins émoussés, en bas'],
  Bords:['Petit blanchiment sur le bord du bas', 'Blanchiment visible sur deux bords'],
  Surface:['Fines rayures visibles à la lumière rasante', 'Rayures et une marque d\'impression'],
};
function gradeCalc(c){
  const r = rng(c.seed * 31 + 5), base = 7.6 + r() * 1.9;
  const sub = ['Centrage', 'Coins', 'Bords', 'Surface'].map(n => { const v = Math.max(6, Math.min(10, Math.round((base + (r() - .5) * 1.4) * 2) / 2)); return { n, v, d: v >= 9.5 ? 'Aucun défaut visible' : DEFECTS[n][v >= 8.5 ? 0 : 1] }; });
  const avg = sub.reduce((t, x) => t + x.v, 0) / 4, lo = Math.max(6, Math.floor(avg - .5)), hi = Math.min(10, lo + 1);
  const spread = Math.max(...sub.map(x => x.v)) - Math.min(...sub.map(x => x.v));
  const expected = c.price * (GRADE_MULT[lo] + GRADE_MULT[hi]) / 2, gain = expected - c.price - GRADE_FEE;
  return { c, sub, lo, hi, conf: spread <= 1 ? 'Bonne' : 'Moyenne', expected, gain };
}
function labShoot(){
  const sc = $('#scan'); sc.classList.add('busy'); haptic(15);
  if (ui.labStep === 0){
    $('#scanMsg').textContent = 'Recto enregistré…';
    setTimeout(() => { sc.classList.remove('busy'); ui.labStep = 1; $('#scanMsg').textContent = SMSG.lab[1]; }, 800);
    return;
  }
  $('#scanMsg').textContent = 'La carte entre dans le slab…';
  const pool = S.items.length ? S.items.map(i => byId(i.id)) : CATALOG;
  labPick = gradeCalc(pool[Math.floor(Math.random() * pool.length)]);
  setTimeout(() => {
    sc.classList.remove('busy'); $('#scanMsg').textContent = '';
    const g = labPick, c = g.c, r = $('#reveal');
    r.classList.add('lab');
    r.innerHTML = `<div class="labtop"><div class="slab"><img src="${c.img}" alt=""></div>
        <div><div class="lbl">NOTE ESTIMÉE</div><div class="big2">PSA ${g.lo} – ${g.hi}</div><div class="s">Confiance : ${g.conf}</div></div></div>
      <div class="labsub">${g.sub.map((x, i) => `<div class="lrow" style="--i:${i}"><span class="sp"><b>${x.n}</b><span class="s" style="display:block">${esc(x.d)}</span></span><b class="nt">${x.v.toFixed(1)}</b></div>`).join('')}</div>
      <div class="labeur lrow" style="--i:4">
        <div class="calc"><span>Valeur brute (NM)</span><b>${money(c.price)}</b></div>
        <div class="calc"><span>Valeur attendue gradée</span><b>${money(g.expected)}</b></div>
        <div class="calc"><span>Frais estimés (grading + envoi)</span><b>−${money(GRADE_FEE)}</b></div>
        <div class="calc tot"><span>Gain attendu</span><b style="color:${g.gain >= 0 ? 'var(--green)' : 'var(--red)'}">${g.gain >= 0 ? '+' : '−'}${money(Math.abs(g.gain))}</b></div>
      </div>
      <div class="fine lrow" style="--i:5">Estimation faite à partir des photos : un vrai grader peut noter autrement. Pas un conseil d'investissement.</div>
      <div class="acts"><button class="btn g" data-act="rescan">Fermer</button><button class="btn w" data-act="lab-save">Enregistrer sur la fiche</button></div>`;
    r.classList.add('on'); haptic([20, 40, 60]);
  }, 2200);
}
function shoot(){
  const sc = $('#scan'); if (sc.classList.contains('busy')) return;
  if (ui.smode === 'lab') return labShoot();
  sc.classList.add('busy'); $('#scanMsg').textContent = 'Analyse en cours…'; haptic(15);
  // pas de vraie reconnaissance dans ce prototype : on tire une carte du catalogue, en priorité une que tu n'as pas
  const missing = CATALOG.filter(c => !S.items.some(i => i.id === c.id));
  const pool = missing.length ? missing : CATALOG;
  scanPick = pool[Math.floor(Math.random() * pool.length)];
  setTimeout(() => {
    sc.classList.remove('busy'); $('#scanMsg').textContent = '';
    const c = scanPick, r = $('#reveal');
    r.classList.remove('lab');
    r.innerHTML = `<div class="mount" id="rMount"></div>
      <div class="gain"><b>+${money(c.price)}</b>${esc(c.name)} · ${esc(c.set)}</div>
      <div class="acts"><button class="btn g" data-act="rescan">Rescanner</button><button class="btn w" data-act="keep">Ajouter</button></div>`;
    r.classList.add('on'); haptic([20, 40, 60]);
    const rh = holo($('#rMount'), c, { zoom:1, noMove:true, onTap: h => { spin(h); return false; } });
    if (rh){ setTimeout(() => spin(rh, 180), 60); setTimeout(() => rh.setAuto({ enabled:true, amp:11, freq:.4 }), 1800); }
  }, 1400);
}

/* ---------------- événements ---------------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act;
  switch (a){
    case 'tab': closeSheet(); if (ui.detail){ $('#push').classList.remove('on'); ui.detail = null; }
      if (b.dataset.tab === 'coll'){ if ($('#coll').classList.contains('on')) $('#coll').scrollTo({ top:0, behavior:'smooth' }); else openColl('cards'); break; }
      $('#coll').classList.remove('on'); goTab(b.dataset.tab); hlTabs(); break;
    case 'recent': ui.q = b.dataset.t; $('#q').value = ui.q; renderTab(false); break;
    case 'clear-recent': S.recent = []; save(); renderTab(false); break;
    case 'trade': { const l = ui.trade[b.dataset.side], id = b.dataset.id, i = l.indexOf(id); if (i < 0) l.push(id); else l.splice(i, 1); const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; } break;
    case 'smode': setSMode(b.dataset.k); break;
    case 'lab-save': { const g = labPick && S.grade; if (g){ g[labPick.c.id] = { lo:labPick.lo, hi:labPick.hi, conf:labPick.conf, gain:labPick.gain, at:Date.now() }; save(); toast('Enregistré sur la fiche de la carte'); b.disabled = true; b.textContent = 'Enregistré'; } } break;
    case 'coll-cards': openColl('cards'); break;
    case 'coll-sets': openColl('sets'); break;
    case 'close-coll': closeColl(); break;
    case 'cseg': ui.cseg = b.dataset.k; renderColl(true); break;
    case 'folder': ui.folder = b.dataset.k; ui.cseg = 'cards'; renderColl(true); break;
    case 'pack': { const i = b.dataset.i; S.packs[i] = Math.max(0, (S.packs[i] || 0) + +b.dataset.d); save(); renderColl(false); } break;
    case 'vrange': ui.vrange = b.dataset.k; { const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; } break;
    case 'compo': ui.compo = b.dataset.k; { const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; } break;
    case 'dismiss': S.dis[b.dataset.k] = 1; save(); { const y = $('#view').scrollTop; renderTab(false); $('#view').scrollTop = y; } break;
    case 'open-top': { const t = S.items.map(i => byId(i.id)).sort((x, y) => y.price - x.price)[0]; if (t) openDetail(t.id); } break;
    case 'cond': ui.cond = b.dataset.k; openDetail(ui.detail, false); break;
    case 'src': ui.src = b.dataset.k; openDetail(ui.detail, false); break;
    case 'wish': S.wish[ui.detail] = !S.wish[ui.detail]; save(); b.classList.toggle('on', S.wish[ui.detail]); toast(S.wish[ui.detail] ? 'Ajoutée à ta wishlist' : 'Retirée de ta wishlist'); break;
    case 'add': openSheet('add'); haptic(); break;
    case 'sheet': openSheet(b.dataset.sheet); break;
    case 'close-sheet': closeSheet(); break;
    case 'sort': S.sort = b.dataset.k; save(); closeSheet(); if (ui.tab !== 'home') ui.tab = 'home'; renderTab(); break;
    case 'open': if (ui.tab === 'search' && ui.q) addRecent(ui.q); openDetail(b.dataset.id); break;
    case 'zoom-open': { const id = b.dataset.id; closeZoom(); setTimeout(() => openDetail(id), 250); } break;
    case 'close-detail': closeDetail(); break;
    case 'range': ui.range = b.dataset.r; openDetail(ui.detail, false); break;
    case 'alert': S.alerts[ui.detail] = !S.alerts[ui.detail]; save(); b.classList.toggle('on', S.alerts[ui.detail]);
      toast(S.alerts[ui.detail] ? 'Alerte créée : ±5 % sur cette carte' : 'Alerte supprimée'); break;
    case 'qty': { const it = S.items.find(i => i.id === ui.detail); it.qty = Math.max(1, it.qty + +b.dataset.d); save(); openDetail(ui.detail, false); } break;
    case 'remove': if (confirm('Retirer cette carte de ta collection ?')){ S.items = S.items.filter(i => i.id !== ui.detail); save(); closeDetail(); toast('Carte retirée'); } break;
    case 'clear-q': ui.q = ''; $('#q').value = ''; renderTab(false); break;
    case 'task': { const t = TASKS.find(x => x.id === b.dataset.id), st = taskState(t);
      if (st === 'ready'){ S.claimed[t.id] = 1; save(); haptic(25); toast('Badge débloqué'); renderTab(false); }
      else if (st === 'todo'){ ({ scan:() => openScan(), add3:() => openScan(), view:() => goTab('home'), alert:() => goTab('home'), search:() => goTab('search'), value:() => openScan() })[t.id](); } } break;
    case 'notif': S.notif = !S.notif; save(); renderTab(false); break;
    case 'currency': S.currency = S.currency === '€' ? '$' : '€'; save(); renderTab(false); toast('Devise : ' + (S.currency === '€' ? 'euro' : 'dollar')); break;
    case 'reset': if (confirm('Remettre la démo à zéro ?')){ localStorage.removeItem(KEY); S = DEFAULT(); ui.q = ''; $('#q').value = ''; ui.tab = 'home'; renderTab(); toast('Démo réinitialisée'); } break;
    case 'scan': openScan(); break;
    case 'close-scan': closeScan(); break;
    case 'shoot': shoot(); break;
    case 'rescan': $('#reveal').classList.remove('on'); ui.labStep = 0; $('#scanMsg').textContent = SMSG[ui.smode][0]; break;
    case 'keep': { const id = scanPick.id; closeScan(); addCard(id, 'scan'); } break;
    case 'add-card': closeSheet(); if (ui.detail){ $('#push').classList.remove('on'); ui.detail = null; } $('#coll').classList.remove('on'); addCard(b.dataset.id, 'search'); break;
  }
});
$('#veil').addEventListener('click', closeZoom);
const q = $('#q');
let searched = false;
q.addEventListener('focus', () => { if (ui.tab !== 'home' && ui.tab !== 'search'){ $('#coll').classList.remove('on'); goTab('search'); } });
q.addEventListener('input', () => {
  ui.q = q.value; if (!searched && ui.q.trim()){ searched = true; S.stats.searches++; save(); }
  if (!ui.q) searched = false;
  if (ui.tab !== 'home' && ui.tab !== 'search') ui.tab = 'search';
  renderTab(false);
});
q.addEventListener('keydown', e => { if (e.key === 'Enter'){ addRecent(q.value); if (ui.tab === 'search') renderTab(false); q.blur(); } if (e.key === 'Escape'){ q.value = ''; q.dispatchEvent(new Event('input')); q.blur(); } });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#scan').classList.contains('on')) closeScan();
  else if ($('#sheet').classList.contains('on')) closeSheet();
  else if (ui.detail) closeDetail();
  else if ($('#coll').classList.contains('on')) closeColl();
});

/* masque du haut seulement quand la page a défilé */
$('#view').addEventListener('scroll', () => { $('#screen').classList.toggle('scrolled', $('#view').scrollTop > 4); requestAnimationFrame(scrollFx); }, { passive:true });

/* mode capture (?shot) : cadre à 4 px du bord, 9:41, sans animation, pour comparer au PNG Figma */
const SHOT = /shot/.test(location.search + location.hash);
if (SHOT) document.documentElement.classList.add('shot');

/* horloge de la barre d'état */
const tick = () => { if (SHOT){ $('#clock').textContent = '9:41'; return; } const d = new Date(); $('#clock').textContent = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
tick(); setInterval(tick, 15000);

/* mise à l'échelle du téléphone sur les écrans d'ordinateur trop petits */
const fit = () => { const s = Math.min(1, (innerHeight - 32) / 936, (innerWidth - 32) / 434); $('#device').style.setProperty('--fit', s); };
addEventListener('resize', fit); fit();

renderTab();
})();
