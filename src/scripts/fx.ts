import gsap from 'gsap';

/* Text "decode" effect: random glyphs settle into the real text, left to right.
   Keeps letter case and digits, so the width barely changes while it decodes. */
const UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', LO = 'abcdefghijklmnopqrstuvwxyz', DG = '0123456789';
const pick = (set: string) => set[(Math.random() * set.length) | 0];
export function glyphFor(ch: string) {
  if (/[A-Z]/.test(ch)) return pick(UP);
  if (/[a-z]/.test(ch)) return pick(LO);
  if (/[0-9]/.test(ch)) return pick(DG);
  return ch;
}
/* The text never reflows while it decodes: each word is first measured at its real width and held in a slot
   of exactly that width, and the random letters play inside the slots. So lines break in the same places and
   the page never changes height, whatever letters show up (a random "W" is much wider than an "i"). */
function slotWords(h: HTMLElement, final: string) {
  h.textContent = '';
  const slots: { el: HTMLSpanElement; text: string; at: number }[] = [];
  let at = 0;
  for (const part of final.split(/(\s+)/)) {
    if (!part) continue;
    if (/^\s+$/.test(part)) { h.append(part); at += part.length; continue; }
    const sp = document.createElement('span');
    sp.className = 'dc-slot';
    sp.textContent = part;
    h.append(sp);
    slots.push({ el: sp, text: part, at });
    at += part.length;
  }
  // measure all first, then fix all (one layout pass, no thrashing)
  const widths = slots.map((sl) => sl.el.getBoundingClientRect().width);
  slots.forEach((sl, i) => { sl.el.style.width = `${widths[i]}px`; });
  return slots;
}
export function scramble(el: Element, duration?: number) {
  const h = el as HTMLElement;
  if (h.dataset.decoding) return;
  const final = h.dataset.final || el.textContent || '';
  h.dataset.final = final;
  if (!final.trim()) return;
  // measure the word slots with the real font, not the fallback that shows while it loads
  if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(() => scramble(el, duration)); return; }
  h.dataset.decoding = '1';
  const d = duration ?? Math.min(1.6, 0.5 + final.length * 0.03);
  const slots = slotWords(h, final);
  for (const sl of slots) { let g = ''; for (const ch of sl.text) g += glyphFor(ch); sl.el.textContent = g; } // start from noise
  const o = { p: 0 };
  let last = 0;
  gsap.to(o, {
    p: 1, duration: d, ease: 'power1.inOut',
    onUpdate: () => {
      const now = performance.now();
      if (now - last < 45 && o.p < 1) return; // ~22 fps flicker reads better than 60
      last = now;
      const n = Math.floor(o.p * final.length);
      for (const sl of slots) {
        let out = '';
        for (let i = 0; i < sl.text.length; i++) out += sl.at + i < n ? sl.text[i] : glyphFor(sl.text[i]);
        if (sl.el.textContent !== out) sl.el.textContent = out;
      }
    },
    onComplete: () => { el.textContent = final; delete h.dataset.decoding; },
  });
}


/* Run fn once when el is really visible on screen (works with pins, transforms and sideways tracks) */
const seenMap = new Map<Element, () => void>();
const seenIO = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const fn = seenMap.get(e.target);
        seenMap.delete(e.target);
        seenIO?.unobserve(e.target);
        fn?.();
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0 })
  : null;
export function onSeen(el: Element, fn: () => void) {
  if (!seenIO) { fn(); return; }
  seenMap.set(el, fn);
  seenIO.observe(el);
}
export function hideForDecode(el: Element) {
  (el as HTMLElement).style.opacity = '0';
}
export function revealDecode(el: Element, duration?: number) {
  const h = el as HTMLElement;
  const final = h.dataset.final || el.textContent || '';
  h.dataset.final = final;
  h.style.transition = 'opacity .25s';
  h.style.opacity = '1';
  scramble(el, duration);
}


/* Animated SVGs (planet patches, scenes) keep repainting even when off screen.
   Pause their SMIL clock and CSS animations until they are visible again. */
export function autoPauseSVG(root: ParentNode = document) {
  const svgs = Array.from(root.querySelectorAll<SVGSVGElement>('svg')).filter((s) => !s.ownerSVGElement && s.querySelector('animate, animateMotion, animateTransform, .p-spin'));
  if (!('IntersectionObserver' in window) || !svgs.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const svg = e.target as SVGSVGElement;
      if (e.isIntersecting) { svg.unpauseAnimations?.(); svg.classList.remove('is-paused'); }
      else { svg.pauseAnimations?.(); svg.classList.add('is-paused'); }
    });
  }, { rootMargin: '200px 0px' });
  svgs.forEach((s) => io.observe(s));
}
