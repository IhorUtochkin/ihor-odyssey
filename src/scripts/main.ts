import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initEggs, toast } from './eggs';
import { initExtras } from './extras';
import { scramble, onSeen, hideForDecode, revealDecode, glyphFor, autoPauseSVG } from './fx';
import { initTransitions } from './transition';
import { initAdmin } from './admin';
import { initTheme } from './theme';
import { initCrew } from './crew';
import { initAlbums } from './albums';
import { neonStartup, neonFlicker, brokenLetters, neonOn } from './neon';
initTheme();
initAlbums();
addEventListener('load', () => autoPauseSVG());
// the crew starts after everything else, and can never stop the rest of the page if something goes wrong in it
const startCrew = () => { try { initCrew(); } catch (e) { console.warn('crew off:', e); } };
if (document.readyState === 'complete') setTimeout(startCrew, 0); else addEventListener('load', startCrew, { once: true });
// Saved edits (from /#admin) are applied before any animation reads the text.
initAdmin();

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;
document.documentElement.classList.add('js');

/* ───────────── Smooth scroll ───────────── */
let lenis: Lenis | null = null;
let velocity = 0;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true, wheelMultiplier: 0.9 });
  lenis.on('scroll', (e: Lenis) => { velocity = e.velocity; ScrollTrigger.update(); });
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ───────────── Starfield (reacts to scroll speed + mouse) ───────────── */
const canvas = $<HTMLCanvasElement>('#stars');
const ctx = canvas?.getContext('2d');
const DUST = '96,74,50'; // stars become warm dust in the day theme (drawn directly: no CSS filters on a canvas that changes every frame)
type Star = { x: number; y: number; z: number; r: number; c: string; t: number };
let stars: Star[] = [];
let W = 0, H = 0, DPR = 1;
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
const palette = ['237,229,213', '237,229,213', '237,229,213', '255,214,170', '156,195,221'];

function buildStars() {
  if (!canvas) return;
  DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx?.setTransform(DPR, 0, 0, DPR, 0, 0);
  const count = Math.round(Math.min(700, (W * H) / 2600));
  stars = Array.from({ length: count }, () => {
    const z = Math.random() ** 2.2 * 0.95 + 0.05;
    return { x: Math.random() * W, y: Math.random() * H, z, r: 0.35 + z * 1.4, c: palette[(Math.random() * palette.length) | 0], t: Math.random() * Math.PI * 2 };
  });
}

let smoothVel = 0;
let warpUntil = 0, warpLen = 1;
type Shoot = { x: number; y: number; vx: number; vy: number; life: number };
let shoot: Shoot | null = null;
let nextShoot = performance.now() + 5000;
let starsHidden = false;
function drawStars(time: number) {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  if (starsHidden || document.hidden) return;
  smoothVel += (velocity - smoothVel) * 0.1;
  if (Math.abs(smoothVel) < 0.02) smoothVel = 0;
  mouse.x += (mouse.tx - mouse.x) * 0.05;
  mouse.y += (mouse.ty - mouse.y) * 0.05;
  const scroll = window.scrollY;
  // Hyperdrive (easter egg): add speed that fades out smoothly
  const tNow = performance.now();
  const warping = tNow < warpUntil;
  const vel = smoothVel + (warping ? 60 * Math.sin(Math.PI * ((warpUntil - tNow) / warpLen)) : 0);
  const day = document.documentElement.dataset.theme === 'day';
  for (const s of stars) {
    let y = (s.y - scroll * s.z * 0.25) % H;
    if (y < 0) y += H;
    const x = s.x + mouse.x * s.z * 18;
    const yy = y + mouse.y * s.z * 18;
    const tw = reduce ? 1 : 0.65 + Math.sin(time * 0.0015 + s.t) * 0.35;
    let streak: number, alpha = (0.25 + s.z * 0.75) * tw;
    if (day) {
      // Day: calm dust; only fast scrolling turns it into short streaks.
      const sp = Math.max(0, Math.abs(vel) - 9);
      const len = (sp * 3.4 + Math.sqrt(sp) * 7) * (0.3 + s.z * 0.95) * 0.3;
      streak = -Math.sign(vel) * Math.min(240, len);
    } else {
      // Night: same vertical streaks as before, but stronger: they start with gentle scrolling,
      // grow longer and get brighter as you scroll faster.
      const sp = Math.max(0, Math.abs(vel) - 2);
      const len = (sp * 5 + Math.sqrt(sp) * 14.5) * (0.3 + s.z * 1.1);
      streak = -Math.sign(vel) * Math.min(warping ? 520 : 360, len);
      alpha = Math.min(1, alpha + Math.min(0.3, sp / 65));
    }
    ctx.strokeStyle = ctx.fillStyle = `rgba(${day ? DUST : s.c},${alpha})`;
    if (Math.abs(streak) > 0.8) {
      ctx.lineWidth = s.r;
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + streak); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(x, yy, s.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  // An occasional shooting star
  if (!reduce) {
    if (!shoot && tNow > nextShoot) {
      shoot = { x: Math.random() * W * 0.7 + W * 0.15, y: Math.random() * H * 0.35, vx: -(6 + Math.random() * 5), vy: 2.5 + Math.random() * 2, life: 1 };
      nextShoot = tNow + 7000 + Math.random() * 9000;
    }
    if (shoot) {
      const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
      g.addColorStop(0, `rgba(255,240,220,${0.9 * shoot.life})`);
      g.addColorStop(1, 'rgba(255,240,220,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14); ctx.stroke();
      shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.life -= 0.018;
      if (shoot.life <= 0) shoot = null;
    }
  }
}
if (canvas && ctx) {
  buildStars();
  window.addEventListener('resize', () => buildStars());
  if (reduce) drawStars(0);
  else gsap.ticker.add(() => drawStars(performance.now()));
  window.addEventListener('pointermove', (e) => { mouse.tx = e.clientX / W - 0.5; mouse.ty = e.clientY / H - 0.5; }, { passive: true });
}

/* ───────────── "You are here" shows today's date ───────────── */
$$('[data-today]').forEach((el) => {
  const d = new Date();
  el.textContent = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
});

/* ───────────── Clock ───────────── */
const clocks = $$('[data-clock]');
const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Dublin' });
const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
tick(); setInterval(tick, 15000);

/* ───────────── Mobile drawer ───────────── */
const burger = $('[data-burger]');
const drawer = $('[data-drawer]');
const setDrawer = (open: boolean) => {
  burger?.setAttribute('aria-expanded', String(open));
  drawer?.classList.toggle('is-open', open);
  open ? lenis?.stop() : lenis?.start();
};
burger?.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });
$$('[data-drawer-link]').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

/* ───────────── Copy email ───────────── */
$$('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const label = $('[data-copy-label]', b);
    try { await navigator.clipboard.writeText(b.dataset.copy || ''); if (label) label.textContent = 'Copied ✓'; toast('Email copied. Ready for transmission.', 'Comms'); }
    catch { if (label) label.textContent = 'Select the address above'; }
    setTimeout(() => label && (label.textContent = 'Copy email'), 2200);
  }),
);

