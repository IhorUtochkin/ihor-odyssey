// ─────────────────────────────────────────────────────────────
//  The crew: three Cadets and their little story.
//   · Cadet 01 (orange) holds on to the right edge of the screen in the hero. Scroll, and he loses his grip,
//     tumbles, steadies himself with his jetpack and floats along beside the content, swearing (censored).
//     At the footer he either jets to the edge and grabs it (*phew*) or runs out of fuel and drifts off.
//     Scroll back to the top and he flies back to his edge with the jetpack and catches it.
//   · Cadet 02 (ice blue) sits on the R of the name and enjoys the view.
//   · Cadet 03 (gold) hangs by one hand from the T, swinging like a pendulum.
//  They talk to each other one at a time, and turn their helmets to whoever is speaking.
//  All of it is off for visitors who prefer reduced motion.
// ─────────────────────────────────────────────────────────────
import { gsap } from 'gsap';
import { Rig, POSES, CADET, type Pose } from '../lib/cadet';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const wait = (s: number) => new Promise<void>((r) => gsap.delayedCall(s, r));
const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const isPhone = () => innerWidth < 700;
const censor = (t: string) => t.replace(/\[(.+?)\]/g, '<b>$1</b>');
const DEG = Math.PI / 180;

/* ───────────── Hover's speech (he is paused for now) ───────────── */
type Who = 'cadet' | 'hover';
const sayEls: Record<Who, HTMLElement | null> = { cadet: null, hover: null };
const sayT: Record<Who, number> = { cadet: 0, hover: 0 };
function say(who: Who, text: string, ms = 3000) {
  const el = sayEls[who];
  if (!el) return;
  el.innerHTML = censor(text);
  el.classList.add('is-on');
  clearTimeout(sayT[who]);
  sayT[who] = window.setTimeout(() => el.classList.remove('is-on'), ms);
}

/* ───────────── Crew chat: one voice at a time ─────────────
   A line stays up long enough to read (longer lines stay longer). While someone talks, the others
   turn their helmets towards the speaker. Remarks are dropped if someone else is talking;
   urgent lines (reactions) wait for their turn instead. */
type Id = 'c1' | 'c2' | 'c3';
interface Voice { bubble: HTMLElement; pos(): { x: number; y: number }; ok(): boolean; look?(x: number | null): void }
const voices: Partial<Record<Id, Voice>> = {};
let speaker: Id | null = null, speakUntil = 0, inScene = false;
const readTime = (t: string) => clamp(1300 + t.replace(/\[|\]/g, '').length * 58, 2200, 5400);
const busy = () => speaker !== null && performance.now() < speakUntil;
const others = (id: Id) => (Object.keys(voices) as Id[]).filter((o) => o !== id);
/* Keep a bubble fully on screen: measure where it would sit when fully open, slide it sideways if it
   would cross an edge, and point its tail at the cadet who speaks. The shift is applied with no
   transition, so the bubble never pops up off screen and slides in. */
function fitBubble(b: HTMLElement) {
  const host = b.parentElement; if (!host) return;
  const wasOn = b.classList.contains('is-on');
  b.style.transition = 'none';
  b.style.setProperty('--sx', '0px');
  b.classList.add('is-on');
  const r = b.getBoundingClientRect();
  if (!r.width) { if (!wasOn) b.classList.remove('is-on'); b.style.transition = ''; return; }
  const m = 10, vw = document.documentElement.clientWidth;
  let sx = 0;
  if (r.left < m) sx = m - r.left;
  else if (r.right > vw - m) sx = vw - m - r.right;
  if (r.width > vw - 2 * m) sx = m - r.left;
  const h = host.getBoundingClientRect();
  const tail = clamp(h.left + h.width / 2 - (r.left + sx), 16, r.width - 16);
  b.style.setProperty('--sx', `${Math.round(sx)}px`);
  b.style.setProperty('--tl', `${Math.round(tail)}px`);
  if (!wasOn) b.classList.remove('is-on');
  void b.offsetWidth; // apply the new position before the transition comes back
  b.style.transition = '';
}
function show(id: Id, text: string) {
  const v = voices[id]!, ms = readTime(text);
  v.bubble.innerHTML = censor(text);
  fitBubble(v.bubble);
  requestAnimationFrame(() => v.bubble.classList.add('is-on'));
  // the cadets keep moving while they talk, so keep the bubble on screen the whole time
  let keep = 0;
  const start = window.setTimeout(() => { keep = window.setInterval(() => fitBubble(v.bubble), 160); }, 500);
  speaker = id; speakUntil = performance.now() + ms;
  const p = v.pos();
  others(id).forEach((o) => voices[o]!.look?.(p.x));
  return new Promise<void>((res) => window.setTimeout(() => {
    window.clearTimeout(start); window.clearInterval(keep);
    v.bubble.classList.remove('is-on');
    if (speaker === id) { speaker = null; others(id).forEach((o) => voices[o]!.look?.(null)); }
    res();
  }, ms));
}
async function chat(id: Id, text: string, urgent = false) {
  const v = voices[id];
  if (!v || !v.ok()) return;
  if (!urgent && (busy() || inScene)) return;
  const t0 = performance.now();
  while (busy()) { if (performance.now() - t0 > 6000) return; await sleep(150); }
  if (!v.ok()) return;
  await show(id, text);
}
async function scene(lines: [Id, string][], urgent = false) {
  if (inScene || (!urgent && busy())) return;
  inScene = true;
  try {
    for (const [id, t] of lines) {
      const t0 = performance.now();
      while (busy()) { if (performance.now() - t0 > 6000) break; await sleep(150); }
      if (!voices[id]?.ok()) continue;
      await show(id, t);
      await sleep(420);
    }
  } finally { inScene = false; }
}

