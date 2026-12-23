// ─────────────────────────────────────────────────────────────
//  Admin layer. Open the site with /#admin.
//  • On Cloudflare Pages with the /api functions + KV: edits are saved for every visitor,
//    protected by the ADMIN_PASSWORD secret.
//  • Anywhere else (local, preview): edits are saved in this browser only.
//  What you can change: every text, the crew photo, the photo frames, each mission's planet,
//  the CV file, and you can add new mission cards. Export / import everything as JSON.
// ─────────────────────────────────────────────────────────────
import { patchSVG, WORLDS, type World } from '../lib/planet';
import { emblemSVG, EMBLEMS, emblemGlow, type Emblem } from '../lib/emblems';
import { cadet, box as crewBox } from '../lib/mascots';
import { toast } from './eggs';

type Extra = { code: string; name: string; kind: string; status: string; year: string; text: string; stack: string[]; disc: string[]; world: World };
// worlds: a planet name, or 'emblem:<name>' for a custom emblem
type Content = { texts: Record<string, string>; images: Record<string, string>; worlds: Record<string, World | `emblem:${Emblem}`>; cv?: string; extra: Extra[]; v: number };

const LS = 'iu-content-v1';
const empty = (): Content => ({ texts: {}, images: {}, worlds: {}, extra: [], v: 1 });
let content: Content = empty();
let server = false; // is the Cloudflare API available and set up?
// Browser-only "preview mode" (no password) is allowed ONLY on your own computer while developing.
// On any real address the admin needs the server and the password, or it stays locked.
const LOCAL_DEV = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
type Status = { found: boolean; ready: boolean; reason?: string | null };
let status: Status = { found: false, ready: false };
let password = '';
let editing = false;

const page = () => (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
const EDITABLE = 'h1, h2, h3, p, li, dt, dd, figcaption span, .tag, .chip, .status, .card__more, .panel__more, .tl__more, .label, .dstat, .dream__org, .dream__role, .btn, .chapter span, .chapter em, .foot__col em, .foot__col span';

/* A stable key for an element: page + its position in the DOM */
function keyOf(el: Element): string {
  if ((el as HTMLElement).dataset.ekey) return (el as HTMLElement).dataset.ekey!;
  const parts: string[] = [];
  let n: Element | null = el;
  while (n && n !== document.body) {
    const parent: Element | null = n.parentElement;
    if (!parent) break;
    const same = Array.from(parent.children).filter((c) => c.tagName === n!.tagName);
    parts.unshift(`${n.tagName.toLowerCase()}${same.length > 1 ? same.indexOf(n) : ''}`);
    if ((n as HTMLElement).id) { parts[0] = `#${(n as HTMLElement).id}`; break; }
    n = parent;
  }
  const k = `${page()}:${parts.join('>')}`;
  (el as HTMLElement).dataset.ekey = k;
  return k;
}

function editableEls(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(EDITABLE)).filter((el) => {
    if (el.closest('.adm, .toast, .loader, .hud, .cursor, svg, [aria-hidden="true"]')) return false;
    if (el.closest('[data-split]') && !el.matches('[data-split]')) return false; // split headings are edited whole
    if (!el.matches('[data-split]') && el.childElementCount) return false; // leaf text only
    return (el.textContent || '').trim().length > 0;
  });
}

/* ── Apply saved content to the page ── */
function setText(el: HTMLElement, text: string) {
  if (el.matches('[data-split]')) {
    el.dataset.orig = el.dataset.orig || el.innerText;
    el.innerHTML = text.split('\n').map((t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!))).join('<br />');
    return;
  }
  el.dataset.final = text;
  if (!el.dataset.decoding) el.textContent = text;
}

