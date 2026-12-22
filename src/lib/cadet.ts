/* ───────────── Cadet: a small astronaut, built as a jointed rig ─────────────
   One drawing for every pose. Each joint (shoulders, elbows, hips, knees, helmet, body) is a <g data-j>
   with its own rotation, so the page can blend smoothly between poses (see Rig below) instead of swapping pictures.
   Light comes from the upper left; a warm rim light on the right. All three Cadets share this model and differ
   only by accent colour, chest number and (Cadet 1) the brown belt.

   Angles: 0 = limb hanging straight down. Positive = clockwise on screen, so for the LEFT arm/leg positive means
   "outwards", for the RIGHT arm/leg negative means "outwards". */

const INK = '#1d150c', METAL = '#3a2a1b', EDGE = '#a3967f', SEAM = '#b9ae99';
export const ACCENT = { c1: '#e2793a', c2: '#9cc3dd', c3: '#e0b04f' } as const;

export type Joint = 'body' | 'head' | 'shL' | 'elL' | 'shR' | 'elR' | 'hipL' | 'knL' | 'hipR' | 'knR';
export type Pose = Record<Joint, number>;
export type CadetPose = 'wave' | 'point' | 'float' | 'hang' | 'flail' | 'sit' | 'hang1' | 'jet' | 'reach' | 'startle' | 'handstand' | 'nap' | 'lean' | 'fish' | 'pullup';

const P = (body: number, head: number, shL: number, elL: number, shR: number, elR: number, hipL: number, knL: number, hipR: number, knR: number): Pose =>
  ({ body, head, shL, elL, shR, elR, hipL, knL, hipR, knR });
export const POSES: Record<CadetPose, Pose> = {
  wave:    P(0, -5, 14, -8, -138, -42, 4, 0, -4, 0),
  point:   P(2, 4, 14, -6, -92, -6, 4, 0, -4, 0),
  float:   P(-10, -4, 50, 26, -46, -30, 16, -18, -8, 22),
  // holding on to the right edge of the screen with both hands; helmet turned to the viewer
  hang:    P(-6, -10, -86, -34, -128, -20, 6, -4, -6, 8),
  flail:   P(-6, 6, 78, 46, -66, -54, 26, -34, -20, 32),
  // sitting on a ledge: hands on the edge beside him, thighs towards the viewer (drawn short), shins over the edge
  sit:     P(0, 8, 22, -14, -22, 14, 0, 0, 0, 0),
  // hanging by the right hand, the other arm free
  hang1:   P(0, -17, 30, -22, -150, 2, 10, -10, -4, 14),
  jet:     P(0, 0, 20, 12, -20, -12, 4, -8, -4, 8),
  // a one-hand handstand (a breakdance "freeze"): the right arm angled out so the big helmet clears the ground;
  // the page tilts the whole figure so that his centre of mass sits over the hand
  handstand: P(0, 22, 64, 34, -129, 0, 34, -6, -22, 64),
  // the H crossbar: lying with hands behind the helmet and one leg crossed (the page turns him on his back)
  nap:     P(0, 0, 150, -118, -150, 118, 0, 0, 16, -8),
  // back against the post, legs stretched along the bar, arms crossed
  lean:    P(-8, -6, -40, -96, 40, 96, -88, 0, -82, 8),
  // sitting with a fishing rod in the right hand
  fish:    P(0, 6, 24, -16, -62, -38, 0, 0, 0, 0),
  // hanging from the bar with both hands, arms straight (the page bends the elbows for each pull-up)
  pullup:  P(0, 0, 165, 0, -165, 0, 4, -4, -4, 6),
  reach:   P(-4, -6, -100, -30, -120, -24, 10, -14, -4, 16),
  startle: P(0, 6, 92, 36, -92, -36, 24, -22, -24, 22),
};

/** Geometry shared with the page scripts. viewBox and joint pivots in SVG units. */
export const CADET = {
  box: '20 18 160 186', vw: 160, vh: 186, x0: 20, y0: 18,
  shoulderL: [78, 108], shoulderR: [122, 108], hipL: [90, 145], hipR: [110, 145], neck: [100, 100], waist: [100, 128],
  nozzles: [[78, 156], [122, 156]],
};

export interface CadetOpts { accent?: string; num?: string; belt?: boolean; thigh?: number; arm?: number; rod?: boolean }