/** squash and stretch on click: a quick squash, then an elastic settle (no sudden jumps) */
function squash(el: Element, hop = 0) {
  gsap.killTweensOf(el);
  gsap.timeline()
    .to(el, { scaleX: 1.12, scaleY: 0.88, y: 0, duration: 0.1, ease: 'power2.out', transformOrigin: '50% 75%' })
    .to(el, { scaleX: 0.94, scaleY: 1.07, y: -hop, duration: 0.18, ease: 'power2.out' })
    .to(el, { scaleX: 1, scaleY: 1, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.38)' });
}

/* ───────────── Cadet 01 ───────────── */
const L: Record<string, string[]> = {
  peek: ['Oh. Hi. Don’t mind me.', 'Please don’t scroll. My grip is [*beep*] slipping…', 'Nice site, right? I’m just… hanging out.'],
  slip: ['No no no NO— [#@$%!]', 'WAIT— my [*beep*] glove!'],
  steady: ['Okay. Okay. Thrusters. I have those.', 'Stabilising… [*beep*] … stable-ish.'],
  regrab: ['Gotcha! [*phew*]', 'And… caught it. Nobody saw that.'],
  jet: ['Jetpack: ON. [*whoosh*]', 'Hold on— thrusters!', 'Coming back, coming back—'],
  cross: ['Coming through! [*beep*]', 'Mind the [#@$%!] astronaut!', 'Sorry— excuse me— [*bleep*]'],
  any: [
    'Who parked a [#@$%!] planet here?',
    '[*beep*] … sorry, solar wind.',
    'Houston, we have a [%&#!] problem.',
    'My visor is fogging up. [*bzzt*]',
    'Zero gravity, zero [*bleep*] given.',
    'Fudge-nuggets. Lost my tether again.',
    'Recruiters: he’s great. Now get me [*beep*] down.',
    'I scrolled so far my [%$#@] antenna hurts.',
  ],
  fast: ['Slow down, you [%$#@] speed demon!', 'Wheee— [*BLEEP*]!', 'My lunch is in orbit now. [#@!]'],
  click: ['Ow! Personal space! [*beep*]', 'Not the visor!', 'I bruise in zero-g, you know.', 'Do that again and I’m telling Ihor.'],
  clickHang: ['Hey! Don’t poke the hanging guy!', 'Careful! These are [*beep*] rental gloves!'],
  origin: ['Started with games. Same, buddy. [*beep*]'],
  missions: ['Ten missions? I’ve done ten [*beep*] laps already.'],
  disciplines: ['Six disciplines. I can’t even do one [%&#!] somersault on purpose.'],
  log: ['Experience. I have experience. In [*beep*] floating.'],
  trajectory: ['Sand. It gets [*everywhere*].', 'A ROCKET? Give me a [#@$%!] lift!'],
  'off-duty': ['WAIT. He beat MAGNUS?? The [f#@%]?!'],
  comms: ['Write to him. I would, but— [*gloves*].'],
  phew: ['[*phew*] … nobody saw that, right?'],
  fuel: ['Uh-oh. [*sputter*] … fuel?', 'Why is the [*beep*] gauge on E?!'],
  away: ['NOOOO— [#@$%&!!]', 'Tell Ihor I [*beep*] QUIT!', '[%$#@&!!!] …', 'I’ll be back. In about four [*beep*] light-years.'],
  refuel: ['Refuelled. Don’t ask how.', 'I’m back! Did you miss me? [*beep*]'],
};

type Mode = 'peek' | 'drift' | 'grab' | 'away';
export const cadetState = { x: 0, y: 0, w: 96, s: 1, mode: 'peek' as Mode, visible: true };

/* Jet exhaust puffs: a small pool of dots that the CSS fades out */
function makePuffs(n = 14) {
  const pool = Array.from({ length: n }, () => { const i = document.createElement('i'); i.className = 'jetpuff'; document.body.appendChild(i); return i; });
  let k = 0;
  return (x: number, y: number, dx: number, dy: number, size: number) => {
    const p = pool[k++ % n];
    p.style.transition = 'none';
    p.style.opacity = '0.75';
    p.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${(size * 0.35).toFixed(2)})`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      p.style.transition = 'transform 0.95s cubic-bezier(0.2, 0.6, 0.3, 1), opacity 0.95s ease-out';
      p.style.opacity = '0';
      p.style.transform = `translate3d(${(x + dx * 46 + rand(-8, 8)).toFixed(1)}px, ${(y + dy * 46 + rand(-8, 8)).toFixed(1)}px, 0) scale(${(size * 1.5).toFixed(2)})`;
    }));
  };
}

interface Flight { pts: Float32Array; cum: Float32Array; L: number; d: number; v: number; cruise: number; catchEdge: boolean }

/*  How he moves.
    · Floating: a very soft pull towards a spot in the empty margin beside the content, so he drifts slowly
      and keeps his momentum. Scrolling nudges him. Arms and legs hang loose and lag behind his turns.
    · Big moves (back to the hero edge, across the page, to the footer edge): a jetpack flight along a curve.
      He leans into the flight, the jetpack burns while he speeds up, then he coasts.
    · Holding on: his hands are fixed to the edge; his body swings a little after a catch. */
function startCadet() {
  const el = document.querySelector<HTMLElement>('[data-fly-cadet]');
  if (!el) return;
  const body = el.querySelector<HTMLElement>('.fly__body')!;
  const svg = body.querySelector('svg')!;
  const rig = new Rig(svg);
  const bubble = el.querySelector<HTMLElement>('[data-say]')!;
  const sub = document.body.classList.contains('sub');
  const puff = makePuffs();
  let w = body.offsetWidth || 96, h = (w * CADET.vh) / CADET.vw;
  addEventListener('resize', () => { w = body.offsetWidth || 96; h = (w * CADET.vh) / CADET.vw; });
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));

  const tsPeek = () => (isPhone() ? 0.9 : 1.1), tsFloat = () => (isPhone() ? 0.8 : 0.92);
  // where his right glove is in the hang pose (fraction of the box from its centre), so the hand sits on the screen edge
  const peekAnchor = () => ({ x: innerWidth + 3 - w / 2 - 0.31 * w * tsPeek(), y: innerHeight * 0.6 - h / 2 });
  const grabAnchor = () => ({ x: innerWidth + 3 - w / 2 - 0.31 * w * tsFloat(), y: innerHeight * 0.36 - h / 2 });

  let mode: Mode = sub ? 'drift' : 'peek';
  let gripped = !sub, flight: Flight | null = null;
  let x = 0, y = 0, vx = 0, vy = 0, pvy = 0, ay = 0, a = sub ? 0 : -6, va = 0, s = sub ? tsFloat() : tsPeek();
  if (!sub) { const p = peekAnchor(); x = p.x; y = p.y; } else { x = innerWidth * 0.08; y = innerHeight * 0.5; }
  let t = 0, lastY = scrollY, lastFast = 0, lastLine = 0, lastFlight = -9999;
  let panicUntil = 0, steadyUntil = 0, flinchUntil = 0, startleUntil = 0, sputterUntil = 0, fuelOut = false, awayT = 0;
  let sideLock = 0, side: 'left' | 'right' = 'right', lastSide = side, headLook: number | null = null, jet = 0, lastPuff = 0;
  const flags = { left: false, right: false };
  rig.snap(sub ? POSES.float : POSES.hang);

  voices.c1 = {
    bubble,
    pos: () => ({ x: x + w / 2, y }),
    ok: () => el.classList.contains('is-on') && s > 0.3 && x > -w && x < innerWidth + 10,
    look: (px) => { headLook = px === null ? null : clamp((px - (x + w / 2)) / 18, -26, 26); },
  };
  const talk = (text: string, urgent = false) => {
    const now = performance.now();
    if (!urgent && now - lastLine < 7000) return;
    lastLine = now;
    chat('c1', text, urgent);
  };
  const docH = () => document.documentElement.scrollHeight;
  const atBottom = () => scrollY + innerHeight >= docH() - 60;
  const leftBottom = () => scrollY + innerHeight < docH() - 400;
  const margin = () => {
    const W = innerWidth, pad = Math.min(56, Math.max(18, W * 0.04));
    const contentStart = Math.max(0, (W - 1240) / 2) + pad;
    return contentStart - 12 > w * s * 0.75 ? (contentStart - w) / 2 : 4 - w * 0.3;
  };
  const currentSection = () => {
    const mid = innerHeight * 0.5;
    for (let i = 0; i < sections.length; i++) { const r = sections[i].getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) return i; }
    return -1;
  };
  const driftAnchor = () => {
    const W = innerWidth, H = innerHeight, m = margin();
    const idx = currentSection();
    if (performance.now() > sideLock) side = idx < 0 ? side : idx % 2 === 0 ? 'right' : 'left';
    return side === 'left'
      ? { x: m, y: H * (0.42 + 0.2 * Math.sin(scrollY / 1400)) - h / 2 }
      : { x: W - w - m, y: H * (0.74 + 0.04 * Math.sin(scrollY / 1100)) - h / 2 };
  };

  /* ── jetpack flights along a gentle curve ── */
  const startFlight = (tx: number, ty: number, catchEdge: boolean, cruise: number) => {
    const x0 = x, y0 = y, dx = tx - x0, dy = ty - y0, dist = Math.hypot(dx, dy) || 1;
    let nx = -dy / dist, ny = dx / dist;
    const midx = (x0 + tx) / 2, midy = (y0 + ty) / 2;
    if (nx * (innerWidth / 2 - midx) + ny * (innerHeight / 2 - midy) < 0) { nx = -nx; ny = -ny; } // bow towards the middle of the screen
    const b = Math.min(160, dist * 0.2);
    const c1x = x0 + dx * 0.3 + nx * b + vx * 0.3, c1y = y0 + dy * 0.3 + ny * b + vy * 0.3;
    const c2x = x0 + dx * 0.72 + nx * b * 0.7, c2y = y0 + dy * 0.72 + ny * b * 0.7;
    const N = 48, pts = new Float32Array(N * 2), cum = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), m = 1 - u;
      pts[i * 2] = m * m * m * x0 + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * tx;
      pts[i * 2 + 1] = m * m * m * y0 + 3 * m * m * u * c1y + 3 * m * u * u * c2y + u * u * u * ty;
      cum[i] = i ? cum[i - 1] + Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]) : 0;
    }
    flight = { pts, cum, L: cum[N - 1], d: 0, v: Math.min(Math.hypot(vx, vy), cruise * 0.4), cruise, catchEdge };
    gripped = false; lastFlight = performance.now();
  };
  const at = (f: Flight, d: number) => {
    const { cum, pts } = f; let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < d) lo = mid; else hi = mid; }
    const seg = cum[hi] - cum[lo] || 1, k = clamp((d - cum[lo]) / seg, 0, 1);
    const tx = pts[hi * 2] - pts[lo * 2], ty = pts[hi * 2 + 1] - pts[lo * 2 + 1], tl = Math.hypot(tx, ty) || 1;
    return { x: pts[lo * 2] + tx * k, y: pts[lo * 2 + 1] + ty * k, tx: tx / tl, ty: ty / tl };
  };
  let flightPose: 'jet' | 'reach' = 'jet', heading = 0;
  const stepFlight = (dt: number) => {
    const f = flight!, rem = f.L - f.d;
    let acc = 0;
    if (f.catchEdge) acc = rem > 170 ? (f.v < f.cruise ? 560 : 0) : (f.v > f.cruise * 0.5 ? -260 : 0);
    else { const brake = (f.v * f.v) / (2 * 340); acc = rem <= brake + 6 ? -340 : f.v < f.cruise ? 480 : 0; }
    f.v = Math.max(f.catchEdge ? 90 : 12, f.v + acc * dt);
    f.d = Math.min(f.L, f.d + f.v * dt);
    const p = at(f, f.d);
    vx = (p.x - x) / Math.max(dt, 1e-3); vy = (p.y - y) / Math.max(dt, 1e-3);
    x = p.x; y = p.y;
    heading = Math.atan2(p.tx, -p.ty) / DEG;
    jet = acc > 0 ? 1 : acc < 0 ? (f.catchEdge ? 0 : 0.4) : 0.32; // full burn to speed up, a low burn to cruise
    flightPose = f.catchEdge && rem < 190 ? 'reach' : 'jet';
    if (f.d >= f.L - 0.5) {
      flight = null; jet = 0;
      if (f.catchEdge) {
        gripped = true; vx = vy = 0;
        va += clamp(f.v * 0.09, 6, 26); // the catch swings him a little
        squash(svg);
        if (mode === 'peek') { talk(pick(L.regrab), true); window.setTimeout(() => chat('c2', 'Welcome back, buddy.', true), 400); }
        if (mode === 'grab') window.setTimeout(() => talk(pick(L.phew), true), 900);
      } else { vx = p.tx * f.v * 0.5; vy = p.ty * f.v * 0.5; }
    }
  };

  const setMode = (m: Mode) => {
    if (m === mode) return;
    const prev = mode;
    mode = m; cadetState.mode = m;
    document.dispatchEvent(new CustomEvent('cadet:mode', { detail: { m, prev } }));
    const now = performance.now();
    if (m === 'drift' && (prev === 'peek' || prev === 'grab')) {
      // he lets go: a soft push off the edge and a slow tumble, then the jetpack steadies him
      flight = null; gripped = false;
      vx = -46; vy = 22; va = -26; panicUntil = now + 1900; steadyUntil = now + 2700; sideLock = now + 7000; side = 'right';
      if (prev === 'peek') scene([['c1', pick(L.slip)], ['c3', 'Should we help?'], ['c2', 'Nah. He has a jetpack.']], true);
      else talk(pick(L.slip), true);
      window.setTimeout(() => mode === 'drift' && Math.random() < 0.5 && talk(pick(L.steady), true), 2400);
    }
    if (m === 'drift' && prev === 'away') { fuelOut = false; talk(pick(L.refuel), true); const d = driftAnchor(); startFlight(d.x, d.y, false, 320); }
    if (m === 'peek') { const p = peekAnchor(); startFlight(p.x, p.y, true, isPhone() ? 300 : 400); talk(pick(L.jet), true); window.setTimeout(() => chat('c3', 'Show-off.'), 900); }
    if (m === 'grab') { const p = grabAnchor(); startFlight(p.x, p.y, true, 320); }
    if (m === 'away') {
      flight = null; gripped = false; awayT = 0; sputterUntil = now + 1900; panicUntil = now + 12000;
      talk(pick(L.fuel), true);
      window.setTimeout(() => {
        if (mode !== 'away') return;
        fuelOut = true;
        let i = 0;
        const next = () => { if (mode !== 'away' || i >= L.away.length) return; talk(L.away[i++], true); window.setTimeout(next, 3000); };
        next();
      }, 1900);
    }
  };

  /* ── limb targets: a relaxed float with slow, independent drifts; limbs lag behind turns and pushes ── */
  const target: Pose = { ...POSES.float };
  const limbs = (now: number) => {
    const panic = now < panicUntil || now < startleUntil || (mode === 'away' && fuelOut);
    const f = panic ? 2.6 : 1, amp = panic ? 2.0 : 1;
    const lagR = clamp(-va * 0.35, -26, 26);        // turning: arms and legs trail behind
    const lagY = clamp(ay * 0.035, -22, 22);         // pushed up: arms swing down, and the other way round
    const base = now < startleUntil ? POSES.startle : panic ? POSES.flail : POSES.float;
    target.body = base.body;
    target.shL = base.shL + amp * 11 * Math.sin(t * 0.9 * f) + lagR - lagY;
    target.elL = base.elL + amp * 9 * Math.sin(t * 1.3 * f + 1);
    target.shR = base.shR + amp * 11 * Math.sin(t * 0.8 * f + 2) + lagR + lagY;
    target.elR = base.elR + amp * 9 * Math.sin(t * 1.1 * f + 3);
    target.hipL = base.hipL + amp * 7 * Math.sin(t * 0.7 * f + 0.5) + lagR * 0.5;
    target.knL = base.knL + amp * 9 * Math.sin(t * 0.9 * f + 2.2);
    target.hipR = base.hipR + amp * 7 * Math.sin(t * 0.6 * f + 1.4) + lagR * 0.5;
    target.knR = base.knR + amp * 9 * Math.sin(t * 1.05 * f + 0.3);
    target.head = base.head + 5 * Math.sin(t * 0.45) + (headLook ?? 0);
  };

  gsap.ticker.add((_time, deltaMs) => {
    if (document.hidden) return;
    const dt = Math.min(0.05, deltaMs / 1000), now = performance.now();
    t += dt;
    const W = innerWidth, H = innerHeight;
    const dy = scrollY - lastY; lastY = scrollY;

    // where are we in the story?
    if (!sub && scrollY <= H * 0.06) setMode('peek');
    else if (atBottom()) { if (mode !== 'grab' && mode !== 'away') setMode(Math.random() < 0.5 ? 'grab' : 'away'); }
    else if (mode === 'peek' || ((mode === 'grab' || mode === 'away') && leftBottom())) setMode('drift');

    let ka = 1.2, ca = 1.0, aTarget = 8 * Math.sin(t * 0.27) + 5 * Math.sin(t * 0.61), amax = 36;
    let ts = tsFloat();
    if (flight) {
      stepFlight(dt);
      ts = mode === 'peek' ? tsPeek() : tsFloat();
      ka = 16; ca = 7; amax = 140;
      aTarget = flightPose === 'reach' ? -8 : clamp(heading, -62, 62) * (jet > 0.5 ? 1 : 0.45);
      rig.pose(flightPose === 'reach' ? { ...POSES.reach, head: -6 } : {
        ...POSES.jet,
        hipL: 4 + clamp(jet * 10, 0, 10), knL: -8 - jet * 14, hipR: -4 + jet * 6, knR: 8 + jet * 14,
        shL: 20 + jet * 10 + 6 * Math.sin(t * 3), shR: -20 - jet * 10 + 6 * Math.sin(t * 3.4), head: (headLook ?? 0) * 0.5,
      });
    } else if (gripped) {
      const p = mode === 'grab' ? grabAnchor() : peekAnchor();
      ts = mode === 'peek' ? tsPeek() : tsFloat();
      x += (p.x - x) * Math.min(1, dt * 12); y += (p.y - y) * Math.min(1, dt * 12);
      vx = vy = 0;
      ka = 9; ca = 1.6; aTarget = -6 + 2 * Math.sin(t * 0.8); amax = 60; // low damping: a catch swings a bit
      const flinch = now < flinchUntil;
      rig.pose({
        ...POSES.hang,
        shL: flinch ? 40 + 14 * Math.sin(t * 9) : POSES.hang.shL + 2 * Math.sin(t * 0.9),
        elL: flinch ? 34 : POSES.hang.elL,
        shR: POSES.hang.shR + 2 * Math.sin(t * 0.7),
        hipL: 6 + 7 * Math.sin(t * 1.5) - va * 0.4, knL: -4 + 9 * Math.sin(t * 1.5 + 0.7),
        hipR: -6 + 7 * Math.sin(t * 1.8 + 1) - va * 0.4, knR: 8 + 9 * Math.sin(t * 1.8 + 1.6),
        head: POSES.hang.head + 4 * Math.sin(t * 0.5) + (headLook ?? 0),
      });
    } else {
      // floating
      let ax = x, ayy = y, k = 0.5, c = 0.9, vmax = 80;
      if (mode === 'away') {
        awayT += dt;
        ax = W * 0.78; ayy = H * 0.1; k = 0.25; c = 0.5; vmax = 60;
        aTarget = a + 30; amax = 30;
        s = Math.max(0.06, tsFloat() * (1 - awayT * 0.09));
      } else if (mode === 'drift') {
        const d = driftAnchor(); ax = d.x; ayy = d.y;
        if (side !== lastSide) { lastSide = side; if (Math.random() < 0.5) talk(pick(L.cross)); }
        const far = Math.hypot(ax - x, ayy - y);
        if (far > Math.max(240, W * 0.22) && now > panicUntil && now - lastFlight > 2500) startFlight(ax, ayy, false, isPhone() ? 180 : 230);
      }
      if (!flight) {
        vx += ((ax - x) * k - vx * c) * dt;
        vy += ((ayy - y) * k - vy * c) * dt;
        if (mode === 'drift') { vy -= clamp(dy, -30, 30) * 0.12; va += clamp(dy, -30, 30) * 0.06; }
        const sp = Math.hypot(vx, vy);
        if (sp > vmax) { vx *= vmax / sp; vy *= vmax / sp; }
        x += vx * dt; y += vy * dt;
        // the steadying burn after a slip: a short puff that stops the tumble
        if (now < steadyUntil && now > panicUntil - 300) { jet = 0.55; ka = 6; ca = 4; aTarget = 0; vx *= 0.97; vy *= 0.97; } else jet = 0;
        if (mode === 'away' && now < sputterUntil) jet = Math.random() < 0.45 ? 0.9 : 0; // sputtering…
        limbs(now);
        rig.pose(target);
      }
    }
    if (mode !== 'away') s += (ts - s) * Math.min(1, dt * 3);
    y = clamp(y, 70 - h * 0.3, H - h * 0.55);

    // body rotation: a soft spring, capped so he never spins fast
    va += ((wrapDeg(aTarget - a)) * ka - va * ca) * dt;
    va = clamp(va, -amax, amax);
    a += va * dt;

    ay = ay * 0.85 + ((vy - pvy) / Math.max(dt, 1e-3)) * 0.15; pvy = vy;
    rig.step(dt, gripped ? 70 : flight ? 55 : 38, 0.7);
    rig.setJet(jet > 0 ? jet * (0.82 + 0.18 * Math.random()) : 0);

    // exhaust puffs from the two nozzles
    if (jet > 0.3 && now - lastPuff > 70) {
      lastPuff = now;
      const k = (w / CADET.vw) * s, r = a * DEG, cs = Math.cos(r), sn = Math.sin(r);
      const cx = x + w / 2, cy = y + h / 2, ex = -sn, ey = cs; // exhaust direction: out of his feet
      for (const lx of [-22, 22]) {
        const ox = lx * k, oy = 58 * k;
        puff(cx + ox * cs - oy * sn - 5, cy + ox * sn + oy * cs - 5, ex, ey, jet * (isPhone() ? 0.7 : 1));
      }
    }

    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    body.style.transform = `rotate(${a.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    const left = x > W * 0.6, right = x < W * 0.25;
    if (left !== flags.left) { flags.left = left; el.classList.toggle('say-left', left); }
    if (right !== flags.right) { flags.right = right; el.classList.toggle('say-right', right); }
    Object.assign(cadetState, { x, y, w: w * s, s, visible: s > 0.3 });
    if (mode === 'drift' && !flight && Math.abs(dy) > 70 && now - lastFast > 14000) { lastFast = now; talk(pick(L.fast), true); }
  });
  el.classList.add('is-on');

  // a remark per section as you arrive, and the odd one in between
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting || mode !== 'drift') return;
    const id = (e.target as HTMLElement).id;
    talk(pick(L[id] && Math.random() < 0.75 ? L[id] : L.any));
  }), { threshold: 0.3 });
  sections.forEach((sec) => io.observe(sec));
  const chatter = () => { if (mode === 'drift' && !document.hidden) talk(pick(L.any)); window.setTimeout(chatter, rand(18000, 30000)); };
  window.setTimeout(chatter, 20000);

  body.addEventListener('click', (e) => {
    const now = performance.now();
    squash(svg);
    if (gripped) { flinchUntil = now + 900; va += 14; talk(pick(L.clickHang), true); return; }
    if (flight) { talk('Not now! I’m [*beep*] driving!', true); return; }
    // a startle: arms and legs spread, a soft push away from your finger
    startleUntil = now + 650;
    const dir = Math.sign(x + w / 2 - e.clientX) || 1;
    vx += dir * 45; vy -= 18; va += -dir * 16;
    talk(pick(L.click), true);
  });
}
const wrapDeg = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/* ───────────── Hover ───────────── */
const H_LINES = {
  shoo: ['Hey! I was filming that.', 'Fine. I’ll be back. Probably.', 'Rude. Very rude.', 'Battery at 4%. Just kidding. [Bzzz.]'],
  tease: ['[Haha!] Smile, you’re floating.', '[Hahaha] — this one’s going on the CV.', 'Hold still! …oh right, you can’t. [Haha.]', '[Haha.] 10/10 flailing form.', 'Say cheese! Or [*beep*]. Either works.', 'Slow-mo replay! [Hahaha]'],
  peek: ['[Haha], he’s stuck.', 'Grip strength: 2 out of 10. [Haha.]'],
  you: ['Smile. You are on the mission log.', 'Got you. [Click.]'],
};

