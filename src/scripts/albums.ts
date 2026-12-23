// ─────────────────────────────────────────────────────────────
//  Album viewer: click an album to open it.
//  Arrows, the thumbnail row, the keyboard (← → Esc) and a swipe move through the photos.
//  Photos are shown whole (not cropped). The next and previous photos are loaded in advance.
// ─────────────────────────────────────────────────────────────
import { gsap } from 'gsap';

type Photo = { src: string; small: string; w: number; h: number; alt: string };
type Album = { title: string; kind: string; place?: string; cover: number; pos: string; photos: Photo[] };
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export function initAlbums() {
  const dataEl = document.getElementById('album-data');
  if (!dataEl) return;
  const { albums } = JSON.parse(dataEl.textContent || '{}') as { albums: Album[] };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preload = (src: string) => { const i = new Image(); i.decoding = 'async'; i.src = src; };
  const big = (p: Photo) => `<img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" decoding="async">`;

  let box: HTMLElement | null = null, album = 0, idx = 0, opener: HTMLElement | null = null;

  const render = (dir = 0) => {
    if (!box) return;
    const a = albums[album];
    const stage = box.querySelector<HTMLElement>('.avw__stage')!;
    stage.innerHTML = big(a.photos[idx]);
    const n = a.photos.length;
    preload(a.photos[(idx + 1) % n].src); preload(a.photos[(idx - 1 + n) % n].src);
    if (!reduce && dir) gsap.fromTo(stage.firstElementChild, { opacity: 0, x: dir * 40 }, { opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' });
    box.querySelector('.avw__n')!.textContent = `${idx + 1} / ${a.photos.length}`;
    box.querySelectorAll<HTMLElement>('.avw__thumb').forEach((t, k) => {
      t.classList.toggle('is-on', k === idx);
      t.setAttribute('aria-current', k === idx ? 'true' : 'false');
    });
    box.querySelector<HTMLElement>('.avw__thumb.is-on')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  };
  const step = (d: number) => { const n = albums[album].photos.length; idx = (idx + d + n) % n; render(d); };
  const close = () => {
    if (!box) return;
    const b = box; box = null;
    b.classList.remove('is-open');
    setTimeout(() => b.remove(), 400);
    removeEventListener('keydown', onKey);
    document.documentElement.classList.remove('avw-lock');
    opener?.focus({ preventScroll: true });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  };

  const open = (i: number, from: HTMLElement) => {
    if (box || !albums[i]) return;
    album = i; idx = 0; opener = from;
    const a = albums[i];
    box = document.createElement('div');
    box.className = 'avw';
    box.setAttribute('data-lenis-prevent', ''); // the page behind does not scroll
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', `Album: ${a.title}`);
    box.innerHTML = `
      <div class="avw__top">
        <div><p class="avw__t">${esc(a.title)}</p><p class="avw__m">${esc(a.kind)}${a.place ? ` · ${esc(a.place)}` : ''}</p></div>
        <p class="avw__n" aria-live="polite"></p>
        <button class="avw__x" aria-label="Close album">×</button>
      </div>
      <div class="avw__stage"></div>
      <button class="avw__nav avw__nav--p" aria-label="Previous photo">←</button>
      <button class="avw__nav avw__nav--n" aria-label="Next photo">→</button>
      <div class="avw__thumbs">${a.photos.map((p, k) => `<button class="avw__thumb" aria-label="Photo ${k + 1}"><img src="${p.small}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`;
    box.addEventListener('click', (ev) => {
      const t = ev.target as HTMLElement;
      if (t.closest('.avw__nav--p')) return step(-1);
      if (t.closest('.avw__nav--n')) return step(1);
      const th = t.closest<HTMLElement>('.avw__thumb');
      if (th) { const k = [...box!.querySelectorAll('.avw__thumb')].indexOf(th); const d = Math.sign(k - idx); idx = k; return render(d); }
      if (t.closest('.avw__x') || t === box) close();
    });
    // swipe on touch screens
    let sx = 0, sy = 0;
    const stage = box.querySelector<HTMLElement>('.avw__stage')!;
    stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', (e) => { const dx = e.clientX - sx; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sy)) step(dx < 0 ? 1 : -1); });
    document.body.appendChild(box);
    document.documentElement.classList.add('avw-lock');
    render();
    requestAnimationFrame(() => box?.classList.add('is-open'));
    addEventListener('keydown', onKey);
    box.querySelector<HTMLElement>('.avw__nav--n')!.focus({ preventScroll: true });
  };

  // Hover: the cover flips through the album's photos, the segments fill as it goes; leaving goes back to the cover.
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll<HTMLElement>('[data-album]').forEach((fig) => {
      const a = albums[Number(fig.dataset.album)];
      const flip = fig.querySelector<HTMLElement>('[data-flip]');
      const segs = [...fig.querySelectorAll<HTMLElement>('.album__seg i')];
      if (!a || !flip || a.photos.length < 2) return;
      let timer = 0, k = 0;
      const order = a.photos.map((_, j) => (a.cover + j) % a.photos.length); // start from the cover
      const show = (n: number) => {
        segs.forEach((s, j) => s.classList.toggle('is-on', j <= Math.floor((n / a.photos.length) * segs.length)));
        if (n === 0) { flip.querySelectorAll('img').forEach((s) => s.classList.remove('is-on')); return; }
        // two layers that take turns, so each new photo fades in over the last one
        const old = flip.querySelector('img.is-on');
        const p = a.photos[order[n]];
        const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = p.small;
        flip.appendChild(img);
        const on = () => requestAnimationFrame(() => img.classList.add('is-on'));
        img.complete ? on() : img.addEventListener('load', on, { once: true });
        if (old) setTimeout(() => old.remove(), 500);
        while (flip.children.length > 2) flip.firstElementChild!.remove();
      };
      fig.addEventListener('pointerenter', () => {
        clearInterval(timer); k = 0;
        a.photos.slice(0, 6).forEach((p) => preload(p.small));
        timer = window.setInterval(() => { k = (k + 1) % a.photos.length; show(k); }, 850);
      });
      fig.addEventListener('pointerleave', () => { clearInterval(timer); k = 0; show(0); });
    });
  }

  document.addEventListener('click', (e) => {
    if (document.documentElement.classList.contains('adm-editing')) return;
    const fig = (e.target as HTMLElement).closest<HTMLElement>('[data-album]');
    if (!fig) return;
    open(Number(fig.dataset.album), fig.querySelector<HTMLElement>('.album__open') || fig);
  });
}