/* ───────────── Film strip arrows ───────────── */
const strip = $('[data-film]');
const filmStep = (dir: number) => {
  if (!strip) return;
  const frame = strip.firstElementChild as HTMLElement | null;
  strip.scrollBy({ left: dir * ((frame?.offsetWidth || 300) + 16), behavior: reduce ? 'auto' : 'smooth' });
};
$('[data-film-prev]')?.addEventListener('click', () => filmStep(-1));
$('[data-film-next]')?.addEventListener('click', () => filmStep(1));
strip?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); filmStep(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); filmStep(-1); }
});

/* ───────────── Missions filter (Flip) ───────────── */
const chips = $$<HTMLButtonElement>('[data-filter]');
const cards = $$('[data-card]');
chips.forEach((c) =>
  c.addEventListener('click', () => {
    const k = c.dataset.filter!;
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    const apply = () => cards.forEach((card) => card.classList.toggle('is-hidden', k !== 'all' && !card.dataset.disc!.split(' ').includes(k)));
    if (reduce) { apply(); ScrollTrigger.refresh(); return; }
    // Simple and layout-safe: fade out, re-arrange in place, fade back in.
    const grid = $('[data-grid]');
    gsap.to(grid, {
      opacity: 0, y: 12, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        apply();
        ScrollTrigger.refresh();
        const shown = cards.filter((x) => !x.classList.contains('is-hidden'));
        gsap.set(shown, { opacity: 1, y: 0 });
        gsap.fromTo(grid, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out' });
        gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out' });
      },
    });
  }),
);
cards.forEach((card) => {
  const tiltable = fine && !reduce;
  const rx = tiltable ? gsap.quickTo(card, 'rotationX', { duration: 0.7, ease: 'power3' }) : null;
  const ry = tiltable ? gsap.quickTo(card, 'rotationY', { duration: 0.7, ease: 'power3' }) : null;
  if (tiltable) gsap.set(card, { transformPerspective: 1100 });
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
    ry?.(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx?.(-((e.clientY - r.top) / r.height - 0.5) * 6);
  });
  card.addEventListener('pointerleave', () => { rx?.(0); ry?.(0); });
});

/* ═════════════ Motion only below ═════════════ */
if (reduce) {
  document.documentElement.classList.add('no-loader');
  $$('.w').forEach((w) => (w.style.opacity = '1'));
  // Pause the small SVG animations (mission patches) too.
  $$<SVGSVGElement>('svg').forEach((svg) => svg.pauseAnimations?.());
} else {
  initMotion();
}
// Created after the pinned section so their positions include the pin spacing.
initPageTriggers();
initTransitions({ reduce, onEnter: false });
initExtras({ reduce, scrollTo: (y) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })) });
initEggs({ warp: (sec) => { warpLen = sec * 1000; warpUntil = performance.now() + warpLen; }, reduce });