export function cadet(pose: CadetPose = 'wave', id = 'c', belt = true, accent: string = ACCENT.c1, opts: CadetOpts = {}) {
  const A = opts.accent ?? accent;
  const num = opts.num ?? '01';
  const g = (n: string) => `${id}-${n}`;
  const p = POSES[pose];
  const U = 19 * (opts.arm ?? 1), F = 17 * (opts.arm ?? 1); // upper arm, forearm
  const T = 17 * (opts.thigh ?? 1), S = 17;                  // thigh, shin
  const j = (name: Joint, tx: number, ty: number, inner: string) =>
    `<g data-j="${name}" data-t="${tx} ${ty}" transform="translate(${tx} ${ty}) rotate(${p[name]})">${inner}</g>`;
  const ln = `stroke="${EDGE}" stroke-width=".8"`;

  const arm = (s: 'L' | 'R') => {
    const out = s === 'L' ? -1 : 1; // thumb side
    return j(`sh${s}` as Joint, ...(s === 'L' ? CADET.shoulderL : CADET.shoulderR) as [number, number], `
      <rect x="-6.4" y="-5" width="12.8" height="${U + 9}" rx="6.4" fill="url(#${g('limb')})" ${ln}/>
      <path d="M-3.4 -1 v${U - 3}" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"/>
      ${j(`el${s}` as Joint, 0, U, `
        <rect x="-5.9" y="-3" width="11.8" height="${F + 4}" rx="5.9" fill="url(#${g('limb')})" ${ln}/>
        <path d="M-5.6 .5 h11.2 M-5.6 3 h11.2" stroke="${SEAM}" stroke-width=".9"/>
        <path d="M-3 5 v${F - 10}" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="-6.8" y="${F - 4}" width="13.6" height="5" rx="2.5" fill="${A}"/>
        <rect x="-6.8" y="${F - 4}" width="13.6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
        <circle cy="${F + 5}" r="7.4" fill="url(#${g('glove')})" ${ln}/>
        <ellipse cx="${-out * 5.6}" cy="${F + 2.5}" rx="2.7" ry="4" fill="url(#${g('glove')})" ${ln} transform="rotate(${-out * 18} ${-out * 5.6} ${F + 2.5})"/>
        <path d="M-3.6 ${F + 9.4} q3.6 1.8 7.2 0" stroke="#c4b9a5" stroke-width=".9" fill="none" stroke-linecap="round"/>
        ${s === 'R' && opts.rod ? `<g class="cd-rod" data-rod><path d="M-6 ${F - 2} L 38.6 ${F + 51}" stroke="#5a3d22" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-6 ${F - 2} L 38.6 ${F + 51}" stroke="#c48a52" stroke-width="1" stroke-linecap="round" opacity=".7"/>
          <circle cx="2" cy="${F + 9}" r="3.6" fill="#6e6356" stroke="#3a2a1b" stroke-width=".8"/><circle cx="38.6" cy="${F + 51}" r="1.3" fill="${A}"/></g>` : ''}`)}
      <circle r="7.6" fill="url(#${g('pad')})" ${ln}/>
      <path d="M-4.4 -3.2 a6 6 0 0 1 6 -2.2" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>`);
  };

  const leg = (s: 'L' | 'R') => {
    const toe = s === 'L' ? -1.6 : 1.6;
    return j(`hip${s}` as Joint, ...(s === 'L' ? CADET.hipL : CADET.hipR) as [number, number], `
      <rect data-thigh x="-7.4" y="-6" width="14.8" height="${T + 9}" rx="7.2" fill="url(#${g('limb')})" ${ln}/>
      ${j(`kn${s}` as Joint, 0, T, `
        <rect x="-6.9" y="-1" width="13.8" height="${S + 2}" rx="6.6" fill="url(#${g('limb')})" ${ln}/>
        <path d="M-3.2 4 v${S - 7}" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse rx="7.4" ry="4.8" fill="url(#${g('pad')})" ${ln}/>
        <g transform="translate(${toe} ${S + 2})">
          <path d="M-8.4 -4 h16.8 a3.4 3.4 0 0 1 3.4 3.4 v5.4 a3 3 0 0 1 -3 3 h-17.6 a3 3 0 0 1 -3 -3 v-5.4 a3.4 3.4 0 0 1 3.4 -3.4 z" fill="url(#${g('boot')})"/>
          <rect x="-11.4" y="5" width="22.8" height="3.6" rx="1.8" fill="${INK}"/>
          <rect x="-8" y="-4" width="16" height="2.4" rx="1.2" fill="${A}" opacity=".9"/>
          <path d="M-7 .6 h7" stroke="#7a634a" stroke-width="1.3" stroke-linecap="round"/>
        </g>`)}`);
  };

  const beltSvg = belt ? `
    <path d="M74.5 133.5 Q100 139.5 125.5 133.5 L125.5 140.5 Q100 146.5 74.5 140.5 Z" fill="url(#${g('belt')})"/>
    <path d="M75 135.8 Q100 141.8 125 135.8 M75 138.2 Q100 144.2 125 138.2" fill="none" stroke="#a5784a" stroke-width=".55" opacity=".7"/>
    <path d="M92.5 141.5 L88 154.5 L92.2 155.4 L96.6 143.2 Z" fill="url(#${g('belt')})"/>
    <path d="M104.5 141.5 L111.5 153 L107.8 155.2 L101.8 143.6 Z" fill="url(#${g('belt')})"/>
    <path d="M90.2 148 L94.2 149 M106.2 147 L109.8 149.2" stroke="#3d2614" stroke-width=".7" opacity=".6"/>
    <rect x="94" y="134.2" width="12" height="10.6" rx="2.6" fill="#6b4426"/>
    <path d="M94.6 137.4 C 98 139.6 102 136.8 105.4 139.2" fill="none" stroke="#3d2614" stroke-width="1" stroke-linecap="round"/>`
    : `<path d="M74.6 134 Q100 140 125.4 134 L125.4 139 Q100 145 74.6 139 Z" fill="#cdc2ae" ${ln}/>
       <rect x="96" y="135.6" width="8" height="5.4" rx="1.4" fill="${A}"/>`;

  // jetpack flames: scaled by the page (style transform) from nothing to full burn
  const flame = (x: number) => `<path transform="translate(${x} 156)" d="M-4.6 0 C -4.6 9 -1.6 18 0 26 C 1.6 18 4.6 9 4.6 0 Z" fill="url(#${g('flame')})"/>
    <path transform="translate(${x} 156)" d="M-2 0 C -2 5 -.8 9 0 13 C .8 9 2 5 2 0 Z" fill="#fffbe9"/>`;

  return `
  <defs>
    <linearGradient id="${g('suit')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfaf3"/><stop offset=".5" stop-color="#ebe2d1"/><stop offset="1" stop-color="#c2b59d"/></linearGradient>
    <linearGradient id="${g('limb')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf7ef"/><stop offset=".55" stop-color="#e6dccb"/><stop offset="1" stop-color="#b5a891"/></linearGradient>
    <radialGradient id="${g('pad')}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#d2c7b2"/></radialGradient>
    <radialGradient id="${g('glove')}" cx="35%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ece4d6"/><stop offset="1" stop-color="#c6baa5"/></radialGradient>
    <radialGradient id="${g('helm')}" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#fffdf8"/><stop offset=".5" stop-color="#ece4d5"/><stop offset=".85" stop-color="#c8bca5"/><stop offset="1" stop-color="#a99c84"/></radialGradient>
    <linearGradient id="${g('visor')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c566c"/><stop offset=".45" stop-color="#181d29"/><stop offset="1" stop-color="#06070b"/></linearGradient>
    <linearGradient id="${g('frame')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c8f78"/><stop offset="1" stop-color="#6f634f"/></linearGradient>
    <linearGradient id="${g('pack')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a5038"/><stop offset=".5" stop-color="#3a2a1b"/><stop offset="1" stop-color="#22170e"/></linearGradient>
    <linearGradient id="${g('boot')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a523a"/><stop offset="1" stop-color="#33241a"/></linearGradient>
    <linearGradient id="${g('collar')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e0cf"/><stop offset="1" stop-color="#a79a83"/></linearGradient>
    <linearGradient id="${g('belt')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset=".5" stop-color="#6b4426"/><stop offset="1" stop-color="#4a2e18"/></linearGradient>
    <linearGradient id="${g('flame')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d6"/><stop offset=".3" stop-color="#ffc46e"/><stop offset=".7" stop-color="#e2793a" stop-opacity=".8"/><stop offset="1" stop-color="#e2793a" stop-opacity="0"/></linearGradient>
    <radialGradient id="${g('ao')}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${INK}" stop-opacity=".32"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></radialGradient>
    <clipPath id="${g('vclip')}"><rect x="72" y="46" width="56" height="38" rx="18"/></clipPath>
  </defs>
  ${j('body', ...CADET.waist as [number, number], `<g transform="translate(-100 -128)">
    <g class="cd-jet" data-jet style="opacity:0">${flame(78)}${flame(122)}</g>
    <rect x="68" y="96" width="64" height="54" rx="11" fill="url(#${g('pack')})"/>
    <path d="M70 104 v38 M130 104 v38" stroke="#8a6b4c" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
    <path d="M72.5 150 h11 l-2 6 h-7 z M116.5 150 h11 l-2 6 h-7 z" fill="#2a1e13"/>
    <path d="M74 150 h8 M118 150 h8" stroke="#7a5d40" stroke-width="1.2"/>
    ${leg('L')}${leg('R')}
    <rect x="74" y="98" width="52" height="50" rx="17" fill="url(#${g('suit')})" ${ln}/>
    <path d="M119 104 Q125 118 121 142" stroke="#a99c85" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>
    <path d="M79 103 Q76 116 79 132" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M80 106 Q100 114 120 106" stroke="${A}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="85.6" y="112.6" width="9" height="8" rx="2" fill="${A}"/>
    <text x="90.1" y="118.7" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="5.6" font-weight="700" fill="${INK}">${num}</text>
    <rect x="96.5" y="111" width="22" height="16" rx="3.4" fill="#d9cfbd" ${ln}/>
    <rect x="98.6" y="113.5" width="9.6" height="7.5" rx="1.6" fill="#11151e"/>
    <path d="M99.4 117.6 h1.8 l1.1 -2.4 l1.5 4.4 l1.1 -2 h2.4" stroke="${A}" stroke-width=".8" fill="none" stroke-linejoin="round"/>
    <circle cx="111.6" cy="115.6" r="1.6" fill="${A}"/><circle cx="115.4" cy="115.6" r="1.6" fill="#5c7d92"/>
    <rect x="109.8" y="120.6" width="7" height="2" rx="1" fill="#8a7d68"/>
    <path d="M118.5 122 C 121 124 122 127 124.5 131" stroke="#8a7e6a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M118.5 122 C 121 124 122 127 124.5 131" stroke="#d7ccb9" stroke-width="1" fill="none" stroke-linecap="round" stroke-dasharray="1.4 1.6"/>
    ${beltSvg}
    <ellipse cx="100" cy="103" rx="26" ry="8" fill="url(#${g('ao')})"/>
    ${j('head', ...CADET.neck as [number, number], `<g transform="translate(-100 -100)">
      <ellipse cx="100" cy="99" rx="23.5" ry="7" fill="url(#${g('collar')})" ${ln}/>
      <path d="M80 99.5 Q100 104 120 99.5" stroke="#8f826c" stroke-width="1" fill="none"/>
      <circle cx="84" cy="100.6" r="1.1" fill="#7a6d58"/><circle cx="94" cy="102.2" r="1.1" fill="#7a6d58"/><circle cx="106" cy="102.2" r="1.1" fill="#7a6d58"/><circle cx="116" cy="100.6" r="1.1" fill="#7a6d58"/>
      <rect x="59" y="53" width="10" height="23" rx="4.6" fill="url(#${g('limb')})" ${ln}/>
      <rect x="131" y="53" width="10" height="23" rx="4.6" fill="url(#${g('limb')})" ${ln}/>
      <path d="M137 54 L146 33" stroke="${METAL}" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="146.6" cy="31.6" r="3" fill="${A}"/><circle cx="145.8" cy="30.8" r="1" fill="#fff" opacity=".7"/>
      <circle cx="100" cy="64" r="36" fill="url(#${g('helm')})" ${ln}/>
      <path d="M68 50 A 35 35 0 0 1 92 30" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M128 44 A 35 35 0 0 1 133 76" stroke="#ffd9a8" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M71 82 A 35 35 0 0 0 129 82" stroke="#8f826c" stroke-width="1.1" fill="none" opacity=".55"/>
      <rect x="69" y="43.5" width="62" height="43" rx="20.5" fill="url(#${g('frame')})"/>
      <rect x="72" y="46" width="56" height="38" rx="18" fill="url(#${g('visor')})"/>
      <g clip-path="url(#${g('vclip')})">
        <path d="M72 76 C 88 70 110 73 128 67 L128 84 L72 84 Z" fill="#c9a06a" opacity=".32"/>
        <path d="M72 76 C 88 70 110 73 128 67" stroke="#ffcf8a" stroke-width=".8" fill="none" opacity=".5"/>
        <circle cx="116" cy="57" r="8" fill="${A}" opacity=".16"/><circle cx="116" cy="57" r="2.8" fill="#ffe2b0"/>
        <circle cx="86" cy="70" r=".7" fill="#fff" opacity=".8"/><circle cx="104" cy="62" r=".6" fill="#fff" opacity=".7"/><circle cx="95" cy="54" r=".5" fill="#fff" opacity=".6"/>
        <path d="M77 59 C 83 51 93 49 103 50" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
        <rect class="cd-glint" x="58" y="40" width="9" height="50" fill="#fff" opacity=".2" transform="rotate(20 100 64)"/>
      </g>
      <path d="M74 52 A 18 18 0 0 1 84 47" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>
      <circle cx="64" cy="80" r="4.6" fill="#a03f13"/><circle class="cd-lamp" cx="64" cy="80" r="1.9" fill="#ffcf8a"/>
    </g>`)}
    ${arm('L')}${arm('R')}
  </g>`)}`;
}