export function applyContent() {
  const keyed = new Map<string, HTMLElement>();
  editableEls().forEach((el) => keyed.set(keyOf(el), el));
  for (const [k, v] of Object.entries(content.texts)) { const el = keyed.get(k); if (el) setText(el, v); }
  // images
  for (const [k, src] of Object.entries(content.images)) {
    const slot = document.querySelector<HTMLElement>(`[data-img="${k}"]`);
    if (!slot) continue;
    slot.querySelectorAll('img.adm-img').forEach((i) => i.remove());
    const img = document.createElement('img');
    img.className = 'adm-img'; img.src = src; img.alt = '';
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';
    slot.appendChild(img);
  }
  // planets
  for (const [code, w] of Object.entries(content.worlds)) {
    document.querySelectorAll<SVGSVGElement>(`[data-patch="${code}"]`).forEach((svg) => {
      const year = svg.dataset.year || '';
      const card = svg.closest<HTMLElement>('.card:not(.card--flag)');
      if (w.startsWith('emblem:')) {
        const em = w.slice(7) as Emblem;
        if (EMBLEMS.includes(em)) svg.innerHTML = emblemSVG(em, code, year);
        if (card && EMBLEMS.includes(em)) { card.classList.add('card--emblem'); card.style.setProperty('--glow', emblemGlow[em]); }
      } else {
        svg.innerHTML = patchSVG({ code, year, disc: [], world: w as World });
        if (card) { card.classList.remove('card--emblem'); card.style.removeProperty('--glow'); }
      }
    });
  }
  // CV
  if (content.cv) document.querySelectorAll<HTMLAnchorElement>('[data-cv]').forEach((a) => { a.href = content.cv!; a.setAttribute('download', 'Ihor_Utochkin_CV.pdf'); a.removeAttribute('target'); });
  // extra missions (home page grid)
  const grid = document.querySelector('[data-grid]');
  if (grid) {
    grid.querySelectorAll('[data-extra]').forEach((n) => n.remove());
    content.extra.forEach((m) => {
      const a = document.createElement('article');
      a.className = 'card'; a.dataset.extra = m.code; a.dataset.disc = m.disc.join(' ');
      a.innerHTML = `<div class="card__top"><svg class="card__patch" viewBox="0 0 120 120" aria-hidden="true">${patchSVG({ code: m.code, year: m.year, disc: m.disc, world: m.world })}</svg><div class="card__meta"><span class="status status--${m.status.replace(' ', '-').toLowerCase()}"></span><span class="label"></span></div></div><p class="label card__kind"></p><h3 class="card__t"></h3><p class="card__x"></p><div class="card__stack"></div>`;
      a.querySelector('.status')!.textContent = m.status;
      a.querySelector('.card__meta .label')!.textContent = m.year;
      a.querySelector('.card__kind')!.textContent = m.kind;
      a.querySelector('.card__t')!.textContent = m.name;
      a.querySelector('.card__x')!.textContent = m.text;
      m.stack.forEach((t) => { const s = document.createElement('span'); s.className = 'tag'; s.textContent = t; a.querySelector('.card__stack')!.appendChild(s); });
      // Scoped Astro styles need the same data-astro-cid-* attribute as the built cards.
      const tpl = grid.querySelector('.card:not([data-extra])');
      const cids = tpl ? Array.from(tpl.attributes).filter((x) => x.name.startsWith('data-astro-cid')).map((x) => x.name) : [];
      [a, ...Array.from(a.querySelectorAll('*'))].forEach((n) => cids.forEach((c) => n.setAttribute(c, '')));
      grid.appendChild(a);
    });
  }
}

/* ── Load / save ── */
function loadLocal() { try { const raw = localStorage.getItem(LS); if (raw) content = { ...empty(), ...JSON.parse(raw) }; } catch {} }
function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(content)); } catch { toast('This browser refused to store the changes (storage full or blocked).', 'Admin'); } }

async function loadStatus() {
  try {
    const r = await fetch('/api/login', { cache: 'no-store' });
    const d = r.ok && (r.headers.get('content-type') || '').includes('json') ? await r.json() : null;
    if (d && d.admin) status = { found: true, ready: !!d.ready, reason: d.reason };
  } catch { /* no server here */ }
  server = status.found && status.ready;
}

async function loadServer() {
  try {
    const r = await fetch('/api/content', { cache: 'no-store' });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return;
    const data = await r.json();
    if (data && typeof data === 'object' && data.v) { content = { ...empty(), ...data }; if (LOCAL_DEV) saveLocal(); applyContent(); }
  } catch { /* no server here */ }
}

/* Plain-language answer for a refused password */
async function refusal(r: Response | null): Promise<string> {
  if (!r) return 'Could not reach the server. Check your connection and try again.';
  let d: { reason?: string; left?: number; retry?: number } = {};
  try { d = await r.json(); } catch {}
  if (r.status === 429 || d.reason === 'locked') return `Too many wrong passwords. Admin is locked for ${Math.max(1, Math.ceil((d.retry || 900) / 60))} min.`;
  if (r.status === 401) return d.left ? `Wrong password. ${d.left} ${d.left === 1 ? 'try' : 'tries'} left before a 15-minute lock.` : 'Wrong password.';
  if (d.reason === 'no-secret') return 'Admin is locked: the ADMIN_PASSWORD secret is not set in Cloudflare.';
  if (d.reason === 'no-kv') return 'Admin is locked: the CONTENT storage (KV) is not connected in Cloudflare.';
  return `Server error ${r.status}.`;
}