function initPageTriggers() {

/* ───────────── Sand band (Trajectory) — works with or without motion ───────────── */
  $$('[data-sand]').forEach((sec) => {
    // Header, cursor and HUD switch colour exactly when the sand edge passes under the header.
    ScrollTrigger.create({ trigger: sec, start: 'top 72px', end: 'bottom 72px', toggleClass: { targets: document.body, className: 'is-sand' } });
    const disc = $('#disciplines');
    if (disc) ScrollTrigger.create({ trigger: disc, start: 'top 60%', end: 'bottom 40%', toggleClass: { targets: document.body, className: 'hud-off' } });
    // Skip drawing stars while the sand fully covers the screen.
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onToggle: (self) => (starsHidden = self.isActive) });
  });
  
  /* ───────────── Chapter atmospheres: each chapter has its own light in deep space ───────────── */
  const atmos = $$('.atmos i');
  const setAtmos = (id: string) => atmos.forEach((a) => a.classList.toggle('is-on', a.dataset.at === id));
  atmos.forEach((a) => {
    const sec = document.getElementById(a.dataset.at!);
    if (sec) ScrollTrigger.create({ trigger: sec, start: 'top 60%', end: 'bottom 40%', onToggle: (self) => setAtmos(self.isActive ? a.dataset.at! : '') });
  });

  /* ───────────── Header, active nav, HUD ───────────── */
  const top = $('.top');
  const hudFill = $('.hud__fill');
  const hudPct = $('[data-hud-pct]');
  const hudName = $('[data-hud-name]');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      top?.classList.toggle('is-solid', self.scroll() > 40);
    // Header steps out of the way while reading down, and returns when scrolling up
    const drawerOpen = document.querySelector('[data-drawer].is-open');
    top?.classList.toggle('is-away', !drawerOpen && self.direction === 1 && self.scroll() > 600);
      if (hudFill) hudFill.style.transform = `scaleY(${self.progress})`;
      if (hudPct) { const km = Math.round((1 - self.progress) * 412); const t = km > 0 ? `${km} km` : 'Touchdown'; if (hudPct.textContent !== t) hudPct.textContent = t; }
    },
  });
  $$('[data-chapter]').forEach((sec) =>
    ScrollTrigger.create({
      trigger: sec, start: 'top 50%', end: 'bottom 50%',
      onToggle: (self) => {
        if (!self.isActive) return;
        if (hudName) hudName.textContent = sec.dataset.chapter || '';
        $$('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === sec.id));
      },
    }),
  );
}