function startHover() {
  const el = document.querySelector<HTMLElement>('[data-fly-hover]');
  if (!el) return;
  const body = el.querySelector<HTMLElement>('.fly__body')!;
  const pos = { x: -160, y: innerHeight * 0.3, s: 1, r: 0 };
  let behind = false, busy = 0, shownBehind = false;
  let bw = body.offsetWidth || 96;
  addEventListener('resize', () => { bw = body.offsetWidth || 96; });
  const size = () => ({ w: bw, h: bw * 0.58 });
  const render = () => {
    el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${pos.r.toFixed(1)}deg) scale(${pos.s.toFixed(3)})`;
    if (behind !== shownBehind) { shownBehind = behind; el.classList.toggle('is-behind', behind); }
  };
  const tween = (v: gsap.TweenVars) => new Promise<void>((r) => gsap.to(pos, { ...v, onUpdate: render, onComplete: () => r() }));
  const go = (x: number, y: number, extra: gsap.TweenVars = {}) => {
    const d = Math.hypot(x - pos.x, y - pos.y);
    gsap.to(pos, { r: Math.max(-26, Math.min(26, (x - pos.x) * 0.05)), duration: 0.18, ease: 'power2.out', onUpdate: render });
    return tween({ x, y, duration: Math.max(0.32, d / (isPhone() ? 900 : 1500)), ease: 'power3.inOut', ...extra }).then(() => { gsap.to(pos, { r: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)', onUpdate: render }); });
  };
  const spot = () => { const { w, h } = size(); return { x: rand(16, innerWidth - w - 16), y: rand(96, innerHeight - h - 40) }; };
  const jitter = async (n: number) => { for (let i = 0; i < n; i++) await tween({ x: pos.x + rand(-10, 10), y: pos.y + rand(-8, 8), duration: rand(0.25, 0.6), ease: 'sine.inOut' }); };
  const snap = () => { body.classList.remove('is-snap'); void body.offsetWidth; body.classList.add('is-snap'); window.setTimeout(() => body.classList.remove('is-snap'), 700); };
  const cadetHere = () => cadetState.visible && (cadetState.mode === 'drift' || cadetState.mode === 'peek' || cadetState.mode === 'grab');

  // circle around Cadet (wherever he drifts) and take photos, laughing
  const tease = async () => {
    if (!cadetHere()) return;
    behind = false;
    const c = () => ({ cx: cadetState.x + cadetState.w / 2 - bw / 2, cy: cadetState.y + cadetState.w * 0.7 - bw * 0.29 });
    let { cx, cy } = c();
    await go(cx + 110, cy - 50);
    const st = { a: -0.4 }, R = isPhone() ? 70 : 105;
    let snapped = false;
    await new Promise<void>((res) => gsap.to(st, {
      a: Math.PI * 2 - 0.4, duration: 2.8, ease: 'sine.inOut',
      onUpdate: () => {
        ({ cx, cy } = c());
        pos.x = cx + Math.cos(st.a) * R; pos.y = cy + Math.sin(st.a) * R * 0.55; pos.r = Math.sin(st.a) * 14;
        if (!snapped && st.a > Math.PI * 0.9) { snapped = true; snap(); say('hover', pick(cadetState.mode === 'peek' ? H_LINES.peek : H_LINES.tease), 2600); }
        render();
      },
      onComplete: () => res(),
    }));
    gsap.to(pos, { r: 0, duration: 0.4, onUpdate: render });
  };

  const actions: [number, () => Promise<void>][] = [
    [34, async () => { const p = spot(); await go(p.x, p.y); await jitter((Math.random() * 3) | 0); }],
    [26, tease],
    [8, async () => {
      const { w } = size();
      await go(innerWidth / 2 - w / 2 + rand(-80, 80), innerHeight * 0.42);
      await tween({ s: isPhone() ? 1.9 : 2.8, duration: 0.5, ease: 'back.out(1.6)' });
      await wait(0.5); snap(); if (Math.random() < 0.5) say('hover', pick(H_LINES.you)); await wait(0.9);
      const p = spot();
      gsap.to(pos, { s: 1, duration: 0.45, ease: 'power3.in', onUpdate: render });
      await go(p.x, p.y);
    }],
    [14, async () => {
      behind = true; render();
      gsap.to(pos, { s: 0.6, duration: 0.4, onUpdate: render });
      for (let i = 0; i < 3; i++) { const p = spot(); await go(p.x, p.y); await wait(rand(0.4, 1.2)); }
      behind = false;
      await tween({ s: 1, duration: 0.5, ease: 'back.out(2)' });
    }],
    [8, async () => {
      if (!matchMedia('(pointer: fine)').matches) return;
      let mx = pos.x, my = pos.y;
      const move = (e: PointerEvent) => { mx = e.clientX + 30; my = e.clientY - 70; };
      addEventListener('pointermove', move);
      const t0 = performance.now();
      while (performance.now() - t0 < 2600) await tween({ x: mx, y: Math.max(90, my), r: Math.max(-20, Math.min(20, (mx - pos.x) * 0.08)), duration: 0.2, ease: 'power1.out' });
      removeEventListener('pointermove', move);
      gsap.to(pos, { r: 0, duration: 0.4, onUpdate: render });
    }],
    [8, async () => {
      const { w } = size(), left = Math.random() < 0.5;
      await go(left ? -w * 0.45 : innerWidth - w * 0.55, rand(120, innerHeight - 160));
      gsap.to(pos, { r: left ? 18 : -18, duration: 0.3, onUpdate: render });
      await wait(rand(1, 1.8));
    }],
    [6, async () => { for (let i = 0; i < 7; i++) await tween({ x: pos.x + rand(-14, 14), y: pos.y + rand(-10, 10), r: rand(-12, 12), duration: 0.07 }); gsap.to(pos, { r: 0, duration: 0.3, onUpdate: render }); }],
  ];
  const total = actions.reduce((a, [w]) => a + w, 0);
  const choose = () => { let n = Math.random() * total; for (const [w, f] of actions) { if ((n -= w) < 0) return f; } return actions[0][1]; };

  (async () => {
    await wait(document.body.classList.contains('sub') ? 1.5 : 5);
    el.classList.add('is-on');
    await go(innerWidth * 0.7, innerHeight * 0.3);
    for (;;) {
      if (document.hidden || busy) { await wait(0.5); continue; }
      await choose()();
      await wait(rand(0.2, 1.1));
    }
  })();

  const interrupt = async (fn: () => Promise<void>) => { const id = ++busy; gsap.killTweensOf(pos); behind = false; await fn(); if (busy === id) busy = 0; };
  document.querySelectorAll<HTMLElement>('.frame, .pgal__f').forEach((f) => f.addEventListener('mouseenter', () => interrupt(async () => {
    const r = f.getBoundingClientRect(), { w } = size();
    gsap.to(pos, { s: 1, duration: 0.3, onUpdate: render });
    await go(Math.min(innerWidth - w - 10, r.right - w * 0.6), Math.max(90, r.top - 30));
    snap(); await wait(0.8);
  })));
  body.addEventListener('click', () => interrupt(async () => {
    say('hover', pick(H_LINES.shoo));
    const away = pos.x < innerWidth / 2 ? innerWidth + 200 : -220;
    gsap.to(pos, { s: 1, duration: 0.2, onUpdate: render });
    await go(away, pos.y - 80);
    await wait(2.6);
    const p = spot(); await go(p.x, p.y);
  }));
}


/* ───────────── Cadets 02 and 03 in the hero ─────────────
   02 sits on the R (the last letter of the first line), 03 hangs by one hand from the T (second letter of the
   second line). Both are placed once per resize, never per frame, and only animate while the hero is on screen. */
const SCENES: [Id, string][][] = [
  [['c3', 'Can someone pull me up?'], ['c2', 'Busy. Admiring the view.'], ['c1', 'I would, but I’m [*beep*] comfortable.']],
  [['c2', 'Nice view, huh?'], ['c3', 'Can’t see it. Hanging. By ONE hand.'], ['c1', 'Try TWO hands, rookie. [*beep*]']],
  [['c3', 'My arm is getting [*bleep*] tired.'], ['c2', 'Swap arms.'], ['c3', 'HOW?!']],
  [['c1', 'Why did I get the H?'], ['c2', 'H for Hero.'], ['c1', 'H for [*beep*] Hard seat.']],
  [['c3', 'Is Ihor hiring? I can hang around.'], ['c1', '[*groan*]'], ['c2', 'He’s been saving that one.']],
  [['c2', 'This R is very comfortable.'], ['c1', 'The H is fine too.'], ['c3', 'This T is NOT.']],
  [['c1', 'Nice site, right? We’re just… hanging out.'], ['c3', 'Literally.'], ['c2', 'Speak for yourself. I’m sitting.']],
  [['c3', 'Fun fact: T stands for “Terrifying”.'], ['c2', 'It stands for Utochkin.'], ['c3', 'That’s a U.']],
  [['c2', 'Shh. The view is loading.'], ['c1', 'It’s a [*beep*] website.'], ['c2', 'Shh.']],
  [['c1', 'Who parked a [#@$%!] planet here?'], ['c2', 'It’s a moon.'], ['c1', 'Who parked a [#@$%!] moon here?']],
  [['c1', 'Zero gravity, zero [*bleep*] given.'], ['c3', 'Easy for you to say. You’re not hanging by ONE hand.']],
  [['c1', 'Recruiters: he’s great. Now get Cadet 3 [*beep*] down.'], ['c3', 'Thank you!'], ['c1', 'After lunch.']],
];
const C1_CLICK = ['Ow! Personal space! [*beep*]', 'Not the visor!', 'Hey! I’m sitting here!', 'Do that again and I’m telling Ihor.'];
const C2_CLICK = ['Hi! Comfy R, right?', 'Don’t push me. I’m not him.', 'Careful. One of us has to stay on the name.'];
const C3_CLICK = ['Don’t tickle me! ONE hand here!', 'Whoa— [*beep*] —I’m good. I’m good.', 'Not helping! [#@$%!]'];

/** rotate a point (px,py) by deg around (cx,cy) */
const rot = (px: number, py: number, cx: number, cy: number, deg: number) => {
  const r = deg * DEG, c = Math.cos(r), s = Math.sin(r);
  return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c];
};

function startHeroCrew() {
  const c2 = document.querySelector<HTMLElement>('[data-cadet2]');
  const c3 = document.querySelector<HTMLElement>('[data-cadet3]');
  const c1 = document.querySelector<HTMLElement>('[data-cadet1]');
  const lines = document.querySelectorAll<HTMLElement>('[data-hero-line]');
  if (!c1 || !c2 || !c3 || lines.length < 2) return;
  const b1 = c1.querySelector<HTMLElement>('.cadet__btn')!, s1 = b1.querySelector('svg')!, r1 = new Rig(s1);
  const b2 = c2.querySelector<HTMLElement>('.cadet__btn')!, b3 = c3.querySelector<HTMLElement>('.cadet__btn')!;
  const s2 = b2.querySelector('svg')!, s3 = b3.querySelector('svg')!;
  const swing = c3.querySelector<HTMLElement>('[data-swing]')!;
  const r2 = new Rig(s2), r3 = new Rig(s3);
  const orbiter = document.getElementById('orbiter');
  let inView = true, seated = false, t = 0;
  let look1: number | null = null, happy1 = 0, look2: number | null = null, look3: number | null = null, happyUntil = 0, pointUntil = 0, waveUntil = 0;
  let w = 80, h = 93;

  // where Cadet 03's hand is (viewBox units), from the shape of his arm in the hang1 pose
  const arm3 = 1.45, U = 19 * arm3, F = 17 * arm3, hp = POSES.hang1;
  const [ex, ey] = rot(CADET.shoulderR[0], CADET.shoulderR[1] + U, CADET.shoulderR[0], CADET.shoulderR[1], hp.shR);
  const [gx, gy] = rot(ex, ey + F + 5, ex, ey, hp.shR + hp.elR);
  // he hangs with his centre of mass under his hand
  // (the true balance angle would tilt him ~35°; less than half of that reads better with his big helmet)
  const eq = -0.48 * Math.atan2(gx - 100, 118 - gy) / DEG;
  let th = 0, om = 0, nextKick = 3;

  // one letter of a line. If the letters are not split into elements (some browsers, or before the intro has run),
  // fall back to measuring the letter's text directly, so the crew still finds its seats.
  /* ── Cadet 01's activities on the H crossbar. He takes turns; a click moves him on to the next one. ── */
  type Act = 'nap' | 'lean' | 'fish' | 'pullup';
  // fishing was the keeper; the other activities stay in the code for later
  const ACTS: Act[] = ['fish'];
  const ACT_LINE: Record<Act, string> = { nap: 'Five minutes. Just five.', lean: 'Ahh. That’s better.', fish: 'Time to catch some stars.', pullup: 'Gym time. Don’t watch.' };
  const FISH_LINES = ['Caught a star! …a tiny one.', 'Tiny. Throw it back.', 'Catch and release. Very ethical.'];
  const COUNT = ['One.', 'Two.', 'Three.', 'Four…', 'Five… [*beep*]', 'Six… [#@$%!]', 'Seven and a… half.'];
  let act: Act = 'fish', actSince = 0, wakeOK = false, napTalked = false;
  const hg = { postL: 0, postR: 0, cx: 0, bar: 0, barB: 0, fs: 100, w: 80, h: 93 };
  const pose1 = c1.querySelector<HTMLElement>('[data-pose]')!;
  const zzz = c1.querySelector<HTMLElement>('.cadet__zzz')!;
  const fishLine = c1.querySelector<SVGPathElement>('[data-fishline]')!, bob = c1.querySelector<SVGCircleElement>('[data-bob]')!, star = c1.querySelector<SVGPathElement>('[data-star]')!;
  const fish = { depth: 0, reel: 0, star: 0, starFall: 0, next: 8, lift: 0 };
  const pull = { phase: 'rest' as 'up' | 'hold' | 'down' | 'rest' | 'break', t: 0, n: 0, k: 0 };
  const vrot = (x: number, y: number, deg: number) => { const r = deg * DEG, c = Math.cos(r), sn = Math.sin(r); return [x * c - y * sn, x * sn + y * c]; };
  // where a hand (or the rod tip) is, in drawing units, from the current joint angles
  const handAt = (side: 'L' | 'R', extra?: [number, number]) => {
    const b = r1.get('body'), sh = r1.get(side === 'L' ? 'shL' : 'shR'), el = r1.get(side === 'L' ? 'elL' : 'elR');
    const S = side === 'L' ? CADET.shoulderL : CADET.shoulderR;
    const [sx, sy] = rot(S[0], S[1], CADET.waist[0], CADET.waist[1], b);
    const [ux, uy] = vrot(0, 19, b + sh);
    const [fx, fy] = vrot(...(extra ?? [0, 22]), b + sh + el);
    return [sx + ux + fx, sy + uy + fy];
  };
  const HAND_Y0 = 108 - 41 * Math.cos(15 * DEG); // hands' height with straight arms in the pull-up pose
  function layout1() {
    const { w: W1, h: H1 } = hg, k = W1 / CADET.vw;
    gsap.set(pose1, { clearProps: 'transform' });
    zzz.style.display = 'none';
    if (act === 'nap') {
      // on his back along the bar, head to the left: turned a quarter around the point under his shoulder blades
      const Px = hg.cx + 18.5 * k, ox = (64 - CADET.x0) * k, oy = (128 - CADET.y0) * k;
      c1.style.left = `${Px - ox}px`; c1.style.top = `${hg.bar - oy}px`;
      pose1.style.transformOrigin = `${ox}px ${oy}px`;
      pose1.style.transform = 'rotate(-90deg)';
      zzz.style.display = '';
      zzz.style.left = `${ox - 70 * k}px`; zzz.style.top = `${oy - 100 * k}px`;
    } else if (act === 'lean') {
      // his backpack against the inside of the left post, sitting on the bar
      c1.style.left = `${hg.postL - (67 - CADET.x0) * k}px`; c1.style.top = `${hg.bar - (151 - CADET.y0) * k}px`;
    } else if (act === 'fish') {
      // a little left of centre, so the line hangs in the open space under the crossbar
      c1.style.left = `${hg.cx - W1 / 2 - 34 * k}px`; c1.style.top = `${hg.bar - H1 * 0.71}px`;
    } else {
      // hands on the top of the bar
      c1.style.left = `${hg.cx - (100 - CADET.x0) * k}px`; c1.style.top = `${hg.bar + hg.fs * 0.02 - (HAND_Y0 - CADET.y0) * k}px`;
    }
    c1.classList.toggle('is-fish', act === 'fish');
    fishLine.style.display = bob.style.display = star.style.display = act === 'fish' ? '' : 'none';
  }
  function setAct(next: Act, say = true) {
    act = next; actSince = performance.now(); wakeOK = false; napTalked = false;
    r1.setThigh(next === 'fish' ? 0.42 : 1);
    r1.snap(POSES[next]);
    pull.phase = 'rest'; pull.t = 0; pull.n = 0; pull.k = 0;
    fish.reel = 0; fish.star = 0; fish.next = rand(7, 12);
    layout1();
    gsap.fromTo(pose1, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    if (say) window.setTimeout(() => chat('c1', ACT_LINE[next], true), 300);
  }
  // reel in a tiny star, look at it, let it go
  let catching = false;
  function catchStar(line = pick(FISH_LINES)) {
    if (catching) return;
    catching = true; fish.next = rand(14, 22);
    gsap.timeline({ onComplete: () => { catching = false; } })
      .to(fish, { reel: 1, lift: 1, duration: 1.2, ease: 'power2.inOut', onStart: () => { fish.star = 1; } })
      .add(() => chat('c1', line, true))
      .to({}, { duration: 1.6 })
      .to(fish, { starFall: 1, duration: 1.1, ease: 'power2.in' })
      .add(() => { fish.star = 0; fish.starFall = 0; })
      .to(fish, { reel: 0, lift: 0, duration: 1.6, ease: 'power1.inOut' });
  }
  const nextAct = () => {
    const to = ACTS[(ACTS.indexOf(act) + 1) % ACTS.length];
    gsap.to(pose1, { opacity: 0, duration: 0.22, onComplete: () => setAct(to) });
  };

  const glyph = (line: HTMLElement, which: 'first' | 'last' | number): { getBoundingClientRect(): DOMRect } => {
    const chars = [...line.querySelectorAll<HTMLElement>('*')].filter((c) => !c.childElementCount && c.textContent?.trim().length === 1);
    const i = which === 'last' ? chars.length - 1 : which === 'first' ? 0 : which;
    if (chars[i]) return chars[i];
    const text = (line.textContent || '').replace(/\s/g, ''), at = which === 'last' ? text.length - 1 : which === 'first' ? 0 : which;
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    let seen = 0, node: Node | null;
    while ((node = walker.nextNode())) {
      const str = node.textContent || '';
      for (let k = 0; k < str.length; k++) {
        if (/\s/.test(str[k])) continue;
        if (seen++ === at) { const r = document.createRange(); r.setStart(node, k); r.setEnd(node, k + 1); return r; }
      }
    }
    return line;
  };
  const place = () => {
    const fs = parseFloat(getComputedStyle(lines[0]).fontSize);
    w = clamp(fs * 0.6, 28, 104); h = (w * CADET.vh) / CADET.vw;
    const parent = c2.offsetParent as HTMLElement;
    const pr = parent.getBoundingClientRect();
    // the R: its top edge is ~18% of the font size below the letter box; the glyph is ~83% of the font size wide
    // Heights come from the lines, which never move. The letters rise into place during the intro (and can be
    // mid-way when this runs), so from the letters we only take their left and right edges, which do not change.
    const l0 = lines[0].getBoundingClientRect(), l1 = lines[1].getBoundingClientRect();
    const R = glyph(lines[0], 'last'), rr = R.getBoundingClientRect();
    const rTop = l0.top - pr.top + fs * 0.178, rLeft = rr.left - pr.left + fs * 0.095;
    c2.style.width = `${w}px`;
    c2.style.left = `${rLeft + fs * 0.83 * 0.42 - w / 2}px`;
    c2.style.top = `${rTop - h * 0.71}px`; // his seat on the top edge, legs over the front
    // the H: its crossbar's top edge is about half a font size below the letter box, centred in it
    const Hc = glyph(lines[1], 4), hr = Hc.getBoundingClientRect();
    // measured: the H's posts are 0.09–0.19 and 0.87–0.97 em from its left edge; the crossbar's top is 0.50 em down
    const hl = hr.left - pr.left, ht = l1.top - pr.top;
    Object.assign(hg, { postL: hl + fs * 0.19, postR: hl + fs * 0.871, cx: hl + fs * 0.531, bar: ht + fs * 0.5, barB: ht + fs * 0.59, fs, w, h });
    c1.style.width = `${w}px`;
    layout1();
    // the T: hand on the top edge of the crossbar, on its left part
    // the T: its crossbar starts ~0.12 em into its letter box, its stem at ~0.39 em
    const T = glyph(lines[1], 1), tr = T.getBoundingClientRect();
    const tTop = l1.top - pr.top + fs * 0.155, tLeft = tr.left - pr.left - fs * 0.11;
    const k = w / CADET.vw, ox = (gx - CADET.x0) * k, oy = (gy - CADET.y0) * k;
    c3.style.width = `${w}px`;
    c3.style.left = `${tLeft + fs * 0.41 - ox}px`; // hand ~0.3 em in: the crossbar runs from 0.12 em, the stem starts at 0.39 em
    c3.style.top = `${tTop + fs * 0.055 - oy}px`; // the glove wraps the middle of the bar
    swing.style.transformOrigin = `${ox}px ${oy}px`;
  };

  const box = (el: HTMLElement) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top }; };
  voices.c1 = { bubble: c1.querySelector('[data-say]')!, pos: () => box(b1), ok: () => inView && seated && (act !== 'nap' || wakeOK), look: (px) => { look1 = px === null ? null : clamp((px - box(b1).x) / 16, -28, 28); } };
  voices.c2 = { bubble: c2.querySelector('[data-say]')!, pos: () => box(b2), ok: () => inView && seated, look: (px) => { look2 = px === null ? null : clamp((px - box(b2).x) / 16, -28, 28); } };
  voices.c3 = { bubble: c3.querySelector('[data-say]')!, pos: () => box(b3), ok: () => inView && seated, look: (px) => { look3 = px === null ? null : clamp((px - box(b3).x) / 16, -28, 28); } };

  const replace = () => { if (seated) try { place(); } catch { /* keep the last seats */ } };
  const arrive = () => {
    if (seated) return;
    try { place(); } catch (e) { console.warn('crew: could not find their seats', e); return; }
    c1.classList.add('is-on'); c2.classList.add('is-on'); c3.classList.add('is-on');
    setAct('fish', false);
    // 02 hops on to the R, 03 catches the T as it rises and swings
    gsap.fromTo(c2, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'back.out(2.2)' });
    gsap.fromTo(c1, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.25, ease: 'back.out(2.2)' });
    gsap.fromTo(c3, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    th = 0.75; om = 0;
    r3.snap({ ...POSES.hang1, shL: 80, elL: 30, hipL: 30, knL: -30, hipR: -24, knR: 30 });
    seated = true;
    window.setTimeout(() => chat('c3', 'WHOA— [*beep*]. Okay. I’m okay.', true), 700);
    window.setTimeout(() => scene([['c2', 'Oh. Hi. Don’t mind us.'], ['c3', 'We live here now.']], true), 4300);
    window.setTimeout(talkLoop, 15000);
  };
  // they arrive when the title has landed; a backup timer in case the intro never reports back
  document.addEventListener('hero:ready', () => { if (seated) replace(); else arrive(); }, { once: true });
  window.setTimeout(arrive, 11000);
  if (document.documentElement.dataset.heroReady) arrive(); // the title landed before the crew started
  addEventListener('resize', replace);
  document.fonts?.ready.then(replace);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; c1.classList.toggle('is-off', !inView); c2.classList.toggle('is-off', !inView); c3.classList.toggle('is-off', !inView); })
    .observe(document.querySelector('[data-hero-body]') || c2);

  // conversations while all three are on screen; never the same one twice in a row
  let lastScene = -1;
  function talkLoop() {
    if (inView && !document.hidden && !busy() && !inScene) {
      let i = (Math.random() * SCENES.length) | 0;
      if (i === lastScene) i = (i + 1) % SCENES.length;
      lastScene = i;
      scene(SCENES[i]);
    }
    window.setTimeout(talkLoop, rand(13000, 20000));
  }

  // 02 follows the spacecraft with his helmet and sometimes points at it
  let ship = 0, shipNear = false, lastShip = 0;
  window.setInterval(() => {
    if (!inView || !orbiter || document.hidden || !seated) return;
    const sr = orbiter.getBoundingClientRect(), me = box(b2);
    if (!sr.width) return;
    const dx = sr.left + sr.width / 2 - me.x, dy = sr.top + sr.height / 2 - me.y;
    ship = clamp(dx / 28 + (dy > 0 ? 6 : 0), -24, 24);
    const near = Math.hypot(dx, dy) < innerWidth * 0.33;
    if (near && !shipNear && performance.now() - lastShip > 30000 && !busy() && !inScene) {
      lastShip = performance.now(); pointUntil = performance.now() + 2600;
      scene([['c2', 'Ship!'], ['c3', 'Where?!'], ['c1', 'Ooh, shiny.'], ['c2', '…gone.']]);
    }
    shipNear = near;
  }, 250);

  gsap.ticker.add((_time, deltaMs) => {
    if (!inView || !seated || document.hidden) return;
    const dt = Math.min(0.05, deltaMs / 1000), now = performance.now();
    t += dt;

    // 01: whatever he is doing on the H
    const inAct = (now - actSince) / 1000;
    if (ACTS.length > 1 && inAct > 42 && !busy() && !inScene) nextAct();
    const h1 = now < happy1;
    if (act === 'nap') {
      r1.pose({ ...POSES.nap, body: 1.6 * Math.sin(t * 1.3), knR: -8 + 4 * Math.sin(t * 0.6), head: 3 * Math.sin(t * 0.4) });
      if (inAct > 13 && !napTalked && !busy() && !inScene) { napTalked = true; wakeOK = true; scene([['c2', 'Is he… asleep?'], ['c3', 'On the job?!'], ['c1', '…what? I’m awake.']]).then(() => { wakeOK = false; }); }
    } else if (act === 'lean') {
      const tap = Math.max(0, Math.sin(t * 5)) * (Math.sin(t * 0.5) > 0.2 ? 1 : 0);
      r1.pose({ ...POSES.lean, knR: 8 + 14 * tap, body: -8 + 1.2 * Math.sin(t * 1.1), head: (look1 ?? 8 * Math.sin(t * 0.3)) - 6 });
    } else if (act === 'fish') {
      fish.next -= dt;
      if (fish.next <= 0 && fish.reel === 0) catchStar();
      r1.pose({ ...POSES.fish, elR: POSES.fish.elR - 30 * fish.lift + 3 * Math.sin(t * 1.4), shR: POSES.fish.shR - 10 * fish.lift,
        knL: 12 * Math.sin(t * 1.6), knR: 12 * Math.sin(t * 1.6 + 2.4), head: (look1 ?? 0) + 10 - 8 * fish.lift });
    } else {
      // pull-ups: up, a short hold, down, rest; seven of them, then a break
      pull.t += dt;
      const D = { up: 0.75, hold: 0.3, down: 0.9, rest: 0.35, break: 7 } as const;
      if (pull.t >= D[pull.phase]) {
        pull.t = 0;
        if (pull.phase === 'rest') { if (pull.n >= COUNT.length) { pull.phase = 'break'; chat('c1', 'My arms are [*beep*] noodles.', true); } else pull.phase = 'up'; }
        else if (pull.phase === 'up') { pull.phase = 'hold'; chat('c1', COUNT[pull.n++]); }
        else if (pull.phase === 'hold') pull.phase = 'down';
        else if (pull.phase === 'down') pull.phase = 'rest';
        else { pull.phase = 'rest'; pull.n = 0; }
      }
      const e = (x: number) => x * x * (3 - 2 * x);
      pull.k = pull.phase === 'up' ? e(pull.t / D.up) * (pull.n >= 5 ? 0.85 : 1) : pull.phase === 'hold' ? pull.k : pull.phase === 'down' ? 1 - e(pull.t / D.down) : 0;
      const k = pull.k, tired = pull.n / COUNT.length;
      r1.pose({
        ...POSES.pullup,
        shL: 165 - 105 * k, elL: 120 * k + tired * 4 * Math.sin(t * 20) * k, shR: -165 + 105 * k, elR: -120 * k - tired * 4 * Math.sin(t * 20) * k,
        hipL: 4 + 10 * k + 3 * Math.sin(t * 1.3), knL: -4 - 30 * k, hipR: -4 - 10 * k + 3 * Math.sin(t * 1.5), knR: 6 + 34 * k,
        head: pull.phase === 'break' ? 6 * Math.sin(t * 0.7) : 0,
      });
    }
    r1.step(dt, act === 'pullup' ? 140 : 45, act === 'pullup' ? 0.9 : 0.7);
    if (act === 'pullup') {
      // keep his hands on the bar: the body moves instead
      const kk = hg.w / CADET.vw, hy = (handAt('L')[1] + handAt('R')[1]) / 2;
      pose1.style.transform = `translateY(${((HAND_Y0 - hy) * kk).toFixed(2)}px)`;
    } else if (act === 'fish') {
      const [tx, ty] = handAt('R', [38.6, 17 + 51]);
      const kk = hg.w / CADET.vw, rest = (hg.barB - parseFloat(c1.style.top)) / kk + CADET.y0 + hg.fs * 0.3 / kk;
      const hookY = rest + (ty + 12 - rest) * fish.reel, sway = 2.5 * Math.sin(t * 1.1);
      fishLine.setAttribute('d', `M${tx.toFixed(1)} ${ty.toFixed(1)} Q${(tx + sway).toFixed(1)} ${((ty + hookY) / 2).toFixed(1)} ${(tx + sway * 0.4).toFixed(1)} ${hookY.toFixed(1)}`);
      const by = hookY + 1.2 * Math.sin(t * 2.2);
      bob.setAttribute('cx', (tx + sway * 0.4).toFixed(1)); bob.setAttribute('cy', by.toFixed(1));
      star.setAttribute('opacity', fish.star ? String(1 - fish.starFall) : '0');
      star.setAttribute('transform', `translate(${(tx + sway * 0.4).toFixed(1)} ${(by + 6 + fish.starFall * 60).toFixed(1)}) rotate(${(t * 90) % 360})`);
    }

    // 02: legs swing over the edge, slow breathing, helmet on the ship (or on whoever is talking); points at the ship
    const happy = now < happyUntil, fq = happy ? 2.4 : 1, amp = happy ? 1.8 : 1;
    const point = now < pointUntil;
    r2.pose({
      ...POSES.sit,
      body: 1.2 * Math.sin(t * 1.1),
      knL: amp * 16 * Math.sin(t * 2 * fq), knR: amp * 16 * Math.sin(t * 2 * fq + Math.PI * 0.8),
      shR: point ? -96 : POSES.sit.shR, elR: point ? -8 : POSES.sit.elR,
      head: (look2 ?? ship) + 2 * Math.sin(t * 0.7),
    });
    r2.step(dt, 45, 0.7);

    // 03: a pendulum around his hand. Small kicks every few seconds keep him swinging gently.
    nextKick -= dt;
    if (nextKick <= 0) { nextKick = rand(3.5, 7); om += rand(-0.22, 0.22); }
    om += (-7 * Math.sin(th) - 0.32 * om) * dt;
    th += om * dt;
    th = clamp(th, -1, 1);
    swing.style.transform = `rotate(${(eq + th / DEG).toFixed(2)}deg)`;
    const wave = now < waveUntil;
    r3.pose({
      ...POSES.hang1,
      shL: wave ? 150 + 18 * Math.sin(t * 10) : POSES.hang1.shL - om * 16 + 6 * Math.sin(t * 1.3),
      elL: wave ? 30 : POSES.hang1.elL - om * 10,
      hipL: POSES.hang1.hipL - om * 12 + 4 * Math.sin(t * 1.7), knL: POSES.hang1.knL - om * 8 + 6 * Math.sin(t * 1.7 + 0.8),
      hipR: POSES.hang1.hipR - om * 12 + 4 * Math.sin(t * 1.4 + 1), knR: POSES.hang1.knR - om * 8 + 6 * Math.sin(t * 1.4 + 1.8),
      shR: POSES.hang1.shR + 2 * Math.sin(t * 0.8),
      head: POSES.hang1.head + (look3 ?? 6 * Math.sin(t * 0.4)) - (eq + th / DEG) * 0.4,
    });
    r3.step(dt, 50, 0.65);
  });

  b1.addEventListener('click', () => {
    happy1 = performance.now() + 1500;
    if (act === 'nap') { wakeOK = true; chat('c1', '…what? I’m awake. I’m AWAKE.', true); window.setTimeout(nextAct, 1600); return; }
    if (ACTS.length > 1) { nextAct(); return; }
    // a click: he strikes, and pulls something up
    if (catching) chat('c1', pick(['Shh! You’ll scare the stars.', 'Not now, I’ve got one!']), true);
    else catchStar(pick(['Whoa! You brought me luck.', 'A bite! …a tiny one.', 'Got one! Throw it back? Throw it back.']));
  });
  // the neon sign: when a broken letter flickers, the Cadet on it sometimes reacts
  const NEON: Record<string, [Id, string[]]> = {
    R: ['c2', ['Hey! Who turned off my R?', 'The R is doing it again.', '…I liked that light.']],
    T: ['c3', ['Don’t you DARE go out, T.', 'If this T breaks, I fall. Just saying.', 'T, buddy. Stay with me.']],
    H: ['c1', ['Lights! I can’t see the fish!', 'The fish like it dark. Probably.', 'Somebody pay the [*beep*] electric bill!']],
  };
  document.addEventListener('neon:flicker', (ev) => {
    const { letter, long } = (ev as CustomEvent).detail as { letter: string; long: boolean };
    if (!inView || !seated) return;
    if (letter === 'T') om += (om >= 0 ? 1 : -1) * (long ? 0.9 : 0.35); // the T shakes, so does he
    if (letter === 'R') happyUntil = performance.now() + (long ? 1400 : 600);
    const [who, lines] = NEON[letter] ?? [];
    if (who && (long || Math.random() < 0.35)) window.setTimeout(() => chat(who, pick(lines), long), long ? 500 : 200);
  });

  b2.addEventListener('click', () => {
    happyUntil = performance.now() + 1500;
    squash(s2, 12);
    chat('c2', pick(C2_CLICK), true);
  });
  b3.addEventListener('click', () => {
    om += (om >= 0 ? 1 : -1) * 1.5; waveUntil = performance.now() + 1100;
    squash(s3);
    chat('c3', pick(C3_CLICK), true);
  });
}

export function initCrew() {
  if (reduce) return;
  try { startHeroCrew(); } catch (e) { console.warn('crew off:', e); }
  // The floating Cadet 01 is off for now: he sits on the H. startCadet() still has his floating and jetpack code.
  void startCadet;
  // Hover is paused for now. To bring him back: add his markup to Flyers.astro and call startHover().
  void startHover;
}
