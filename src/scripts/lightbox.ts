// Click a [data-lightbox] figure to view it large. Arrows / Esc / click to close.
export function initLightbox() {
  const figs = () => Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox]')).filter((f) => f.offsetParent !== null);
  let box: HTMLElement | null = null;
  let idx = 0;

  const content = (f: HTMLElement) => {
    const img = f.querySelector<HTMLImageElement>('img.adm-img') || f.querySelector<HTMLImageElement>('img');
    const svg = f.querySelector('svg');
    const node = img ? Object.assign(document.createElement('img'), { src: img.dataset.full || img.currentSrc || img.src, alt: img.alt || '' }) : (svg?.cloneNode(true) as Element | null);
    const spans = Array.from(f.querySelectorAll('figcaption > span')).map((s) => s.textContent?.trim()).filter(Boolean);
    const cap = spans.length ? spans.join(' · ') : f.querySelector('figcaption')?.textContent?.trim() || '';
    return { node, cap };
  };
  const render = () => {
    if (!box) return;
    const list = figs();
    const { node, cap } = content(list[idx]);
    const inner = box.querySelector('.lbx__in')!;
    inner.innerHTML = '';
    // a very tall picture (a full-length page) opens at full width and scrolls, instead of shrinking
    if (node && list[idx].hasAttribute('data-tall')) {
      const sc = document.createElement('div');
      sc.className = 'lbx__scroll'; sc.setAttribute('data-lenis-prevent', ''); sc.tabIndex = 0;
      sc.setAttribute('aria-label', 'Full-length screen, scroll to see it all');
      sc.addEventListener('click', (ev) => ev.stopPropagation());
      sc.appendChild(node); inner.appendChild(sc);
    } else if (node) inner.appendChild(node);
    const c = document.createElement('p'); c.className = 'lbx__cap'; c.textContent = `${cap ? cap + '   ' : ''}${idx + 1} / ${list.length}${list[idx].hasAttribute('data-tall') ? '   · scroll to see it all' : ''}`; inner.appendChild(c);
  };
  const close = () => { if (!box) return; const b = box; box = null; b.classList.remove('is-open'); setTimeout(() => b.remove(), 400); removeEventListener('keydown', onKey); };
  const step = (d: number) => { const n = figs().length; idx = (idx + d + n) % n; render(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };

  document.addEventListener('click', (e) => {
    if (document.documentElement.classList.contains('adm-editing')) return;
    const f = (e.target as HTMLElement).closest<HTMLElement>('[data-lightbox]');
    if (!f || box) return;
    if (f.classList.contains('is-empty') && !f.querySelector('.adm-img')) return;
    idx = Math.max(0, figs().indexOf(f));
    box = document.createElement('div');
    box.className = 'lbx'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = '<div class="lbx__in"></div><button class="lbx__nav lbx__nav--p" aria-label="Previous">←</button><button class="lbx__nav lbx__nav--n" aria-label="Next">→</button>';
    box.addEventListener('click', (ev) => {
      const t = ev.target as HTMLElement;
      if (t.closest('.lbx__nav--p')) return step(-1);
      if (t.closest('.lbx__nav--n')) return step(1);
      close();
    });
    document.body.appendChild(box);
    render();
    requestAnimationFrame(() => box?.classList.add('is-open'));
    addEventListener('keydown', onKey);
    (box.querySelector('.lbx__nav--n') as HTMLElement).focus({ preventScroll: true });
  });
}
