// Script for the dedicated sub-pages: smooth scroll, starfield, cursor, decode, reveals and page transitions.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scramble, onSeen, hideForDecode, revealDecode, autoPauseSVG } from './fx';
import { initTransitions } from './transition';
import { initEggs } from './eggs';
import { initAdmin } from './admin';
import { initTheme } from './theme';
import { initCrew } from './crew';
import { initLightbox } from './lightbox';
import { initAlbums } from './albums';
initLightbox();
initAlbums();
initTheme();
initCrew();
addEventListener('load', () => autoPauseSVG());
// Saved edits (from /#admin) are applied before any animation reads the text.
initAdmin();

gsap.registerPlugin(ScrollTrigger);
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;

/* Smooth scroll */
let lenis: Lenis | null = null;
let velocity = 0;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, anchors: true });
  lenis.on('scroll', (e: Lenis) => { velocity = e.velocity; ScrollTrigger.update(); });
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* Starfield (same feel as the home page) */
const canvas = $<HTMLCanvasElement>('#stars');
const ctx = canvas?.getContext('2d');
let W = 0, H = 0, sv = 0, warpUntil = 0;
let stars: { x: number; y: number; z: number; r: number; c: string; t: number }[] = [];
const pal = ['237,229,213', '237,229,213', '255,214,170', '156,195,221'];
const build = () => {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = innerWidth; H = innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.round(Math.min(600, (W * H) / 2800)) }, () => {
    const z = Math.random() ** 2.2 * 0.95 + 0.05;
    return { x: Math.random() * W, y: Math.random() * H, z, r: 0.35 + z * 1.4, c: pal[(Math.random() * pal.length) | 0], t: Math.random() * 6.28 };
  });
};
const draw = (time: number) => {
  if (!ctx || document.hidden) return;
  ctx.clearRect(0, 0, W, H);
  sv += (velocity - sv) * 0.1;
  const dayK = document.documentElement.dataset.theme === 'day' ? 0.3 : 1; // softer dust in daylight
  const v = sv + (performance.now() < warpUntil ? 50 : 0);
  for (const s of stars) {
    let y = (s.y - scrollY * s.z * 0.25) % H; if (y < 0) y += H;
    const tw = reduce ? 1 : 0.65 + Math.sin(time * 0.0015 + s.t) * 0.35;
    const sp = Math.max(0, Math.abs(v) - 9), len = Math.min(240, (sp * 3.4 + Math.sqrt(sp) * 7) * (0.3 + s.z * 0.95)) * dayK;
    ctx.strokeStyle = ctx.fillStyle = `rgba(${dayK < 1 ? '96,74,50' : s.c},${(0.25 + s.z * 0.75) * tw})`;
    if (len > 0.8) { ctx.lineWidth = s.r; ctx.beginPath(); ctx.moveTo(s.x, y); ctx.lineTo(s.x, y - Math.sign(v) * len); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill(); }
  }
};
if (canvas && ctx) { build(); addEventListener('resize', build); if (reduce) draw(0); else gsap.ticker.add(() => draw(performance.now())); }

/* Cursor */
if (fine && !reduce) {
  const cur = $('.cursor')!, dot = $('.cursor__dot')!, ring = $('.cursor__ring')!;
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  gsap.set(cur, { opacity: 0 });
  let shown = false;
  addEventListener('pointermove', (e) => { if (!shown) { shown = true; gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); gsap.to(cur, { opacity: 1 }); } dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, { passive: true });
  document.addEventListener('pointerover', (e) => cur.classList.toggle('is-hover', !!(e.target as Element).closest('a, button, [data-hover]')));
}

/* Decode and reveals */
if (!reduce) {
  $$('.chapter span, [data-decode], .dos__h, .dos__param dt, .dos__kind').forEach((el) => { if (el.childElementCount) return; hideForDecode(el); onSeen(el, () => revealDecode(el)); });
  $$('.chapter').forEach((ch) => onSeen(ch, () => ch.classList.add('is-in')));
  gsap.set('[data-reveal]', { opacity: 0, y: 36 });
  $$('[data-reveal]').forEach((el, i) => onSeen(el, () => gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay: (i % 4) * 0.06, ease: 'expo.out' })));
  const h1 = $('[data-title]');
  if (h1) { gsap.from(h1, { yPercent: 40, opacity: 0, duration: 1.3, ease: 'expo.out', delay: 0.45 }); scramble(h1, 1.4); }
  const big = $('[data-bigpatch]');
  if (big) gsap.from(big, { rotate: -120, scale: 0.5, opacity: 0, duration: 1.8, ease: 'expo.out', delay: 0.3 });
  // big patch follows the pointer a little
  if (big && fine) {
    const bx = gsap.quickTo(big, 'x', { duration: 1.2, ease: 'power3' }), by = gsap.quickTo(big, 'y', { duration: 1.2, ease: 'power3' });
    addEventListener('pointermove', (e) => { bx((e.clientX / innerWidth - 0.5) * 18); by((e.clientY / innerHeight - 0.5) * 18); }, { passive: true });
  }
  // little notes list
  gsap.from('.dos__notes li', { opacity: 0, x: -16, duration: 0.8, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.dos__notes', start: 'top 85%', once: true } });
} else {
  $$('.manifesto .w').forEach((w) => (w.style.opacity = '1'));
}

initTransitions({ reduce, onEnter: true });
initEggs({ warp: (sec) => (warpUntil = performance.now() + sec * 1000), reduce });