function initMotion() {
  /* Cursor */
  if (fine) {
    const cur = $('.cursor')!;
    const dot = $('.cursor__dot')!;
    const ring = $('.cursor__ring')!;
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    gsap.set(cur, { opacity: 0 });
    let shown = false;
    window.addEventListener('pointermove', (e) => {
      if (!shown) { shown = true; gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); gsap.to(cur, { opacity: 1, duration: 0.4 }); }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    }, { passive: true });
    document.addEventListener('pointerover', (e) => cur.classList.toggle('is-hover', !!(e.target as Element).closest('a, button, [data-hover]')));
    document.addEventListener('pointerleave', () => gsap.to(cur, { opacity: 0, duration: 0.3 }));
    document.addEventListener('pointerenter', () => gsap.to(cur, { opacity: 1, duration: 0.3 }));

    /* Magnetic buttons */
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.28, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.5, ease: 'power3.out' });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
    });
  }

  /* Hover: buttons and menu labels decode quickly */
  if (fine) {
    $$('.btn, .links__t, .foot__top, .chip').forEach((b) => {
      const target = (b.childElementCount ? $('span:not(.chip__n), [data-copy-label]', b) : b) as HTMLElement | null;
      if (!target || target.childElementCount) return;
      b.addEventListener('pointerenter', () => { delete target.dataset.final; scramble(target, 0.38); });
    });
  }

  /* Hail the ship (easter egg) */
  const ship = $('#orbiter');
  if (ship) {
    (ship as unknown as HTMLElement).style.cursor = 'pointer';
    ship.addEventListener('click', () => toast('This is the Odyssey. We come in peace — and with a CV.', 'Hailing frequencies open'));
  }

  /* Pre-hide revealable things */
  gsap.set('[data-reveal]', { opacity: 0, y: 40 });
  gsap.set('[data-card]', { opacity: 0, y: 60 });
  gsap.set('[data-hero-fade]', { opacity: 0, y: 24 });

  document.fonts.ready.then(() => {
    buildHeadings();
    runIntro();
    ScrollTrigger.refresh();
  });


  /* Hero: descend toward the planet as you scroll (transform/opacity only) */
  const heroTl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  heroTl
    .to('[data-layer="planet"], [data-layer="orbit"]', { yPercent: -16, scale: 1.1, transformOrigin: '50% 100%', ease: 'none' }, 0)
    .to('[data-layer="far"]', { yPercent: -22, ease: 'none' }, 0)
    .to('[data-layer="near"]', { yPercent: -34, ease: 'none' }, 0)
    .to('[data-layer="sun"]', { yPercent: 38, scale: 0.92, ease: 'none' }, 0)
    .to('[data-layer="sky"]', { yPercent: 20, opacity: 0.4, ease: 'none' }, 0)
    .to('[data-layer="moon"]', { y: 70, ease: 'none' }, 0)
    .to('[data-hero-body]', { y: -160, opacity: 0, ease: 'none' }, 0)
    .to('.hero__foot', { opacity: 0, ease: 'none' }, 0);

  /* Hero: gentle mouse depth — near layers move more than far ones */
  if (fine) {
    const depth: [string, number][] = [['sky', -6], ['sun', -14], ['moon', 10], ['planet', 8], ['orbit', 8], ['far', 16], ['near', 26]];
    const movers = depth.map(([k, d]) => {
      const el = $(`[data-layer="${k}"]`);
      return el ? { d, x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3' }) } : null;
    }).filter(Boolean) as { d: number; x: (v: number) => void }[];
    window.addEventListener('pointermove', (e) => {
      if (window.scrollY > window.innerHeight) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      movers.forEach((m) => m.x(nx * m.d * 2));
    }, { passive: true });
  }

  /* Spacecraft flies its orbit, turning to follow the path, with a fading trail */
  const orbitPath = $<SVGPathElement>('#orbitPath');
  const orbiter = $<SVGGElement>('#orbiter');
  const trails = $$<SVGPathElement>('[data-trail]');
  if (orbitPath && orbiter && trails.length) {
    const L = orbitPath.getTotalLength();
    // Each trail layer is a segment of a different length ending at the engine: together they taper and fade.
    const lens = trails.map((t) => Number(t.dataset.trail));
    trails.forEach((t, i) => (t.style.strokeDasharray = `${lens[i]} ${L + 1000}`));
    const o = { p: 0 };
    const place = () => {
      const d = o.p * L;
      const a = orbitPath.getPointAtLength(d);
      const b = orbitPath.getPointAtLength(Math.min(L, d + 2));
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      const sc = 0.7 + 0.4 * Math.sin(Math.PI * o.p); // larger near the top of the arc: closer to camera
      orbiter.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(2)}) scale(${sc.toFixed(3)})`);
      const tail = d - 1; // the ship is anchored at its nozzle, so the trail meets the flame on its axis
      trails.forEach((t, i) => (t.style.strokeDashoffset = String(lens[i] - tail)));
      // no smoke: in a vacuum the exhaust fans out and vanishes (the plume is drawn with the flame)
    };
    place();
    const orbitTl = gsap.timeline({ repeat: -1, repeatDelay: 4, delay: 2.5 }).fromTo(o, { p: 0 }, { p: 1, duration: 24, ease: 'none', onUpdate: place });
    // Save work: pause the orbit while the hero is off screen
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onLeave: () => orbitTl.pause(), onEnterBack: () => orbitTl.resume() });
  }

  /* Letterbox retracts as the film starts */
  gsap.set('.letterbox--top', { transformOrigin: '50% 0%' });
  gsap.set('.letterbox--bot', { transformOrigin: '50% 100%' });
  gsap.to('.letterbox', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '45% top', scrub: true } });

  /* Rotating roles */
  const roles: string[] = (window as any).__ROLES__ || [];
  const rotor = $('[data-rotor]');
  let ri = 0;
  if (rotor && roles.length > 1) {
    setInterval(() => {
      ri = (ri + 1) % roles.length;
      const h = rotor as HTMLElement;
      delete h.dataset.final;
      rotor.textContent = roles[ri];
      scramble(rotor, 0.5);
    }, 3400);
  }

  /* Manifesto: words light up as you read */
  gsap.to('.manifesto .w', {
    opacity: 1, stagger: 0.12, ease: 'none',
    scrollTrigger: { trigger: '[data-manifesto]', start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
  });

  /* Console: degree gauge fills when it comes into view */
  const arc = $<SVGCircleElement>('[data-gauge]');
  const gNum = $('[data-gauge-num]');
  if (arc && gNum) {
    const C = 2 * Math.PI * 42;
    const pct = Number(arc.dataset.gauge);
    const o = { p: 0 };
    arc.style.strokeDashoffset = String(C);
    gNum.textContent = '0';
    gsap.to(o, {
      p: pct, duration: 2.2, ease: 'expo.out',
      scrollTrigger: { trigger: arc, start: 'top 85%', once: true },
      onUpdate: () => { arc.style.strokeDashoffset = String(C * (1 - o.p / 100)); gNum.textContent = String(Math.round(o.p)); },
    });
  }

  /* Crew card: gentle 3D tilt toward the pointer */
  const card = $('[data-idcard]');
  if (card && fine) {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.8, ease: 'power3' });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
    });
    card.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }

  /* Disciplines: pinned horizontal travel on wide screens */
  /* Discipline icons draw themselves when their panel arrives */
  const sigilParts = (sig: Element) => $$<SVGGeometryElement>('path, circle, ellipse, rect, line, polyline', sig).filter((e) => !e.getAttribute('stroke-dasharray') && typeof e.getTotalLength === 'function');
  $$('.sigil').forEach((sig) => sigilParts(sig).forEach((e) => { const L = e.getTotalLength() + 1; e.style.strokeDasharray = `${L}`; e.style.strokeDashoffset = `${L}`; }));
  const drawSigil = (sig: Element | null) => sig && gsap.to(sigilParts(sig), { strokeDashoffset: 0, duration: 1.6, stagger: 0.07, ease: 'power2.inOut' });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const track = $('[data-htrack]')!;
    const prog = $('[data-hprog]');
    const hship = $('[data-hship]');
    const dist = () => track.scrollWidth - window.innerWidth;
    const SLOW = 1.35;
    const helix = makeHelix(prog?.parentElement || null, hship);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        // SLOW: each pixel of scrolling moves the track a little less than a pixel, so the sideways part feels calmer
        trigger: '[data-hpin]', start: 'top top', end: () => `+=${dist() * SLOW}`, pin: true, scrub: 1.4, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          if (prog) prog.style.transform = `scaleX(${self.progress})`;
          helix.move(self.progress);
        },
      },
    });
    // Softer hand-off from scrolling down to travelling sideways:
    // 1. while the chapter rises into view, its cards already drift in from the right (later cards a little more),
    //    so the motion bends into the sideways travel instead of switching direction at once;
    const intro = $('.panel--intro', track);
    const cardsIn = $$('[data-panel]', track);
    gsap.fromTo(cardsIn, { x: (i: number) => window.innerWidth * (0.06 + i * 0.035) }, {
      x: 0, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: '[data-hpin]', start: 'top 85%', end: 'top top', scrub: 1.4, invalidateOnRefresh: true },
    });
    // 2. the heading lingers: it leaves at about half speed and fades, instead of shooting off the screen.
    if (intro) gsap.to(intro, {
      x: () => intro.offsetWidth * 0.55, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: intro, containerAnimation: tween, start: 'left 6%', end: 'right 0%', scrub: true, invalidateOnRefresh: true },
    });
    // Keyboard: when Tab reaches a panel that is off to the side, scroll the page so it slides into view.
    const onFocus = (e: FocusEvent) => {
      const panel = (e.target as HTMLElement).closest<HTMLElement>('[data-panel]');
      const st = tween.scrollTrigger;
      if (!panel || !st) return;
      track.scrollLeft = 0; // the browser may try to scroll the track itself
      const x = Math.min(dist(), Math.max(0, panel.offsetLeft - window.innerWidth * 0.3));
      const y = st.start + x * SLOW;
      lenis ? lenis.scrollTo(y, { immediate: reduce }) : window.scrollTo(0, y);
    };
    track.addEventListener('focusin', onFocus);
    $$('[data-panel]').forEach((p) => {
      // The last panels never travel as far left as 55% (the track ends first), so their entrance
      // must finish where they actually stop — otherwise they stay half-faded and tilted.
      const endAt = () => {
        const stopLeft = ((p.offsetLeft - dist()) / window.innerWidth) * 100; // where the panel's left edge rests at the end
        return `left ${Math.min(90, Math.max(55, stopLeft + 3)).toFixed(1)}%`;
      };
      gsap.from(p, { opacity: 0.25, y: 50, rotate: 1.5, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 100%', end: endAt, scrub: true, invalidateOnRefresh: true } });
      const sig = $('.sigil', p);
      if (sig) {
        gsap.from(sig, { rotate: -40, scale: 0.8, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 100%', end: endAt, scrub: true, invalidateOnRefresh: true } });
        ScrollTrigger.create({ trigger: p, containerAnimation: tween, start: 'left 85%', once: true, onEnter: () => drawSigil(sig) });
      }
    });
  });
  mm.add('(max-width: 899px)', () => {
    gsap.set('[data-panel]', { opacity: 0, y: 40 });
    ScrollTrigger.batch('[data-panel]', { start: 'top 88%', once: true, onEnter: (b) => { gsap.to(b, { opacity: 1, y: 0, stagger: 0.08, duration: 1, ease: 'expo.out' }); b.forEach((p) => drawSigil(p.querySelector('.sigil'))); } });
  });

  /* Reveal batches */
  ScrollTrigger.batch('[data-reveal]', { start: 'top 88%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, stagger: 0.09, duration: 1.1, ease: 'expo.out' }) });
  ScrollTrigger.batch('[data-card]', {
    start: 'top 92%', once: true,
    onEnter: (b) => {
      gsap.to(b, { opacity: 1, y: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out' });
      const patches = b.map((c) => c.querySelector('.card__patch')).filter(Boolean) as Element[];
      gsap.fromTo(patches, { rotate: -100, scale: 0.55, opacity: 0, transition: 'none' }, { rotate: 0, scale: 1, opacity: 1, duration: 1.6, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,transition,opacity' });
    },
  });

  /* ── Micro-animations ── */
  // Decode: text stays hidden until it is really on screen, then decodes at once.
  // IntersectionObserver sees the real position, so it also works inside the pinned sideways track.
  $$('.chapter').forEach((ch) => {
    const span = $('span', ch);
    if (span) hideForDecode(span);
    onSeen(ch, () => { ch.classList.add('is-in'); if (span) revealDecode(span, 1.4); });
  });
  const DECODE = [
    // Only short labels decode. Titles and sentences appear plainly so they are quick to read.
    '.cell__k', '.console__bar .label', '.tk__gn', '.idcard__top .label', '.idcard__name', '.idcard__cap dt',
    '.card__kind', '.status', '.card__meta .label', '.card__more',
    '.dstat', '.also__k', '.frame figcaption span',
    '.mail__addr', '.foot__end', '.foot__h', '.foot__dl dt', '[data-decode]',
  ].join(',');
  $$(DECODE).forEach((el) => {
    if (el.childElementCount) return;
    hideForDecode(el);
    onSeen(el, () => revealDecode(el));
  });
  // Console corner brackets lock into place
  const cons = $('[data-console]');
  if (cons) gsap.from($$('.cb', cons), { scale: 2.2, opacity: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: cons, start: 'top 85%', once: true } });
  // the telemetry readouts switch on like the neon name
  if (cons && !reduce) neonOn($$<HTMLElement>('.console__title, .cell__v, .gauge__v, .gauge__arc', cons), cons);
  // Lists appear one item after another
  const staggerIn = (sel: string, trig: string) => {
    const items = $$(sel);
    if (!items.length) return;
    gsap.from(items, { opacity: 0, y: 14, duration: 0.8, stagger: 0.035, ease: 'expo.out', scrollTrigger: { trigger: trig, start: 'top 85%', once: true } });
  };
  staggerIn('.tk__g li', '.tk');
  staggerIn('.sw li', '.sw');
  staggerIn('.foot__col li, .foot__dl > div', '.foot__grid');
  staggerIn('.step__list li', '[data-route]');
  // Albums arrive one after another, like prints dealt onto a table
  gsap.from('[data-film] .album', { y: 50, rotate: 2, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-film]', start: 'top 85%', once: true } });

  /* Flight log rail */
  const tlRail = $('[data-tl-rail]');
  const tlHead = $('[data-tl-head]');
  const tlItems = $$('[data-tl-item]');
  // Measure once per layout (ScrollTrigger refresh), never inside the scroll handler: reading
  // offsetTop right after writing a transform forces the browser to lay out the page every frame.
  let tlRailH = 0, tlTops: number[] = [];
  const measureTL = () => { tlRailH = tlRail?.offsetHeight || 0; tlTops = tlItems.map((it) => it.offsetTop); };
  measureTL();
  ScrollTrigger.addEventListener('refresh', measureTL);
  gsap.to('[data-tl-fill]', {
    scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-tl]', start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
    onUpdate() {
      if (!tlRail) return;
      const h = tlRailH * this.progress();
      if (tlHead) {
        tlHead.style.transform = `translateY(${h}px)`;
        tlHead.classList.toggle('is-on', this.progress() > 0.005);
        tlHead.classList.toggle('is-docked', this.progress() > 0.985);
      }
      // rail starts 6px below the list top; a node sits 3px below its item's top
      tlItems.forEach((it, i) => {
        const lit = tlTops[i] + 3 <= 6 + h + 4;
        it.classList.toggle('is-lit', lit);
      });
    },
  });

  /* Trajectory: rail fills, craft descends, steps light up */
  const route = $('[data-route]');
  if (route) {
    const st = { trigger: route, start: 'top 62%', end: 'bottom 62%', scrub: 0.8 };
    const craft = $('[data-craft]')!;
    const steps = $$('[data-step]');
    const station = $('[data-station]');
    const status = $('[data-station-status]');
    const fuel = $('[data-fuel]');
    // Where the engine must stop: the pad deck is 56 drawing units (× --st-s) below the top of the station
    // (see Trajectory.astro). After the flip the engine sits 49px below the craft's top edge; the craft starts at top: -8px.
    let stepTops: number[] = [], landYc = 0;
    const measureRoute = () => {
      stepTops = steps.map((s) => s.offsetTop);
      const sc = station ? parseFloat(getComputedStyle(station).getPropertyValue('--st-s')) || 1 : 1;
      landYc = station ? station.offsetTop + 56 * sc - 49 + 8 : route.offsetHeight - 56;
    };
    measureRoute();
    ScrollTrigger.addEventListener('refreshInit', measureRoute);
    const landY = () => landYc;
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (v: number) => v * v * (3 - 2 * v);

    // After touchdown the station runs a short, timed sequence (not tied to scrolling):
    // touchdown → arm swings in → fuelling (gauge fills, tank drains) → ready.
    const timers: number[] = [];
    let landed = false, fuelRaf = 0;
    const setStatus = (t: string) => { if (status && status.textContent !== t) status.textContent = t; };
    const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const countFuel = (ms: number) => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = clamp01((t - t0) / ms);
        if (fuel) fuel.textContent = `${Math.round(100 * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2))}%`;
        if (k < 1) fuelRaf = requestAnimationFrame(tick);
      };
      fuelRaf = requestAnimationFrame(tick);
    };
    const land = () => {
      route.classList.add('is-landed', 'is-touch');
      setStatus('Touchdown');
      later(650, () => route.classList.remove('is-touch'));
      later(600, () => { route.classList.add('is-docked'); setStatus('Docking'); });
      later(1600, () => { route.classList.add('is-fueling'); setStatus('Refuelling'); countFuel(2400); });
      later(4100, () => { route.classList.remove('is-fueling'); route.classList.add('is-ready'); setStatus('Ready for the next mission'); });
    };
    const liftOff = () => {
      timers.splice(0).forEach(clearTimeout);
      cancelAnimationFrame(fuelRaf);
      route.classList.remove('is-landed', 'is-touch', 'is-docked', 'is-fueling', 'is-ready');
      if (fuel) fuel.textContent = '0%';
    };

    let lastNear = -1;
    const apply = (p: number) => {
      const yMax = landY();
      // Cruise down the rail, then slow down for the final approach (a soft landing).
      const y = p < 0.86 ? (p / 0.86) * 0.9 * yMax : (0.9 + 0.1 * (1 - Math.pow(1 - (p - 0.86) / 0.14, 3))) * yMax;
      // Flip manoeuvre: nose-down cruise becomes engine-down landing (like a reusable booster).
      const rot = 180 * ease(clamp01((p - 0.78) / 0.1));
      gsap.set(craft, { y, rotation: rot });
      const nose = y + 52;
      steps.forEach((s, i) => s.classList.toggle('is-lit', stepTops[i] + 4 <= nose));
      // How close the engine is to the deck: drives heat glow, blown sand and the dish tracking it.
      const near = Math.round(ease(clamp01((p - 0.88) / 0.1)) * 100) / 100;
      if (near !== lastNear) { route.style.setProperty('--near', String(near)); lastNear = near; }
      route.classList.toggle('is-final', p > 0.86);
      if (!landed) setStatus(p > 0.86 ? 'Final approach' : 'Standing by');
      const isLanded = p > 0.985;
      if (isLanded !== landed) {
        landed = isLanded;
        if (landed) land(); else { liftOff(); setStatus('Final approach'); }
      }
    };
    const state = { p: 0 };
    gsap.to(state, { p: 1, ease: 'none', scrollTrigger: { ...st, end: () => `+=${landY() + 40}`, invalidateOnRefresh: true }, onUpdate: () => apply(state.p) });
    gsap.to('[data-route-fill]', { scaleY: 1, ease: 'none', scrollTrigger: { ...st, end: () => `+=${landY() + 40}` } });
    apply(0);
  }

  /* Trajectory arrival: the planet's limb flattens as we descend onto it */
  const arrive = { trigger: '.traj', start: 'top bottom', end: 'top 12%', scrub: true };
  gsap.fromTo('[data-limb]', { scaleY: 1.3 }, { scaleY: 0.45, ease: 'none', scrollTrigger: arrive });
  gsap.fromTo('[data-limb-glow]', { scaleY: 1.4, opacity: 1 }, { scaleY: 0.6, opacity: 0.4, ease: 'none', scrollTrigger: arrive });
  gsap.from('.traj__body', { y: 120, ease: 'none', scrollTrigger: { trigger: '.traj', start: 'top bottom', end: 'top top', scrub: true } });

  /* Trajectory departure: dune ridges fall away at different speeds */
  const leave = { trigger: '.edge--bot', start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo('[data-dune="1"]', { scaleY: 0.85 }, { scaleY: 1.25, ease: 'none', scrollTrigger: leave });
  gsap.fromTo('[data-dune="2"]', { yPercent: 10 }, { yPercent: -16, ease: 'none', scrollTrigger: leave });
  gsap.fromTo('[data-dune="3"]', { yPercent: 22 }, { yPercent: -30, ease: 'none', scrollTrigger: leave });

  /* Return to launch: a little rocket lifts off from the button while the page flies back up */
  const launchBtn = $('[data-launch]');
  if (launchBtn) launchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const r = launchBtn.getBoundingClientRect();
    const rk = document.createElement('div');
    rk.className = 'liftoff';
    rk.innerHTML = '<svg viewBox="0 0 28 64"><path d="M14 0 C 16.5 4.5 19 9 19 18 L19 44 L9 44 L9 18 C 9 9 11.5 4.5 14 0 Z" fill="#ede5d5"/><path d="M9 34 L3 44 L3 48 L9 44 Z M19 34 L25 44 L25 48 L19 44 Z" fill="#e2793a"/><circle cx="14" cy="22" r="2.6" fill="#9cc3dd"/><path class="lf" d="M9.5 44.5 C 9.5 51 12 56 14 64 C 16 56 18.5 51 18.5 44.5 Z" fill="#ff9a45"/><path class="lf" d="M11.5 44.5 C 11.5 49 13 52 14 57 C 15 52 16.5 49 16.5 44.5 Z" fill="#fff1cf"/></svg>';
    rk.style.left = `${r.left + 24}px`;
    rk.style.top = `${r.top - 50}px`;
    document.body.appendChild(rk);
    gsap.timeline({ onComplete: () => rk.remove() })
      .from(rk, { y: 20, scale: 0.6, opacity: 0, duration: 0.35, ease: 'back.out(2)' })
      .to(rk, { x: '+=4', duration: 0.05, repeat: 5, yoyo: true })
      .to(rk, { y: -window.innerHeight - 200, duration: 1.4, ease: 'power3.in' });
    gsap.delayedCall(0.55, () => (lenis ? lenis.scrollTo(0, { duration: 2.6, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) }) : window.scrollTo(0, 0)));
  });

  /* Footer closing shot: the planet rises and the sunrise brightens */
  const fx = { trigger: '[data-horizon]', start: 'top bottom', end: 'bottom bottom', scrub: true };
  gsap.from('[data-fplanet]', { yPercent: 35, ease: 'none', scrollTrigger: fx });
  gsap.from('[data-sunrise]', { opacity: 0, scale: 0.6, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: fx });
}

/* Split section headings into masked lines */
function buildHeadings() {
  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => {
        const tw = gsap.from(self.lines, { yPercent: 115, duration: 1.25, stagger: 0.1, ease: 'expo.out', paused: true });
        onSeen(el, () => { tw.play(); self.lines.forEach((l, i) => gsap.delayedCall(i * 0.1, () => scramble(l, 1.2))); });
        return tw;
      },
    });
  });
}

/* Loader → ignition → letterbox opens → title */
function runIntro() {
  let seen = false;
  try { seen = sessionStorage.getItem('iu-launched') === '1'; sessionStorage.setItem('iu-launched', '1'); } catch {}

  // no masks: the neon glow needs room around each letter
  const titleSplit = SplitText.create('.hero__line', { type: 'chars', aria: 'hidden' });
  const lineChars = [...document.querySelectorAll<HTMLElement>('.hero__line')].map((l) => (titleSplit.chars as HTMLElement[]).filter((c) => l.contains(c)));
  const broken = brokenLetters(lineChars);
  if (fine) titleSplit.chars.forEach((c) => c.addEventListener('pointerenter', () => { delete (c as HTMLElement).dataset.final; scramble(c, 0.45); }));
  const tl = gsap.timeline();
  const loader = $('.loader');

  if (!seen && loader) {
    const count = $('[data-count]');
    const c = { v: 10 };
    gsap.set('.letterbox', { height: '50vh' });
    const sys = $('[data-sys]');
    const checks = ['Star tracker aligned', 'Spice levels nominal', 'Coffee reserves: sufficient', 'Recruiter mode: armed'];
    checks.forEach((line, i) => tl.add(() => { if (sys) { delete (sys as HTMLElement).dataset.final; sys.textContent = line; scramble(sys, 0.28); } }, i * 0.34));
    tl.to(c, { v: 0, duration: 1.3, ease: 'power2.in', onUpdate: () => count && (count.textContent = String(Math.ceil(c.v))) }, 0)
      .to('.loader__bar i', { scaleX: 1, duration: 1.3, ease: 'power2.in' }, 0)
      .add(() => { const p = $('.loader__count'); if (p) p.textContent = 'Ignition'; })
      .to('.loader__inner', { opacity: 0, y: -20, duration: 0.45, delay: 0.25 })
      .add(() => document.documentElement.classList.add('no-loader'))
      .to('.letterbox', { height: '9vh', duration: 1.6, ease: 'expo.inOut' });
  } else {
    loader?.remove();
    gsap.set('.letterbox', { height: '50vh' });
    tl.to('.letterbox', { height: '9vh', duration: 1.1, ease: 'expo.inOut' }, 0);
  }

  tl.from('.scene', { scale: 1.12, opacity: 0, duration: 2.2, ease: 'expo.out' }, seen ? 0 : '-=1.2')
    // the name switches on like a neon sign; the broken R, T and H struggle the most
    .add(neonStartup(titleSplit.chars as HTMLElement[], broken), '-=1.7')
    .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }, '-=1.0')
    // Animate the inner bar, not .top itself: .top's own transform is used to hide it on scroll.
    .from('.top__in', { y: -30, opacity: 0, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity' }, '<')
    // the title has landed: Cadet 2 can take his seat on the R
    .add(() => { document.documentElement.dataset.heroReady = '1'; document.dispatchEvent(new Event('hero:ready')); neonFlicker(broken); });
}


/* Disciplines progress: the ship spirals around the progress line (a helix seen from the side).
   y = A·sin(θ) is its height, cos(θ) its depth: positive = in front of the line, negative = behind it. */
function makeHelix(bar: HTMLElement | null, ship: HTMLElement | null) {
  const NS = 'http://www.w3.org/2000/svg';
  const back = bar?.querySelector<SVGSVGElement>('[data-hx="back"]');
  const front = bar?.querySelector<SVGSVGElement>('[data-hx="front"]');
  const TURNS = 3.5, A = 22, H = 40; // H = svg half height
  let W = 0, last = 0;
  const clips: SVGRectElement[] = [];
  const theta = (x: number) => (x / Math.max(1, W)) * TURNS * Math.PI * 2;
  const build = () => {
    if (!bar || !back || !front) return;
    W = bar.offsetWidth;
    clips.length = 0;
    [back, front].forEach((svg, k) => {
      svg.setAttribute('viewBox', `0 0 ${W} ${H * 2}`);
      const isFront = k === 1;
      // split the curve into the parts where it is in front of / behind the line
      let d = '', pen = false;
      for (let x = 0; x <= W; x += 3) {
        const t = theta(x), y = H - A * Math.sin(t), inFront = Math.cos(t) >= 0;
        if (inFront === isFront) { d += `${pen ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `; pen = true; } else pen = false;
      }
      const id = `hxc-${k}`;
      svg.innerHTML = `<defs><clipPath id="${id}"><rect x="0" y="0" width="0" height="${H * 2}"/></clipPath></defs><path class="hx__ghost" d="${d}"/><path class="hx__trail" d="${d}" clip-path="url(#${id})"/>`;
      clips.push(svg.querySelector('rect')!);
    });
    move(last);
  };
  const move = (p: number) => {
    last = p;
    if (!ship || !W) return;
    const x = p * W, t = theta(x);
    const y = -A * Math.sin(t);
    const depth = Math.cos(t);
    const slope = -A * Math.cos(t) * (TURNS * Math.PI * 2) / W; // dy/dx on screen
    const angle = (Math.atan(slope) * 180) / Math.PI;
    const scale = 0.84 + 0.16 * depth;
    ship.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    ship.classList.toggle('is-behind', depth < 0);
    clips.forEach((r) => r.setAttribute('width', String(Math.max(0, x))));
  };
  build();
  ScrollTrigger.addEventListener('refreshInit', () => requestAnimationFrame(build));
  addEventListener('resize', () => requestAnimationFrame(build));
  return { move };
}