/* ───────────── Rig: drives the joints of one Cadet drawing in the page ─────────────
   Each joint follows its target with a soft spring, so a change of pose never snaps. */
type JointState = { el: SVGGElement; t: string; cur: number; vel: number; tgt: number; last: number };
export class Rig {
  private j = new Map<string, JointState>();
  private jet: SVGGElement | null;
  private jetLast = -1;
  constructor(private root: Element) {
    root.querySelectorAll<SVGGElement>('[data-j]').forEach((el) => {
      const a = Number(/rotate\(([-\d.]+)\)/.exec(el.getAttribute('transform') || '')?.[1] ?? 0);
      this.j.set(el.dataset.j!, { el, t: el.dataset.t!, cur: a, vel: 0, tgt: a, last: a });
    });
    this.jet = root.querySelector('[data-jet]');
    this.setJet(0);
  }
  /** set targets (absolute angles) */
  pose(p: Partial<Pose>) { for (const k in p) { const s = this.j.get(k); if (s) s.tgt = (p as Record<string, number>)[k]; } }
  get(k: Joint) { return this.j.get(k)?.cur ?? 0; }
  /** jump straight to a pose (no animation) */
  snap(p: Partial<Pose>) { for (const k in p) { const s = this.j.get(k); if (s) { s.cur = s.tgt = (p as Record<string, number>)[k]; s.vel = 0; } } this.write(true); }
  /** k: stiffness (higher = quicker), z: damping ratio (<1 overshoots a little, which reads as weight) */
  step(dt: number, k = 60, z = 0.72) {
    const c = 2 * Math.sqrt(k) * z;
    this.j.forEach((s) => { s.vel += ((s.tgt - s.cur) * k - s.vel * c) * dt; s.cur += s.vel * dt; });
    this.write(false);
  }
  private write(force: boolean) {
    this.j.forEach((s) => {
      if (!force && Math.abs(s.cur - s.last) < 0.08) return;
      s.last = s.cur;
      s.el.setAttribute('transform', `translate(${s.t}) rotate(${s.cur.toFixed(2)})`);
    });
  }
  /** thigh length (1 = full; ~0.42 when sitting and seen from the front) */
  setThigh(k: number) {
    for (const n of ['knL', 'knR']) { const st = this.j.get(n); if (st) st.t = `0 ${(17 * k).toFixed(2)}`; }
    this.root.querySelectorAll<SVGRectElement>('[data-thigh]').forEach((r) => r.setAttribute('height', String(17 * k + 9)));
    this.write(true);
  }
  /** jetpack burn, 0..1 */
  setJet(v: number) {
    if (!this.jet) return;
    const q = Math.round(v * 40) / 40;
    if (q === this.jetLast) return;
    this.jetLast = q;
    this.jet.style.opacity = q > 0.02 ? '1' : '0';
    this.jet.style.transform = `scaleY(${Math.max(0.01, q).toFixed(3)})`;
  }
}