async function saveServer(): Promise<boolean> {
  const r = await fetch('/api/content', { method: 'PUT', headers: { 'content-type': 'application/json', authorization: `Bearer ${password}` }, body: JSON.stringify(content) });
  if (!r.ok) { toast(`${await refusal(r)} Nothing was saved.`, 'Admin'); return false; }
  return true;
}

async function save(): Promise<boolean> {
  if (server) { const ok = await saveServer(); if (ok) toast('Saved for every visitor.', 'Admin'); return ok; }
  if (LOCAL_DEV) { saveLocal(); toast('Saved in this browser (local development).', 'Admin'); return true; }
  return false;
}

/* ── Admin UI ── */
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = '') { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

function setEditing(on: boolean) {
  editing = on;
  document.documentElement.classList.toggle('adm-editing', on);
  editableEls().forEach((e) => {
    if (on) {
      keyOf(e);
      if (e.matches('[data-split]') && e.dataset.orig === undefined) e.dataset.orig = e.innerText;
      if (e.matches('[data-split]')) e.innerText = content.texts[keyOf(e)] ?? e.dataset.orig!;
      e.contentEditable = 'true';
      e.spellcheck = true;
    } else e.removeAttribute('contenteditable');
  });
}

function onInput(ev: Event) {
  if (!editing) return;
  const t = (ev.target as HTMLElement).closest<HTMLElement>('[data-ekey]');
  if (!t) return;
  content.texts[t.dataset.ekey!] = t.matches('[data-split]') ? t.innerText.trim() : (t.textContent || '').trim();
  if (!t.matches('[data-split]')) t.dataset.final = content.texts[t.dataset.ekey!];
}

// Opens the file chooser. The input is placed in the page (hidden) because some phone browsers
// ignore a click on an input that is not in the document.
async function pickFile(accept: string): Promise<File | null> {
  return new Promise((res) => {
    const i = el('input'); i.type = 'file'; i.accept = accept;
    i.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
    document.body.appendChild(i);
    let done = false;
    const finish = (f: File | null) => { if (done) return; done = true; i.remove(); res(f); };
    i.addEventListener('change', () => finish(i.files?.[0] || null));
    i.addEventListener('cancel', () => finish(null));
    i.click();
  });
}
async function shrinkImage(f: File, max = 1400): Promise<string> {
  const url = URL.createObjectURL(f);
  const img = new Image(); img.src = url;
  try { await img.decode(); } catch { URL.revokeObjectURL(url); throw new Error('decode'); }
  const s = Math.min(1, max / Math.max(img.width, img.height));
  const c = el('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(url);
  return c.toDataURL('image/jpeg', 0.84);
}
const readAsDataURL = (f: File) => new Promise<string>((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.readAsDataURL(f); });

function panel() {
  if (document.querySelector('.adm')) return;
  const root = el('div', 'adm');
  root.innerHTML = `
    <div class="adm__bar">
      <span class="adm__mode"><i></i>${server ? 'Admin · live' : 'Admin · preview mode'}</span>
      <button data-a="edit">Edit text</button>
      <button data-a="images">Images</button>
      <button data-a="planets">Planets</button>
      <button data-a="cv">Upload CV</button>
      <button data-a="add">Add mission</button>
      <button data-a="export">Export</button>
      <button data-a="import">Import</button>
      <button data-a="reset">Reset</button>
      <button data-a="save" class="adm__save">Save</button>
      <button data-a="exit" aria-label="Close admin">✕</button>
    </div>
    <div class="adm__drawer" hidden></div>`;
  document.body.appendChild(root);
  document.documentElement.classList.add('adm-open');
  const drawer = root.querySelector<HTMLElement>('.adm__drawer')!;
  const showDrawer = (html: string) => { drawer.innerHTML = html; drawer.hidden = false; };

  root.addEventListener('click', async (e) => {
    // An image button in the Images drawer (it has data-img-pick, not data-a)
    const pick = (e.target as HTMLElement).closest<HTMLElement>('[data-img-pick]');
    if (pick) {
      const k = pick.dataset.imgPick!;
      const f = await pickFile('image/*'); if (!f) return;
      toast('Processing image…', 'Admin');
      try { content.images[k] = await shrinkImage(f); }
      catch { toast('This image format could not be read. Please use a JPG or PNG.', 'Admin'); return; }
      applyContent();
      document.querySelector(`[data-img="${k}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Image replaced. Press Save to keep it.', 'Admin');
      return;
    }
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'edit') { setEditing(!editing); (e.target as HTMLElement).classList.toggle('is-on', editing); toast(editing ? 'Click any text on the page and type. Press Save when done.' : 'Text editing off.', 'Admin'); }
    if (a === 'images') {
      const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-img]'));
      if (!slots.length) { toast('No image slots on this page. The crew photo and photo frames are on the home page.', 'Admin'); return; }
      showDrawer(`<p class="adm__h">Images on this page</p><div class="adm__list">${slots.map((s) => `<button data-img-pick="${s.dataset.img}">${s.dataset.imgLabel || s.dataset.img}</button>`).join('')}</div>`);
    }
    if (a === 'planets') {
      const patches = Array.from(document.querySelectorAll<SVGSVGElement>('[data-patch]'));
      const codes = Array.from(new Set(patches.map((p) => p.dataset.patch!)));
      if (!codes.length) { toast('No mission planets on this page.', 'Admin'); return; }
      const now = (c: string) => {
        const p = patches.find((x) => x.dataset.patch === c);
        return content.worlds[c] || (p?.dataset.emblem ? `emblem:${p.dataset.emblem}` : p?.dataset.world);
      };
      const opts = (c: string) =>
        `<optgroup label="Emblems">${EMBLEMS.map((e) => `<option value="emblem:${e}" ${now(c) === `emblem:${e}` ? 'selected' : ''}>${e} emblem</option>`).join('')}</optgroup>` +
        `<optgroup label="Planets">${WORLDS.map((w) => `<option value="${w}" ${now(c) === w ? 'selected' : ''}>${w}</option>`).join('')}</optgroup>`;
      showDrawer(`<p class="adm__h">Choose a planet or emblem for each mission</p><div class="adm__grid">${codes.map((c) => `<label>${c}<select data-world="${c}">${opts(c)}</select></label>`).join('')}</div>`);
    }
    if (a === 'cv') { const f = await pickFile('application/pdf'); if (!f) return; if (f.size > 4_000_000) { toast('Please use a PDF under 4 MB.', 'Admin'); return; } content.cv = await readAsDataURL(f); applyContent(); toast('CV attached to every "Download CV" link. Press Save.', 'Admin'); }
    if (a === 'add') {
      showDrawer(`<p class="adm__h">New mission card</p><form class="adm__form">
        <input name="name" placeholder="Name" required><input name="code" placeholder="Code (e.g. NEW-1)" required maxlength="8">
        <input name="kind" placeholder="Kind (e.g. Personal build)"><input name="year" placeholder="Year">
        <select name="status"><option>Planned</option><option>In flight</option><option>Deployed</option><option>Concept</option></select>
        <select name="world">${WORLDS.map((w) => `<option>${w}</option>`).join('')}</select>
        <input name="disc" placeholder="Fields: software, ai, math, aero, games">
        <input name="stack" placeholder="Stack, comma separated">
        <textarea name="text" placeholder="Short description"></textarea>
        <button type="submit">Add card</button></form>
        ${content.extra.length ? `<p class="adm__h">Added cards</p><div class="adm__list">${content.extra.map((m) => `<button data-del="${m.code}">Remove ${m.code}</button>`).join('')}</div>` : ''}`);
    }
    if ((e.target as HTMLElement).dataset.del) { content.extra = content.extra.filter((m) => m.code !== (e.target as HTMLElement).dataset.del); applyContent(); drawer.hidden = true; }
    if (a === 'export') {
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
      const link = el('a'); link.href = URL.createObjectURL(blob); link.download = 'mission-log-content.json'; link.click();
      try { await navigator.clipboard.writeText(JSON.stringify(content)); toast('Exported (download started, and copied to clipboard).', 'Admin'); } catch { toast('Export download started.', 'Admin'); }
    }
    if (a === 'import') { const f = await pickFile('application/json'); if (!f) return; try { content = { ...empty(), ...JSON.parse(await f.text()) }; applyContent(); toast('Imported. Press Save to keep it.', 'Admin'); } catch { toast('That file is not valid JSON.', 'Admin'); } }
    if (a === 'reset') { if (!root.dataset.confirm) { root.dataset.confirm = '1'; toast('Press Reset again to remove ALL your edits for everyone.', 'Admin'); setTimeout(() => delete root.dataset.confirm, 4000); return; } content = empty(); if (server) { if (await save()) location.reload(); } else { saveLocal(); location.reload(); } }
    if (a === 'save') await save();
    if (a === 'exit') { setEditing(false); root.remove(); document.documentElement.classList.remove('adm-open'); history.replaceState(null, '', location.pathname); }
  });
  root.addEventListener('change', (e) => {
    const s = e.target as HTMLSelectElement;
    if (s.dataset.world) { content.worlds[s.dataset.world] = s.value as Content['worlds'][string]; applyContent(); }
  });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement);
    const code = String(f.get('code') || '').toUpperCase().trim();
    if (!code) return;
    content.extra = content.extra.filter((m) => m.code !== code);
    content.extra.push({
      code, name: String(f.get('name') || code), kind: String(f.get('kind') || ''), status: String(f.get('status')), year: String(f.get('year') || ''),
      text: String(f.get('text') || ''), world: f.get('world') as World,
      disc: String(f.get('disc') || '').split(',').map((x) => x.trim()).filter(Boolean),
      stack: String(f.get('stack') || '').split(',').map((x) => x.trim()).filter(Boolean),
    });
    applyContent(); drawer.hidden = true; toast(`Mission ${code} added. Press Save.`, 'Admin');
  });
}

function login() {
  if (document.querySelector('.adm-login') || document.querySelector('.adm')) return;
  const local = !server && LOCAL_DEV;          // only on your own computer
  const locked = !server && !LOCAL_DEV;        // real site without a working server: no way in
  const why = !status.found
    ? 'The admin server was not found on this site. Deploy it as a Cloudflare Pages project (the functions folder must run).'
    : status.reason === 'no-secret' ? 'The ADMIN_PASSWORD secret is not set in Cloudflare. Add it, then redeploy.'
    : status.reason === 'no-kv' ? 'The CONTENT storage (KV) is not connected in Cloudflare. Add the binding, then redeploy.'
    : 'The admin server is not ready.';
  const box = el('div', 'adm-login');
  box.innerHTML = `<form><svg class="adm__cadet" viewBox="${crewBox.cadet}" aria-hidden="true">${cadet(locked ? 'startle' : 'wave', 'adm')}</svg>
    <p class="adm__h">${locked ? 'Mission control · locked' : local ? 'Mission control · local preview' : 'Mission control'}</p>
    <p class="adm__note">${locked ? why : local ? 'Local development: edits are saved in this browser only.' : 'Enter the admin password.'}</p>
    ${server ? '<input type="password" name="pw" autocomplete="current-password" placeholder="Password" required>' : ''}
    <p class="adm__note adm__err" role="alert" aria-live="polite"></p>
    <div class="adm__row">${locked ? '' : `<button type="submit">${server ? 'Unlock' : 'Open admin'}</button>`}<button type="button" data-close>${locked ? 'Close' : 'Cancel'}</button></div></form>`;
  document.body.appendChild(box);
  const err = box.querySelector('.adm__err') as HTMLElement;
  const close = () => { box.remove(); history.replaceState(null, '', location.pathname + location.search); };
  box.querySelector('[data-close]')!.addEventListener('click', close);
  (box.querySelector('input') as HTMLInputElement | null)?.focus();
  box.querySelector('form')!.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (locked) return;
    if (server) {
      const input = box.querySelector('input') as HTMLInputElement;
      const btn = box.querySelector('button[type=submit]') as HTMLButtonElement;
      const pw = input.value;
      btn.disabled = true; err.textContent = '';
      const r = await fetch('/api/login', { method: 'POST', headers: { authorization: `Bearer ${pw}` } }).catch(() => null);
      btn.disabled = false;
      if (!r || !r.ok) {
        err.textContent = await refusal(r);
        input.value = ''; input.focus();
        if (r && r.status === 429) { btn.disabled = true; input.disabled = true; }
        return;
      }
      password = pw;
    }
    box.remove();
    panel();
  });
}

export function initAdmin() {
  if (LOCAL_DEV) { loadLocal(); applyContent(); } // browser-saved drafts only while developing
  document.addEventListener('input', onInput, true);
  Promise.all([loadStatus(), loadServer()]).finally(() => { if (location.hash === '#admin') login(); });
  addEventListener('hashchange', () => { if (location.hash === '#admin') login(); });
}
