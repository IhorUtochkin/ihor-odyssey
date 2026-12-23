// ─────────────────────────────────────────────────────────────
//  Custom mission emblems (instead of a planet). Same 120 × 120 badge as the planets:
//  dark dial, tick ring and "CODE · YEAR" along the bottom, so they sit well next to each other.
//  A mission uses one when its data has `emblem: '<name>'`. Remove that line (or pick a planet
//  in /#admin → Planets) and its planet comes back.
//  Glows are SVG-native (filters with a generous region, and radial gradients), never CSS filters
//  on SVG parts, so no box or hard edge appears around the light.
// ─────────────────────────────────────────────────────────────
export type Emblem = 'lumen' | 'futurecast' | 'p300' | 'asw' | 'aegis';
export const EMBLEMS: Emblem[] = ['lumen', 'futurecast', 'p300', 'asw', 'aegis'];
export const emblemName: Record<Emblem, string> = { lumen: 'Lumi, the firefly', futurecast: 'The Future Cast core', p300: 'The Arena Engine', asw: 'The small world, turning', aegis: 'A close pass, avoided' };
// the glow colour of each emblem's display stage on the mission card
export const emblemGlow: Record<Emblem, string> = { lumen: '#ffb020', futurecast: '#3b82f6', p300: '#e0a845', asw: '#7ddc8a', aegis: '#7cc8ff' };

const ticksPath = () =>
  Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r1 = i % 4 === 0 ? 51.5 : 53.5;
    return `M${(60 + Math.cos(a) * r1).toFixed(2)} ${(60 + Math.sin(a) * r1).toFixed(2)} L${(60 + Math.cos(a) * 56).toFixed(2)} ${(60 + Math.sin(a) * 56).toFixed(2)}`;
  }).join(' ');

// Lumen: Lumi the firefly, drawn in light like a neon sign, flying through the app's habit ring (3 of 5 done today).
function lumen(id: string, code: string, year: string) {
  // rising sparks from the lantern: [x, drift, size, duration, delay]
  const motes: [number, number, number, number, number][] = [
    [51, -6, 0.8, 5.2, 0], [57, 7, 0.6, 6.4, 1.1], [54, -2, 1, 4.6, 2.3], [49, -11, 0.55, 7, 3.2],
    [59, 12, 0.75, 5.8, 0.6], [55, 4, 0.5, 6.8, 2.9], [52, -8, 0.7, 5.6, 4.1], [56, 9, 0.6, 7.4, 1.8],
  ];
  const sparks = motes.map(([x, dx, r, d, b]) =>
    `<circle cx="${x}" cy="77" r="${r}" fill="#ffe7a0" opacity="0">
      <animate attributeName="cy" values="77;${(26 + r * 6).toFixed(1)}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="cx" values="${x};${x + dx * 0.4};${x + dx}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;1;.8;0" keyTimes="0;.15;.7;1" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
    </circle>`).join('');
  // four-point twinkles: [x, y, size, delay]
  const twinkles: [number, number, number, number][] = [[29, 38, 2.6, 0], [90, 33, 2.1, 1.3], [93, 77, 2.4, 2.4], [25, 72, 1.8, 0.7], [79, 92, 1.5, 3.1]];
  const stars = twinkles.map(([x, y, s, b]) =>
    `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="#fff3d0" opacity=".2">
      <animate attributeName="opacity" values=".15;1;.15" dur="${(2.4 + b / 2).toFixed(1)}s" begin="${b}s" repeatCount="indefinite"/>
    </path>`).join('');
  const dust = [[38, 28], [84, 52], [44, 92], [72, 24], [96, 58], [22, 52], [70, 98]].map(([x, y], k) =>
    `<circle cx="${x}" cy="${y}" r=".45" fill="#c3c0ff" opacity=".5"><animate attributeName="opacity" values=".1;.7;.1" dur="${3 + k * 0.4}s" begin="${k * 0.5}s" repeatCount="indefinite"/></circle>`).join('');

  // ── Lumi, drawn in light like a neon sign: flying up and to the right, seen from the side ──
  // Every line is a tube: a soft bloom, the coloured tube, and a white-hot core.
  const flap = (x: number, y: number, vals: string, dur = 0.7) =>
    `<animateTransform attributeName="transform" type="rotate" values="${vals.split(';').map((v) => `${v} ${x} ${y}`).join(';')}" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${dur}s" repeatCount="indefinite"/>`;
  const blink = 'keyTimes="0;.9;.93;.96;1" dur="5.5s" repeatCount="indefinite"';
  const tube = (d: string, c: string, w = 0.8, bloom = 0.42, extra = '') =>
    `<g ${extra}><path d="${d}" fill="none" stroke="${c}" stroke-width="${(w * 4).toFixed(2)}" stroke-opacity="${bloom}" stroke-linecap="round" stroke-linejoin="round" filter="url(#nb-${id})"/>
   <path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="${d}" fill="none" stroke="#fffaf0" stroke-width="${(w * 0.38).toFixed(2)}" stroke-opacity=".85" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const flyDefs = `
    <radialGradient id="s1l-${id}" gradientUnits="userSpaceOnUse" cx="-13.4" cy=".4" r="6.4"><stop offset="0" stop-color="#ffffea"/><stop offset=".3" stop-color="#f4ff8e"/><stop offset=".62" stop-color="#ffd93a"/><stop offset="1" stop-color="#ff9a00"/></radialGradient>
    <linearGradient id="s1b-${id}" gradientUnits="userSpaceOnUse" x1="12" y1="0" x2="-17" y2="0"><stop offset="0" stop-color="#cbbfff"/><stop offset=".5" stop-color="#c7b9ff"/><stop offset=".72" stop-color="#ffcf6a"/><stop offset="1" stop-color="#ffd23c"/></linearGradient>
    <radialGradient id="s1c-${id}" gradientUnits="userSpaceOnUse" cx="-13.6" cy=".4" r="3.6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#fffbd0" stop-opacity="0"/></radialGradient>
    <radialGradient id="s1e-${id}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#efeaff"/><stop offset="1" stop-color="#c9c0ff"/></radialGradient>
    <filter id="sf-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".8"/></filter>`;
  // the drawing is centred on the dial; the lantern sits at about (53, 77.5)
  const firefly = `<g transform="translate(64.6 66.4) rotate(-42) scale(1.24)">
  <!-- wings: a fast beat; the far wing follows a moment behind; faint fans show the blur of the beat -->
  <g opacity=".5">
    <path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(-34 4.6 -6.6)" fill="#a9c3ff" fill-opacity=".05"/><path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(-12 4.6 -6.6)" fill="#a9c3ff" fill-opacity=".05"/>
  </g>
  <g opacity=".55">${flap(4.6, -6.6, '-34;-12;-34', 0.32)}<animate attributeName="opacity" values=".55;.4;.55" dur=".32s" repeatCount="indefinite"/>
    <path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" fill="#a9c3ff" fill-opacity=".07"/>
    ${tube('M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8', '#a9c3ff', 0.55, 0.3)}
  </g>
  <g opacity=".6">
    <path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(-18 4.6 -6.6)" fill="#b8ccff" fill-opacity=".05"/><path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(14 4.6 -6.6)" fill="#b8ccff" fill-opacity=".05"/>
    <path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(-18 4.6 -6.6)" fill="none" stroke="#cfdcff" stroke-width=".3" stroke-opacity=".25"/><path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" transform="rotate(14 4.6 -6.6)" fill="none" stroke="#cfdcff" stroke-width=".3" stroke-opacity=".25"/>
  </g>
  <g>${flap(4.6, -6.6, '-18;14;-18', 0.32)}
    <path d="M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8" fill="#b8ccff" fill-opacity=".1"/>
    ${tube('M4.6 -6.6 C4 -16.6 .4 -25.4 -5.6 -27 C-9.6 -28 -10.8 -24.4 -8.8 -21.2 C-5.6 -15.8 -.4 -10.4 3.6 -6.8', '#b4c8ff', 0.6)}
    ${tube('M3.8 -7.6 C2 -14.4 -1.4 -20.6 -5.8 -24.2', '#b4c8ff', 0.28, 0.25)}
  </g>
  <!-- raised wing cover: it lifts a little with each beat -->
  <g>${flap(8.4, -5.4, '0;-3;0', 0.32)}
  <path d="M8.4 -5.4 C5 -11.4 -1.6 -15.2 -7.4 -14.8 C-10 -14.6 -10.2 -12.2 -8.2 -11.2 C-3.4 -8.8 2.6 -6.6 6.4 -4 Z" fill="#e2a8ff" fill-opacity=".1"/>
  ${tube('M8.4 -5.4 C5 -11.4 -1.6 -15.2 -7.4 -14.8 C-10 -14.6 -10.2 -12.2 -8.2 -11.2 C-3.4 -8.8 2.6 -6.6 6.4 -4', '#e2a8ff', 0.7)}
  ${tube('M5.4 -7.8 C2 -10.8 -2.4 -12.8 -6.2 -13.2', '#f1d4ff', 0.28, 0.25)}
  </g>
  <!-- tiny tucked legs -->
  <g>${flap(6.6, 5.6, '0;7;-3;0', 1.7).replace('keyTimes="0;.5;1"', 'keyTimes="0;.4;.75;1"').replace('keySplines=".45 0 .55 1;.45 0 .55 1"', 'keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"')}
  ${tube('M10 5 C11 6.2 10.8 7.4 9.8 7.8 M6.6 5.7 C7.4 7 7.1 8.2 6 8.6 M3.2 6 C3.7 7.3 3.3 8.4 2.2 8.8', '#c4b5ff', 0.42, 0.3)}</g>
  <!-- body and its segments -->
  <path d="M7.8 -4.6 C1 -6.6 -8 -6 -14.6 -2.8 C-18.2 -1 -18.4 2.8 -15 4.2 C-8 6.8 1 6.4 8.2 4.6 Z" fill="#c4b5ff" fill-opacity=".07"/>
  ${tube('M7.8 -4.6 C1 -6.6 -8 -6 -14.6 -2.8 C-18.2 -1 -18.4 2.8 -15 4.2 C-8 6.8 1 6.4 8.2 4.6', 'url(#s1b-${id})', 0.85)}
  ${tube('M2 -5.6 Q3 0 2 5.8 M-3.4 -5.5 Q-2.4 0 -3.4 5.7', '#c4b5ff', 0.32, 0.25)}
  <!-- the lantern: the only filled part, the brightest; it swells a little with each flash -->
  <g transform="translate(-12.6 .4)"><g>
    <animateTransform attributeName="transform" type="scale" values="1;1.07;1.05;1" keyTimes="0;.28;.42;1" calcMode="spline" keySplines=".55 0 .3 1;.4 0 .6 1;.25 0 .45 1" dur="2.8s" repeatCount="indefinite"/>
    <g transform="translate(12.6 -.4)">
  <path d="M-8.2 -5 C-12.6 -4.2 -16 -2.8 -17.2 -.6 C-18.1 1.4 -16.8 3.6 -14 4.6 C-12.2 5.3 -10 5.8 -8.2 5.9 Q-6.8 .4 -8.2 -5 Z" fill="url(#s1l-${id})"/>
  <ellipse cx="-13.6" cy=".4" rx="3.6" ry="3" fill="url(#s1c-${id})"><animate attributeName="opacity" values=".55;1;.55" dur="2.8s" repeatCount="indefinite"/></ellipse>
  ${tube('M-8.2 -5 Q-6.8 .4 -8.2 5.9', '#ffd23c', 0.6, 0.55)}
  <path d="M-11.6 -4 Q-10.4 .4 -11.6 5.2 M-14.8 -2.6 Q-13.8 .4 -14.6 4.2" fill="none" stroke="#fff6c8" stroke-width=".3" stroke-opacity=".55" stroke-linecap="round"/>
  <circle cx="-12.6" cy=".4" r="7" fill="#ffd23c" opacity=".6" filter="url(#nb-${id})"><animate attributeName="opacity" values=".35;.8;.35" keyTimes="0;.45;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="2.8s" repeatCount="indefinite"/></circle>
    </g></g></g>
  <!-- head, shield and face: a gentle nod -->
  <g><animateTransform attributeName="transform" type="rotate" values="0 9 0;-3.5 9 0;1.5 9 0;0 9 0" keyTimes="0;.3;.65;1" calcMode="spline" keySplines=".4 0 .5 1;.4 0 .5 1;.4 0 .5 1" dur="3.1s" begin="0s" repeatCount="indefinite"/>
  <g><animateTransform attributeName="transform" type="rotate" values="0 18.2 -4.8;-6 18.2 -4.8;3 18.2 -4.8;0 18.2 -4.8" keyTimes="0;.3;.65;1" calcMode="spline" keySplines=".4 0 .5 1;.4 0 .5 1;.4 0 .5 1" dur="3.1s" begin="-0.35s" repeatCount="indefinite"/>
  ${tube('M18.2 -4.8 C19.4 -9.6 17.8 -14 14.2 -15.4 C11.8 -16.4 9.8 -15.2 10.2 -13.6 C10.4 -12.6 11.6 -12.4 12.2 -13.2', '#c4b5ff', 0.42, 0.22, 'opacity=".5"')}
  </g>
  <g><animateTransform attributeName="transform" type="rotate" values="0 19.6 -3.8;-8 19.6 -3.8;3 19.6 -3.8;0 19.6 -3.8" keyTimes="0;.3;.65;1" calcMode="spline" keySplines=".4 0 .5 1;.4 0 .5 1;.4 0 .5 1" dur="3.1s" begin="-0.2s" repeatCount="indefinite"/>
  ${tube('M19.6 -3.8 C21.4 -9 20 -14.4 15.6 -16.6 C12.6 -18 9.6 -16.8 9.8 -14.6 C9.9 -13.2 11.4 -12.8 12.2 -13.8', '#c4b5ff', 0.6)}
  <circle cx="12.2" cy="-13.8" r="2.4" fill="#ffc93c" opacity=".75" filter="url(#nb-${id})"><animate attributeName="opacity" values=".45;.95;.45" dur="2.8s" begin=".4s" repeatCount="indefinite"/></circle><circle cx="12.2" cy="-13.8" r=".95" fill="#fff6d0"/>
  </g>
  <ellipse cx="14.2" cy=".2" rx="6" ry="5.6" fill="#c4b5ff" fill-opacity=".1"/>
  ${tube('M20.2 .2 A6 5.6 0 1 1 8.2 .2 A6 5.6 0 1 1 20.2 .2', '#c9bcff', 0.8)}
  ${tube('M7.1 -1.4 A7.3 6.9 0 0 1 19.6 -4.4', '#ffcf8a', 0.95)}
  ${tube('M9.2 -4.6 A6.4 6 0 0 1 14.6 -6.4', '#fff2d8', 0.3, 0.2)}
  <ellipse cx="15.6" cy="-.4" rx="3.6" ry="3.9" fill="#ffffff" opacity=".2" filter="url(#nb-${id})"/>
  <ellipse cx="15.6" cy="-.4" rx="2.5" ry="2.8" fill="url(#s1e-${id})"><animate attributeName="ry" values="2.8;2.8;.3;2.8;2.8" ${blink}/></ellipse>
  <g><animate attributeName="opacity" values="1;1;0;1;1" ${blink}/>
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;.45 -.5;.45 -.5;0 0;0 0" keyTimes="0;.5;.56;.8;.86;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .3 1;0 0 1 1;.4 0 .3 1;0 0 1 1" dur="7.3s" repeatCount="indefinite"/>
    <ellipse cx="16.4" cy="-.1" rx="1.6" ry="1.85" fill="#1b1640"/>
    <circle cx="15.9" cy="-.9" r=".62" fill="#ffffff"/><circle cx="17" cy=".7" r=".28" fill="#ffffff" opacity=".85"/></g></g>
  ${tube('M13 -2.9 Q15.6 -4.6 18.3 -2.8', '#c9bcff', 0.36, 0.3)}
  <circle cx="12.2" cy="2.8" r="1.3" fill="#ff8fb0" opacity=".6" filter="url(#sf-${id})"/>
  ${tube('M14.8 3.3 Q16.4 4.5 18 3.1', '#ffdca8', 0.38, 0.35)}
  </g>
</g>`;

  // ── light ──
  const LX = 53, LY = 77.5; // the lantern's centre on the dial
  // a firefly flash: a quick rise, a short peak, then a slow fade
  const flash = (lo: number, hi: number) =>
    `<animate attributeName="opacity" values="${lo};${hi};${(hi * 0.9).toFixed(2)};${lo}" keyTimes="0;.28;.42;1" calcMode="spline" keySplines=".55 0 .3 1;.4 0 .6 1;.25 0 .45 1" dur="2.8s" repeatCount="indefinite"/>`;
  // light rays: thin soft wedges that turn slowly
  const rays = Array.from({ length: 12 }, (_, k) => {
    const ang = (k * 30 + (k % 3) * 7) * (Math.PI / 180), len = k % 2 ? 15 : 25, half = (k % 2 ? 1.1 : 1.6) * (Math.PI / 180);
    const p1 = [LX + Math.cos(ang - half) * len, LY + Math.sin(ang - half) * len], p2 = [LX + Math.cos(ang + half) * len, LY + Math.sin(ang + half) * len];
    return `<path d="M${LX} ${LY} L${p1[0].toFixed(2)} ${p1[1].toFixed(2)} L${p2[0].toFixed(2)} ${p2[1].toFixed(2)} Z" fill="url(#ry-${id})"/>`;
  }).join('');
  // behind Lumi: a wide amber haze, a lime-gold bloom and the rays
  const lightBack = `
    <g>${flash(0.5, 1)}
      <circle cx="${LX}" cy="${LY}" r="26" fill="url(#ha-${id})"/>
      <circle cx="${LX}" cy="${LY}" r="12" fill="#ffae1a" opacity=".6" filter="url(#sb-${id})"/>
      <circle cx="${LX}" cy="${LY}" r="6.5" fill="#f2ff8a" opacity=".55" filter="url(#nb-${id})"/>
    </g>
    <g opacity=".6">${flash(0.35, 0.75)}
      <g><animateTransform attributeName="transform" type="rotate" values="0 ${LX} ${LY};360 ${LX} ${LY}" dur="60s" repeatCount="indefinite"/>${rays}</g>
    </g>`;
  // in front of Lumi: a white-hot core and a fine star-shaped glint
  const lightFront = `
    <g>${flash(0.45, 1)}
      <circle cx="${LX}" cy="${LY}" r="3.2" fill="#fffbe0" opacity=".75" filter="url(#nb-${id})"/>
      <circle cx="${LX}" cy="${LY}" r="1.25" fill="#ffffff"/>
      <g><animateTransform attributeName="transform" type="rotate" values="-6 ${LX} ${LY};6 ${LX} ${LY};-6 ${LX} ${LY}" dur="9s" repeatCount="indefinite"/>
        <ellipse cx="${LX}" cy="${LY}" rx="12" ry=".32" fill="#fff6d0" opacity=".85" filter="url(#fl-${id})"/>
        <ellipse cx="${LX}" cy="${LY}" rx=".3" ry="7.5" fill="#fff6d0" opacity=".75" filter="url(#fl-${id})"/>
        <ellipse cx="${LX}" cy="${LY}" rx="4.2" ry=".2" fill="#ffffff" transform="rotate(45 ${LX} ${LY})" opacity=".55"/>
        <ellipse cx="${LX}" cy="${LY}" rx="4.2" ry=".2" fill="#ffffff" transform="rotate(-45 ${LX} ${LY})" opacity=".55"/>
      </g>
    </g>`;

  // five habit segments around Lumi (top, clockwise). The first three are done and glow.
  const R = 38.5, gap = 7;
  const pt = (deg: number) => [(60 + R * Math.cos((deg * Math.PI) / 180)).toFixed(2), (60 + R * Math.sin((deg * Math.PI) / 180)).toFixed(2)];
  const DONE = 3, TOTAL = 5;
  const segments = Array.from({ length: TOTAL }, (_, k) => {
    const a0 = -90 + k * 72 + gap / 2, a1 = -90 + (k + 1) * 72 - gap / 2;
    const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
    const d = `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`;
    const len = ((a1 - a0) * Math.PI * R) / 180;
    if (k >= DONE) {
      const next = k === DONE; // the next habit to do: light slowly fills it, then fades, again and again
      return `<path d="${d}" fill="none" stroke="#c3c0ff" stroke-opacity=".16" stroke-width="2.4" stroke-linecap="round"/>
    ${next ? `<path d="${d}" fill="none" stroke="#ffc93c" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="${len.toFixed(2)} ${len.toFixed(2)}" stroke-dashoffset="${len.toFixed(2)}" opacity=".7">
      <animate attributeName="stroke-dashoffset" values="${len.toFixed(2)};${(len * 0.35).toFixed(2)};${(len * 0.35).toFixed(2)}" keyTimes="0;.75;1" calcMode="spline" keySplines=".4 0 .6 1;0 0 1 1" dur="4.8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;.75;.75;0" keyTimes="0;.15;.82;1" dur="4.8s" repeatCount="indefinite"/></path>` : ''}`;
    }
    return `<path d="${d}" fill="none" stroke="#ff9d00" stroke-opacity=".9" stroke-width="6" stroke-linecap="round" filter="url(#nb-${id})"/>
    <path d="${d}" fill="none" stroke="url(#ar-${id})" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#fffbe8" stroke-width=".7" stroke-linecap="round"/>`;
  }).join('');
  return `<g style="color:#ede5d5">
  <defs>
    <linearGradient id="ar-${id}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="100" y2="100"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff8a00"/></linearGradient>
    <radialGradient id="ry-${id}" gradientUnits="userSpaceOnUse" cx="53" cy="77.5" r="25"><stop offset=".12" stop-color="#fff4c0" stop-opacity=".55"/><stop offset=".5" stop-color="#ffd25a" stop-opacity=".22"/><stop offset="1" stop-color="#ffd25a" stop-opacity="0"/></radialGradient>
    <radialGradient id="bg-${id}" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#1f1940"/><stop offset=".55" stop-color="#0d0b1a"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <radialGradient id="ha-${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd25a" stop-opacity=".62"/><stop offset=".35" stop-color="#f5b301" stop-opacity=".22"/><stop offset="1" stop-color="#f5b301" stop-opacity="0"/></radialGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5.5"/></filter>
${flyDefs}
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <circle cx="56" cy="72" r="40" fill="url(#ha-${id})" opacity=".55"/>
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>
  ${dust}${stars}

  <!-- five habits for today, three done: neon amber segments, clear of the text ring -->
  ${segments}
  <!-- a tiny companion light circling Lumi -->
  <g transform="rotate(-18 60 62)">
    <circle r="3.6" fill="#c3c0ff" opacity=".55" filter="url(#nb-${id})"><animateMotion dur="9s" repeatCount="indefinite" path="M 24 62 A 36 13 0 1 0 96 62 A 36 13 0 1 0 24 62"/></circle>
    <circle r="1.4" fill="#f3f1ff"><animateMotion dur="9s" repeatCount="indefinite" path="M 24 62 A 36 13 0 1 0 96 62 A 36 13 0 1 0 24 62"/></circle>
  </g>

  ${sparks}

  <!-- Lumi drifts in a soft loop (two slow waves at different speeds) and tilts nose-up as it rises; the light moves with it -->
  <g>
    <animateTransform attributeName="transform" type="translate" values="-1.3 0;1.3 0;-1.3 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="7.4s" repeatCount="indefinite"/>
    <animateTransform attributeName="transform" type="translate" values="0 1.1;0 -1.5;0 1.1" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="3.1s" additive="sum" repeatCount="indefinite"/>
    <g><animateTransform attributeName="transform" type="rotate" values="2 60 60;-3 60 60;2 60 60" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="3.1s" repeatCount="indefinite"/>
  ${lightBack}
  ${firefly}
  ${lightFront}
    </g>
  </g>

  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">${code} · ${year}</textPath></text>
</g>`;
}


// Future Cast: "twenty spreadsheets become one system". Spreadsheet tiles fly in and dissolve into a
// glowing glass "F" core that hovers over a neon grid floor moving forward. Module lights orbit it in
// the dashboard's colours, and a ring of 15 segments (15+ areas in one app) lights up in turn.
function futurecast(id: string, code: string, year: string) {
  const BLUE = '#3b82f6', CYAN = '#5ee1ff', VIOLET = '#8b5cf6', GREEN = '#22c55e', ORANGE = '#f97316';
  const mods = [BLUE, VIOLET, GREEN, ORANGE];
  // 15 segments around the core
  const R = 39.5, n = 15, gap = 6, chase = 6;
  const seg = Array.from({ length: n }, (_, k) => {
    const a0 = ((-90 + (k * 360) / n + gap / 2) * Math.PI) / 180, a1 = ((-90 + ((k + 1) * 360) / n - gap / 2) * Math.PI) / 180;
    const p = (a: number) => `${(60 + R * Math.cos(a)).toFixed(2)} ${(60 + R * Math.sin(a)).toFixed(2)}`;
    const col = mods[k % 4];
    const b = ((k * chase) / n).toFixed(2);
    return `<path d="M${p(a0)} A${R} ${R} 0 0 1 ${p(a1)}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" opacity=".28">
      <animate attributeName="opacity" values=".22;1;.22;.22" keyTimes="0;.08;.3;1" dur="${chase}s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="stroke-width" values="2.2;3.4;2.2;2.2" keyTimes="0;.08;.3;1" dur="${chase}s" begin="${b}s" repeatCount="indefinite"/>
    </path>`;
  }).join('');
  // the neon grid floor: converging lines + horizontal lines that travel towards you
  const vp = [60, 60];
  const rays = Array.from({ length: 13 }, (_, k) => {
    const x = -12 + k * 12;
    return `<line x1="${vp[0]}" y1="${vp[1]}" x2="${x}" y2="104" stroke="url(#gf-${id})" stroke-width=".55"/>`;
  }).join('');
  const rows = Array.from({ length: 5 }, (_, k) =>
    `<line x1="0" x2="120" stroke="${CYAN}" stroke-width=".6">
      <animate attributeName="y1" values="66;101" dur="3s" begin="${(-k * 0.6).toFixed(1)}s" calcMode="spline" keySplines=".55 0 1 1" repeatCount="indefinite"/>
      <animate attributeName="y2" values="66;101" dur="3s" begin="${(-k * 0.6).toFixed(1)}s" calcMode="spline" keySplines=".55 0 1 1" repeatCount="indefinite"/>
      <animate attributeName="stroke-opacity" values="0;.75;.2" dur="3s" begin="${(-k * 0.6).toFixed(1)}s" repeatCount="indefinite"/>
    </line>`).join('');
  // spreadsheet tiles flying into the core: [startX, startY, ctrlX, ctrlY, delay, colour]
  const fly: [number, number, number, number, number, string][] = [
    [22, 30, 30, 50, 0, GREEN], [98, 28, 92, 46, 0.8, '#e6edf7'], [16, 62, 34, 66, 1.6, '#e6edf7'],
    [104, 64, 88, 70, 2.4, GREEN], [40, 18, 44, 34, 3.2, '#e6edf7'], [82, 16, 76, 32, 4.0, GREEN],
  ];
  const sheet = (c: string) => `<rect x="-4.2" y="-3" width="8.4" height="6" rx=".9" fill="${c}" fill-opacity=".9"/>
      <path d="M-4.2 -1 H4.2 M-4.2 1 H4.2 M-1.4 -3 V3 M1.4 -3 V3" stroke="#0b1428" stroke-opacity=".55" stroke-width=".45"/>
      <rect x="-4.2" y="-3" width="8.4" height="2" rx=".9" fill="#0b1428" fill-opacity=".25"/>`;
  const tiles = fly.map(([x, y, cx, cy, d, c]) => `<g opacity="0">
      <animateMotion path="M${x} ${y} Q${cx} ${cy} 60 54" dur="4.8s" begin="${d}s" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".5 0 .8 .6" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.75;1" dur="4.8s" begin="${d}s" repeatCount="indefinite"/>
      <g><animateTransform attributeName="transform" type="scale" values="1;.95;.25" keyTimes="0;.6;1" dur="4.8s" begin="${d}s" repeatCount="indefinite"/>
        <rect x="-6" y="-4.6" width="12" height="9.2" rx="2" fill="${c === GREEN ? GREEN : CYAN}" opacity=".35" filter="url(#nb-${id})"/>
        ${sheet(c)}
      </g>
    </g>`).join('');
  const orbitPath = 'M 28 54 A 32 9.5 0 1 0 92 54 A 32 9.5 0 1 0 28 54';
  const nodes = mods.map((c, k) => `<g>
      <circle r="3.6" fill="${c}" opacity=".7" filter="url(#nb-${id})"><animateMotion path="${orbitPath}" dur="12s" begin="${-k * 3}s" repeatCount="indefinite"/></circle>
      <circle r="2" fill="${c}"><animateMotion path="${orbitPath}" dur="12s" begin="${-k * 3}s" repeatCount="indefinite"/></circle>
      <circle r=".9" fill="#ffffff"><animateMotion path="${orbitPath}" dur="12s" begin="${-k * 3}s" repeatCount="indefinite"/></circle>
    </g>`).join('');
  const twinkles: [number, number, number, number][] = [[27, 40, 2, 0.4], [94, 38, 2.4, 1.6], [88, 22, 1.6, 2.6], [30, 22, 1.5, 3.3]];
  const stars = twinkles.map(([x, y, sz, b]) => `<path d="M${x} ${y - sz} Q${x} ${y} ${x + sz} ${y} Q${x} ${y} ${x} ${y + sz} Q${x} ${y} ${x - sz} ${y} Q${x} ${y} ${x} ${y - sz}Z" fill="#dff6ff" opacity=".2"><animate attributeName="opacity" values=".15;1;.15" dur="${(2.6 + b / 3).toFixed(1)}s" begin="${b}s" repeatCount="indefinite"/></path>`).join('');
  // the "F" mark, as in the app's logo
  const F = 'M54.6 46.6 H66.4 V50.6 H58.9 V53.3 H64.8 V57.1 H58.9 V62.2 H54.6 Z';
  return `<g style="color:#ede5d5">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="44%" r="64%"><stop offset="0" stop-color="#11244a"/><stop offset=".55" stop-color="#0a1226"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <radialGradient id="ha-${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${BLUE}" stop-opacity=".7"/><stop offset=".4" stop-color="${BLUE}" stop-opacity=".2"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
    <linearGradient id="tl-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb2ff"/><stop offset=".45" stop-color="#2f6df0"/><stop offset="1" stop-color="#1a3fae"/></linearGradient>
    <linearGradient id="gl-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
    <linearGradient id="gf-${id}" gradientUnits="userSpaceOnUse" x1="0" y1="62" x2="0" y2="100"><stop offset="0" stop-color="${CYAN}" stop-opacity="0"/><stop offset=".5" stop-color="${CYAN}" stop-opacity=".45"/><stop offset="1" stop-color="${CYAN}" stop-opacity=".15"/></linearGradient>
    <linearGradient id="sc-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".5" stop-color="#e8f4ff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5"/></filter>
    <clipPath id="fl-${id}"><path d="M0 64 H120 V120 H0 Z"/></clipPath>
    <clipPath id="in-${id}"><circle cx="60" cy="60" r="36.5"/></clipPath>
    <clipPath id="tile-${id}"><rect x="46.5" y="41" width="27" height="27" rx="6.5"/></clipPath>
    <clipPath id="fr-${id}"><rect x="0" y="54" width="120" height="66"/></clipPath>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>
  ${stars}

  <!-- 15+ areas, one app: segments light up in turn -->
  ${seg}

  <!-- neon grid floor, moving forward -->
  <g clip-path="url(#in-${id})"><g clip-path="url(#fl-${id})">
    <rect x="0" y="64" width="120" height="56" fill="${BLUE}" opacity=".06"/>
    ${rays}${rows}
    <line x1="0" y1="64.3" x2="120" y2="64.3" stroke="${CYAN}" stroke-opacity=".55" stroke-width=".5"/>
  </g></g>
  <ellipse cx="60" cy="64.5" rx="34" ry="2.2" fill="${VIOLET}" opacity=".55" filter="url(#nb-${id})"/>
  <ellipse cx="60" cy="74" rx="20" ry="4.6" fill="${BLUE}" opacity=".55" filter="url(#sb-${id})"><animate attributeName="opacity" values=".35;.7;.35" dur="3.2s" repeatCount="indefinite"/></ellipse>

  <!-- radar pings from the core -->
  ${[0, 1.1, 2.2].map((b) => `<circle cx="60" cy="54.5" r="14" fill="none" stroke="${CYAN}" stroke-width=".8" opacity="0">
    <animate attributeName="r" values="14;34" dur="3.3s" begin="${b}s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".7;0" dur="3.3s" begin="${b}s" repeatCount="indefinite"/>
  </circle>`).join('')}

  <!-- spreadsheets flying in -->
  ${tiles}

  <!-- orbit with module lights: back half -->
  <g transform="rotate(-10 60 54)">
    <ellipse cx="60" cy="54" rx="32" ry="9.5" fill="none" stroke="#9cc3ff" stroke-opacity=".28" stroke-width=".7" stroke-dasharray="1.5 2.5"/>
    ${nodes}
  </g>

  <!-- the core: glass F tile, floating -->
  <g>
    <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur="3.2s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" repeatCount="indefinite"/>
    <circle cx="60" cy="54.5" r="24" fill="url(#ha-${id})"/>
    <rect x="45" y="39.5" width="30" height="30" rx="7.5" fill="${BLUE}" opacity=".9" filter="url(#sb-${id})"><animate attributeName="opacity" values=".6;1;.6" dur="3.2s" repeatCount="indefinite"/></rect>
    <rect x="46.5" y="41" width="27" height="27" rx="6.5" fill="url(#tl-${id})"/>
    <g clip-path="url(#tile-${id})">
      <path d="M46.5 41 H73.5 L46.5 60 Z" fill="url(#gl-${id})" opacity=".55"/>
      <path d="M46 46 H74 M46 51 H74 M46 56 H74 M46 61 H74 M51.5 40 V68 M57 40 V68 M62.5 40 V68 M68 40 V68" stroke="#ffffff" stroke-opacity=".07" stroke-width=".4"/>
      <rect x="44" y="40" width="32" height="5" fill="url(#sc-${id})" opacity=".6"><animate attributeName="y" values="36;68" dur="2.6s" repeatCount="indefinite"/></rect>
    </g>
    <rect x="46.5" y="41" width="27" height="27" rx="6.5" fill="none" stroke="${CYAN}" stroke-width="1.8" opacity=".7" filter="url(#nb-${id})"/>
    <rect x="46.5" y="41" width="27" height="27" rx="6.5" fill="none" stroke="#cfe6ff" stroke-width=".7"/>
    <path d="${F}" fill="#ffffff" opacity=".9" filter="url(#nb-${id})"/>
    <path d="${F}" fill="#ffffff"/>
    <!-- HUD brackets -->
    <path d="M43 43 V39.5 H46.5 M77 43 V39.5 H73.5 M43 66 V69.5 H46.5 M77 66 V69.5 H73.5" fill="none" stroke="${CYAN}" stroke-width=".8" stroke-linecap="round" opacity=".85"/>
  </g>

  <!-- orbit: front half over the core -->
  <g transform="rotate(-10 60 54)"><g clip-path="url(#fr-${id})">
    <ellipse cx="60" cy="54" rx="32" ry="9.5" fill="none" stroke="#9cc3ff" stroke-opacity=".5" stroke-width=".8" stroke-dasharray="1.5 2.5"/>
    ${nodes}
  </g></g>

  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">${code} · ${year}</textPath></text>
</g>`;
}


// Project 300: "the Arena Engine". A small brass clockwork machine that runs the match. The big gear's
// enamel face is engraved with the arena (river, lane, both bases) and holds the server, a white-gold crystal
// in a brass bezel. Two gears carry the blue and red team crystals. The gears tick like a clock, one step per
// server tick, and because their teeth are locked together they can never fall out of step: everyone sees the
// same game. On each tick the core flashes, a spark jumps to both crystals at once, the anchor rocks and the
// pressure gauge's needle jumps.
function p300(id: string, code: string, year: string) {
  const BLUE = '#3b82f6', BLUE2 = '#7cc4ff', RED = '#ef4444', RED2 = '#ff8a8a', GOLD = '#ffd27a';
  const twinkles: [number, number, number, number][] = [[24, 30, 1.8, 0.3], [96, 32, 2, 1.4], [92, 86, 1.5, 2.2], [27, 88, 1.4, 0.9]];
  const stars = twinkles.map(([x, y, sz, b]) => `<path d="M${x} ${y - sz} Q${x} ${y} ${x + sz} ${y} Q${x} ${y} ${x} ${y + sz} Q${x} ${y} ${x - sz} ${y} Q${x} ${y} ${x} ${y - sz}Z" fill="#f3e9ff" opacity=".2"><animate attributeName="opacity" values=".15;1;.15" dur="${(2.6 + b / 3).toFixed(1)}s" begin="${b}s" repeatCount="indefinite"/></path>`).join('');
  const f = (n: number) => n.toFixed(2);
  const rad = (d: number) => (d * Math.PI) / 180;
  const TICK = 1.2; // one server tick

  // a gear outline: z teeth of module m, centred at (cx, cy); teeth centred at phase + k * 360/z
  const gearPath = (cx: number, cy: number, z: number, m: number, phase: number) => {
  const r = (m * z) / 2, rr = r - 1.2 * m, rt = r + m, p = 360 / z, pts: string[] = [];
  for (let k = 0; k < z; k++) {
    const c = phase + k * p;
    for (const [a, R] of [[c - 0.5 * p, rr], [c - 0.27 * p, rr], [c - 0.15 * p, rt], [c + 0.15 * p, rt], [c + 0.27 * p, rr]] as [number, number][])
      pts.push(`${f(cx + R * Math.cos(rad(a)))} ${f(cy + R * Math.sin(rad(a)))}`);
  }
  return { d: `M${pts.join(' L')} Z`, r, rr, rt };
  };
  // a clock tick: a quick step, then a hold, repeated; n ticks per loop
  const ticking = (cx: number, cy: number, step: number, n: number) => {
  const vals = ['0'], times = ['0'], spl: string[] = [];
  for (let k = 0; k < n; k++) {
    vals.push(f((k + 1) * step), f((k + 1) * step));
    times.push(f((k + 0.2) / n).replace(/0+$/, ''), k === n - 1 ? '1' : f((k + 1) / n));
    spl.push('.3 0 .15 1', '0 0 1 1');
  }
  return `<animateTransform attributeName="transform" type="rotate" values="${vals.map((v) => `${v} ${cx} ${cy}`).join(';')}" keyTimes="${times.join(';')}" calcMode="spline" keySplines="${spl.join(';')}" dur="${f(n * TICK)}s" repeatCount="indefinite"/>`;
  };
  const brass = (gid: string, cx: number, cy: number, r: number) => `<radialGradient id="${gid}-${id}" gradientUnits="userSpaceOnUse" cx="${f(cx - r * 0.35)}" cy="${f(cy - r * 0.4)}" r="${f(r * 1.5)}"><stop offset="0" stop-color="#fff8dc"/><stop offset=".3" stop-color="#f2c262"/><stop offset=".68" stop-color="#9a6318"/><stop offset="1" stop-color="#3a2206"/></radialGradient>`;
  const gear = (gid: string, cx: number, cy: number, z: number, m: number, phase: number, step: number, n: number, inner: string) => {
  const g = gearPath(cx, cy, z, m, phase);
  return `<g>${ticking(cx, cy, step, n)}
    <path d="${g.d}" fill="#000" opacity=".7" transform="translate(1.2 2.2)" filter="url(#nb-${id})"/>
    <path d="${g.d}" fill="#4a2a06" transform="translate(.55 .95)"/>
    <path d="${g.d}" fill="url(#${gid}-${id})" stroke="#2a1604" stroke-width=".35" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="${f(g.rr - 0.9)}" fill="none" stroke="#fff6d8" stroke-opacity=".6" stroke-width=".3"/>
    <circle cx="${cx}" cy="${cy}" r="${f(g.rr - 1.7)}" fill="none" stroke="#2a1604" stroke-opacity=".7" stroke-width=".25"/>
    <circle cx="${cx}" cy="${cy}" r="${f(g.rr - 1.3)}" fill="none" stroke="#2a1604" stroke-opacity=".55" stroke-width=".25" stroke-dasharray=".25 1.1"/>
    <path d="${g.d}" fill="none" stroke="url(#rim-${id})" stroke-width="1.6" stroke-opacity=".55" filter="url(#nb-${id})"/>
    <path d="${g.d}" fill="none" stroke="url(#rim-${id})" stroke-width=".45"/>
    ${inner}
  </g>`;
  };
  const spokes = (cx: number, cy: number, r0: number, r1: number, n: number) => {
  const cut = `<circle cx="${cx}" cy="${cy}" r="${f(r1)}" fill="#140d16"/>`;
  const arms = Array.from({ length: n }, (_, k) => { const a = rad((k * 360) / n); const w = 1.1;
    const p = (rr: number, s: number) => `${f(cx + rr * Math.cos(a) - s * w * Math.sin(a))} ${f(cy + rr * Math.sin(a) + s * w * Math.cos(a))}`;
    return `<path d="M${p(r0, -1)} L${p(r1 + 0.3, -1)} L${p(r1 + 0.3, 1)} L${p(r0, 1)} Z" fill="url(#br-s-${id})"/>`; }).join('');
  return cut + arms + `<circle cx="${cx}" cy="${cy}" r="${f(r0 + 0.6)}" fill="url(#br-s-${id})" stroke="#3a2408" stroke-width=".3"/>`;
  };
  const rivets = (cx: number, cy: number, r: number, n: number) => Array.from({ length: n }, (_, k) => { const a = rad((k * 360) / n + 10);
  return `<circle cx="${f(cx + r * Math.cos(a))}" cy="${f(cy + r * Math.sin(a))}" r=".55" fill="#ffe7a8" stroke="#5a3810" stroke-width=".2"/>`; }).join('');
  // a team crystal standing in a brass collar
  const crystal = (x: number, y: number, h: number, w: number, c: string, c2: string) => `
  <circle cx="${x}" cy="${f(y - h * 0.55)}" r="${f(h * 0.7)}" fill="${c}" opacity=".5" filter="url(#sb-${id})"/>
  <circle cx="${x}" cy="${f(y - h * 0.55)}" r="${f(h * 0.35)}" fill="${c2}" opacity=".6" filter="url(#nb-${id})"/>
  <path d="M${x} ${f(y - h)} L${f(x - w)} ${f(y - h * 0.45)} L${x} ${y} L${f(x + w)} ${f(y - h * 0.45)} Z" fill="${c}" opacity=".7" filter="url(#nb-${id})"/>
  <path d="M${x} ${f(y - h)} L${f(x - w)} ${f(y - h * 0.45)} L${x} ${y} Z" fill="${c2}"/>
  <path d="M${x} ${f(y - h)} L${f(x + w)} ${f(y - h * 0.45)} L${x} ${y} Z" fill="${c}"/>
  <path d="M${x} ${f(y - h)} L${f(x - w)} ${f(y - h * 0.45)} L${x} ${y} L${f(x + w)} ${f(y - h * 0.45)} Z" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width=".3" stroke-linejoin="round"/>
  <path d="M${f(x - w * 0.5)} ${f(y - h * 0.72)} L${f(x - w * 0.2)} ${f(y - h * 0.88)}" stroke="#fff" stroke-opacity=".85" stroke-width=".45" stroke-linecap="round"/>
  <path d="M${f(x - w - 1.5)} ${f(y - 0.8)} L${f(x + w + 1.5)} ${f(y - 0.8)} L${f(x + w * 0.55)} ${f(y + 2.6)} L${f(x - w * 0.55)} ${f(y + 2.6)} Z" fill="url(#br-s-${id})" stroke="#2a1604" stroke-width=".3" stroke-linejoin="round"/>
  <path d="M${f(x - w - 1.2)} ${f(y - 0.5)} L${f(x + w + 1.2)} ${f(y - 0.5)}" stroke="#fff8dc" stroke-width=".35" stroke-opacity=".8"/>
  ${[-1, 1].map((sd) => `<path d="M${f(x + sd * (w + 1.1))} ${f(y - 0.6)} L${f(x + sd * (w * 0.92))} ${f(y - h * 0.36)}" stroke="#2a1604" stroke-width="1.25" stroke-linecap="round"/>
  <path d="M${f(x + sd * (w + 1.1))} ${f(y - 0.6)} L${f(x + sd * (w * 0.92))} ${f(y - h * 0.36)}" stroke="url(#br-s-${id})" stroke-width=".8" stroke-linecap="round"/>
  <circle cx="${f(x + sd * (w * 0.92))}" cy="${f(y - h * 0.36)}" r=".5" fill="#fff4cc"/>`).join('')}`;
  const flashOnTick = (lo: number, hi: number) => `<animate attributeName="opacity" values="${hi};${lo};${lo}" keyTimes="0;.45;1" dur="${TICK}s" repeatCount="indefinite"/>`;
  const bolt = (d: string, c: string, k: number) => `<g opacity="0"><animate attributeName="opacity" values="${k ? '0;0;1;0;0' : '1;0;0;0;0'}" keyTimes="${k ? '0;.499;.5;.62;1' : '0;.12;.5;.9;1'}" dur="${TICK * 2}s" repeatCount="indefinite"/>
    <path d="${d}" fill="none" stroke="${c}" stroke-width="1.4" stroke-opacity=".7" filter="url(#nb-${id})" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#ffffff" stroke-width=".28" stroke-linejoin="round" stroke-linecap="round"/></g>`;

  // layout: centre gear 20 teeth, side gears 10 teeth, so the sides turn twice as fast and stay meshed
  const M = 1.6, CX = 60, CY = 60, Z0 = 20, Z1 = 10, D = (M * (Z0 + Z1)) / 2;
  const LX = CX - D, RX = CX + D;
  const center = gearPath(CX, CY, Z0, M, 0);
  const engineDefs = `
  ${brass('br-c', CX, CY, center.rt)}${brass('br-l', LX, CY, 9.6)}${brass('br-r', RX, CY, 9.6)}
  <linearGradient id="br-s-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4cc"/><stop offset=".45" stop-color="#d89a3a"/><stop offset="1" stop-color="#4e300a"/></linearGradient>
  <linearGradient id="iron-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3348"/><stop offset=".5" stop-color="#211c2c"/><stop offset="1" stop-color="#120f19"/></linearGradient>
  <radialGradient id="enamel-${id}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#1d1834"/><stop offset="1" stop-color="#0a0814"/></radialGradient>
  <radialGradient id="core-${id}" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#fff1c4"/><stop offset="1" stop-color="#ffb84a"/></radialGradient>
  <linearGradient id="rim-${id}" gradientUnits="userSpaceOnUse" x1="${LX - 12}" y1="0" x2="${RX + 12}" y2="0"><stop offset="0" stop-color="${BLUE2}"/><stop offset=".36" stop-color="${BLUE2}" stop-opacity="0"/><stop offset=".64" stop-color="${RED2}" stop-opacity="0"/><stop offset="1" stop-color="${RED2}"/></linearGradient>
  <linearGradient id="plate-ed-${id}" gradientUnits="userSpaceOnUse" x1="${LX - 14}" y1="0" x2="${RX + 14}" y2="0"><stop offset="0" stop-color="${BLUE2}"/><stop offset=".5" stop-color="${GOLD}"/><stop offset="1" stop-color="${RED2}"/></linearGradient>
  <radialGradient id="vig-${id}" cx="50%" cy="48%" r="50%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
  <radialGradient id="glass-${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#2a2440"/><stop offset="1" stop-color="#07060e"/></radialGradient>
  <radialGradient id="haze-b-${id}"><stop offset="0" stop-color="${BLUE}" stop-opacity=".55"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
  <radialGradient id="haze-r-${id}"><stop offset="0" stop-color="${RED}" stop-opacity=".55"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient>
  <clipPath id="face-${id}"><circle cx="${CX}" cy="${CY}" r="12.4"/></clipPath>
  `;
  const face = `
  <circle cx="${CX}" cy="${CY}" r="13.2" fill="url(#br-s-${id})" stroke="#3a2408" stroke-width=".35"/>
  ${rivets(CX, CY, 12.9, 12)}
  <circle cx="${CX}" cy="${CY}" r="12.2" fill="url(#enamel-${id})" stroke="#2a1a06" stroke-width=".4"/>
  <circle cx="${CX}" cy="${CY}" r="11.7" fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-opacity=".35" filter="url(#nb-${id})"/>
  <circle cx="${CX}" cy="${CY}" r="11.7" fill="none" stroke="#ffe7a8" stroke-width=".35"/>
  <g clip-path="url(#face-${id})" opacity=".9">
    <path d="M${CX - 10} ${CY} L${CX} ${CY - 6.4} L${CX + 10} ${CY} L${CX} ${CY + 6.4} Z" fill="none" stroke="#d9a54a" stroke-width=".35"/>
    <path d="M${CX - 7.4} ${CY} L${CX + 7.4} ${CY}" stroke="#d9a54a" stroke-width=".25" stroke-dasharray=".8 .8"/>
    <path d="M${CX} ${CY - 6.4} C${CX - 1.6} ${CY - 3} ${CX + 1.6} ${CY - 1.4} ${CX} ${CY} C${CX - 1.6} ${CY + 1.6} ${CX + 1.6} ${CY + 3} ${CX} ${CY + 6.4}" fill="none" stroke="#5ee1ff" stroke-width=".4" stroke-opacity=".7"/>
    <circle cx="${CX - 8.6}" cy="${CY}" r=".9" fill="${BLUE2}"/><circle cx="${CX + 8.6}" cy="${CY}" r=".9" fill="${RED2}"/>
    ${Array.from({ length: 24 }, (_, k) => { const a = rad(k * 15); return `<path d="M${f(CX + 11 * Math.cos(a))} ${f(CY + 11 * Math.sin(a))} L${f(CX + 12 * Math.cos(a))} ${f(CY + 12 * Math.sin(a))}" stroke="#d9a54a" stroke-width="${k % 6 ? 0.2 : 0.45}"/>`; }).join('')}
  </g>
  <!-- the server: a white-gold crystal in a brass claw cage -->
  <circle cx="${CX}" cy="${CY}" r="9" fill="${GOLD}" opacity=".5" filter="url(#sb-${id})">${flashOnTick(0.3, 0.7)}</circle>
  <circle cx="${CX}" cy="${CY}" r="4.6" fill="#fff4cc" opacity=".5" filter="url(#nb-${id})">${flashOnTick(0.25, 0.65)}</circle>
  <path d="M${CX} ${CY - 5.4} L${CX + 3.3} ${CY} L${CX} ${CY + 5.4} L${CX - 3.3} ${CY} Z" fill="url(#core-${id})" stroke="#fff8e0" stroke-width=".3"/>
  <path d="M${CX} ${CY - 5.4} L${CX - 3.3} ${CY} L${CX} ${CY + 5.4} Z" fill="#ffffff" opacity=".45"/>
  <circle cx="${CX}" cy="${CY}" r="6.6" fill="none" stroke="#2a1604" stroke-width="1.3"/>
  <circle cx="${CX}" cy="${CY}" r="6.6" fill="none" stroke="url(#br-s-${id})" stroke-width=".85"/>
  <circle cx="${CX}" cy="${CY}" r="6.9" fill="none" stroke="#fff8dc" stroke-width=".2" stroke-opacity=".7"/>
  ${[[0, -1, 5.2], [1, 0, 3.1], [0, 1, 5.2], [-1, 0, 3.1]].map(([dx, dy, tip]) => {
    const p = (r: number) => `${f(CX + dx * r)} ${f(CY + dy * r)}`;
    return `<path d="M${p(6.6)} L${p(tip)}" stroke="#2a1604" stroke-width="1.35" stroke-linecap="round"/><path d="M${p(6.6)} L${p(tip)}" stroke="#dca448" stroke-width=".85" stroke-linecap="round"/><path d="M${p(6.4)} L${p(tip + 0.3)}" stroke="#fff4cc" stroke-width=".25" stroke-linecap="round" stroke-opacity=".8"/><circle cx="${f(CX + dx * tip)}" cy="${f(CY + dy * tip)}" r=".55" fill="#fff4cc"/>`;
  }).join('')}`;
  const N = 20; // ticks per loop: the centre gear turns once, the side gears twice
  const engine = `
  <!-- colour haze behind the team crystals -->
  <ellipse cx="${LX}" cy="${CY - 8}" rx="16" ry="14" fill="url(#haze-b-${id})" opacity=".75"/><ellipse cx="${RX}" cy="${CY - 8}" rx="16" ry="14" fill="url(#haze-r-${id})" opacity=".75"/>
  <!-- a dark iron back plate that holds the machine, with rivets and a fine neon edge -->
  <path d="M${LX - 13} ${CY - 7} Q${LX - 13} ${CY - 13} ${LX - 6} ${CY - 13} L${CX - 16} ${CY - 13} A22 22 0 0 1 ${CX + 16} ${CY - 13} L${RX + 6} ${CY - 13} Q${RX + 13} ${CY - 13} ${RX + 13} ${CY - 7} L${RX + 13} ${CY + 7} Q${RX + 13} ${CY + 13} ${RX + 6} ${CY + 13} L${CX + 16} ${CY + 13} A22 22 0 0 1 ${CX - 16} ${CY + 13} L${LX - 6} ${CY + 13} Q${LX - 13} ${CY + 13} ${LX - 13} ${CY + 7} Z" fill="#000" opacity=".6" transform="translate(1 2)" filter="url(#nb-${id})"/>
  <path d="M${LX - 13} ${CY - 7} Q${LX - 13} ${CY - 13} ${LX - 6} ${CY - 13} L${CX - 16} ${CY - 13} A22 22 0 0 1 ${CX + 16} ${CY - 13} L${RX + 6} ${CY - 13} Q${RX + 13} ${CY - 13} ${RX + 13} ${CY - 7} L${RX + 13} ${CY + 7} Q${RX + 13} ${CY + 13} ${RX + 6} ${CY + 13} L${CX + 16} ${CY + 13} A22 22 0 0 1 ${CX - 16} ${CY + 13} L${LX - 6} ${CY + 13} Q${LX - 13} ${CY + 13} ${LX - 13} ${CY + 7} Z" fill="url(#iron-${id})"/>
  <path d="M${LX - 13} ${CY - 7} Q${LX - 13} ${CY - 13} ${LX - 6} ${CY - 13} L${CX - 16} ${CY - 13} A22 22 0 0 1 ${CX + 16} ${CY - 13} L${RX + 6} ${CY - 13} Q${RX + 13} ${CY - 13} ${RX + 13} ${CY - 7} L${RX + 13} ${CY + 7} Q${RX + 13} ${CY + 13} ${RX + 6} ${CY + 13} L${CX + 16} ${CY + 13} A22 22 0 0 1 ${CX - 16} ${CY + 13} L${LX - 6} ${CY + 13} Q${LX - 13} ${CY + 13} ${LX - 13} ${CY + 7} Z" fill="none" stroke="url(#plate-ed-${id})" stroke-width="1.4" stroke-opacity=".45" filter="url(#nb-${id})"/>
  <path d="M${LX - 13} ${CY - 7} Q${LX - 13} ${CY - 13} ${LX - 6} ${CY - 13} L${CX - 16} ${CY - 13} A22 22 0 0 1 ${CX + 16} ${CY - 13} L${RX + 6} ${CY - 13} Q${RX + 13} ${CY - 13} ${RX + 13} ${CY - 7} L${RX + 13} ${CY + 7} Q${RX + 13} ${CY + 13} ${RX + 6} ${CY + 13} L${CX + 16} ${CY + 13} A22 22 0 0 1 ${CX - 16} ${CY + 13} L${LX - 6} ${CY + 13} Q${LX - 13} ${CY + 13} ${LX - 13} ${CY + 7} Z" fill="none" stroke="url(#plate-ed-${id})" stroke-width=".35" stroke-opacity=".9"/>
  ${[LX - 9.6, LX + 9.6, RX - 9.6, RX + 9.6].flatMap((x) => [[x, CY - 10.4], [x, CY + 10.4]]).map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r=".65" fill="#9a90bc" stroke="#1a1626" stroke-width=".2"/>`).join('')}
  <!-- the anchor: a clock escapement with ruby pallets; it rocks with every tick -->
  <g><animateTransform attributeName="transform" type="rotate" values="-7 ${CX} 36;7 ${CX} 36;-7 ${CX} 36" keyTimes="0;.5;1" calcMode="spline" keySplines=".6 0 .15 1;.6 0 .15 1" dur="${TICK * 2}s" repeatCount="indefinite"/>
    <path d="M${CX - 9.4} 43 C${CX - 8.4} 38.8 ${CX - 4.6} 36.4 ${CX} 36.2 C${CX + 4.6} 36.4 ${CX + 8.4} 38.8 ${CX + 9.4} 43" fill="none" stroke="#000" stroke-width="3.6" stroke-opacity=".5" stroke-linecap="round" filter="url(#nb-${id})" transform="translate(.6 1.2)"/>
    <path d="M${CX - 9.4} 43 C${CX - 8.4} 38.8 ${CX - 4.6} 36.4 ${CX} 36.2 C${CX + 4.6} 36.4 ${CX + 8.4} 38.8 ${CX + 9.4} 43" fill="none" stroke="#2a1604" stroke-width="3.1" stroke-linecap="round"/>
    <path d="M${CX - 9.4} 43 C${CX - 8.4} 38.8 ${CX - 4.6} 36.4 ${CX} 36.2 C${CX + 4.6} 36.4 ${CX + 8.4} 38.8 ${CX + 9.4} 43" fill="none" stroke="url(#br-s-${id})" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M${CX - 7.6} 39.2 C${CX - 5.6} 37.4 ${CX - 3} 36.8 ${CX} 36.8" fill="none" stroke="#fff8dc" stroke-width=".45" stroke-linecap="round"/>
    ${[-1, 1].map((sd) => `<path d="M${f(CX + sd * 9.4)} 41.6 L${f(CX + sd * 10.6)} 43.6 L${f(CX + sd * 9.4)} 45.8 L${f(CX + sd * 8.2)} 43.6 Z" fill="#e0244a" stroke="#5a0a16" stroke-width=".25"/>
      <path d="M${f(CX + sd * 9.4)} 41.6 L${f(CX + sd * 8.2)} 43.6 L${f(CX + sd * 9.4)} 43.9 Z" fill="#ff9ab0"/>
      <circle cx="${f(CX + sd * 9.4)}" cy="43.6" r="2" fill="#ff3a5e" opacity=".45" filter="url(#nb-${id})"/>`).join('')}
    <path d="M${CX} 36.2 L${CX} 30.6" stroke="#2a1604" stroke-width="1.7" stroke-linecap="round"/><path d="M${CX} 36.2 L${CX} 30.6" stroke="#dca448" stroke-width="1.1" stroke-linecap="round"/><path d="M${CX - 0.25} 35.6 L${CX - 0.25} 31.2" stroke="#fff4cc" stroke-width=".3" stroke-linecap="round" stroke-opacity=".8"/>
    <path d="M${CX} 27.6 C${CX + 1.8} 28.6 ${CX + 1.8} 30.6 ${CX} 31.6 C${CX - 1.8} 30.6 ${CX - 1.8} 28.6 ${CX} 27.6 Z" fill="url(#br-s-${id})" stroke="#2a1604" stroke-width=".3"/>
  </g>
  <circle cx="${CX}" cy="36.2" r="2.2" fill="url(#br-s-${id})" stroke="#2a1604" stroke-width=".35"/>
  <path d="M${CX - 1.2} 35.6 L${CX + 1.2} 36.8" stroke="#2a1604" stroke-width=".45" stroke-linecap="round"/>
  <!-- glass pipes: blue light flows in from the left, red from the right, and they meet at a brass valve -->
  ${[[`M${LX} ${CY + 6} C${LX} ${CY + 20} ${CX - 10} ${CY + 23} ${CX - 2.4} ${CY + 23}`, BLUE2], [`M${RX} ${CY + 6} C${RX} ${CY + 20} ${CX + 10} ${CY + 23} ${CX + 2.4} ${CY + 23}`, RED2]].map(([d, c]) => `
  <path d="${d}" fill="none" stroke="#3a2408" stroke-width="3.2" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="url(#br-s-${id})" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="#0d0a16" stroke-width="1.7" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${c}" stroke-width="3.4" stroke-opacity=".6" filter="url(#nb-${id})"/>
  <path d="${d}" fill="none" stroke="${c}" stroke-width="1" stroke-linecap="round" stroke-dasharray="2.2 1.6"><animate attributeName="stroke-dashoffset" values="0;-3.8" dur="${TICK}s" repeatCount="indefinite"/></path>`).join('')}
  <!-- a pressure gauge where the pipes meet: the needle jumps on every tick and settles -->
  <circle cx="${CX}" cy="${CY + 23}" r="6.4" fill="${GOLD}" opacity=".4" filter="url(#nb-${id})">${flashOnTick(0.25, 0.75)}</circle>
  <circle cx="${CX + 0.6}" cy="${CY + 24.2}" r="5" fill="#000" opacity=".6" filter="url(#nb-${id})"/>
  <circle cx="${CX}" cy="${CY + 23}" r="5" fill="url(#br-s-${id})" stroke="#2a1604" stroke-width=".35"/>
  ${rivets(CX, CY + 23, 4.45, 8)}
  <circle cx="${CX}" cy="${CY + 23}" r="3.7" fill="url(#glass-${id})" stroke="#2a1604" stroke-width=".3"/>
  ${Array.from({ length: 11 }, (_, k) => { const a = rad(150 + k * 24); return `<path d="M${f(CX + 2.6 * Math.cos(a))} ${f(CY + 23 + 2.6 * Math.sin(a))} L${f(CX + 3.3 * Math.cos(a))} ${f(CY + 23 + 3.3 * Math.sin(a))}" stroke="${k > 7 ? '#ff5a6e' : '#ffe7a8'}" stroke-width="${k % 5 ? 0.18 : 0.35}"/>`; }).join('')}
  <g><animateTransform attributeName="transform" type="rotate" values="-60 ${CX} ${CY + 23};40 ${CX} ${CY + 23};18 ${CX} ${CY + 23};22 ${CX} ${CY + 23};-60 ${CX} ${CY + 23}" keyTimes="0;.1;.3;.85;1" calcMode="spline" keySplines=".2 0 .2 1;.4 0 .6 1;0 0 1 1;.5 0 .5 1" dur="${TICK}s" repeatCount="indefinite"/>
    <path d="M${CX} ${CY + 23.6} L${CX} ${CY + 20}" stroke="#ff4a62" stroke-width=".4" stroke-linecap="round"/>
    <path d="M${CX} ${CY + 23.6} L${CX} ${CY + 20}" stroke="#ff4a62" stroke-width="1.2" stroke-opacity=".5" filter="url(#nb-${id})"/></g>
  <circle cx="${CX}" cy="${CY + 23}" r=".7" fill="url(#br-s-${id})"/>
  <path d="M${CX - 2.4} ${CY + 21} A3.2 3.2 0 0 1 ${CX + 0.6} ${CY + 19.9}" fill="none" stroke="#ffffff" stroke-width=".4" stroke-opacity=".55" stroke-linecap="round"/>
  <!-- side gears (they turn the other way, twice as fast) carrying the team crystals -->
  ${gear('br-l', LX, CY, Z1, M, 18, -36, N, spokes(LX, CY, 2.2, 5.4, 5))}
  ${gear('br-r', RX, CY, Z1, M, 18, -36, N, spokes(RX, CY, 2.2, 5.4, 5))}
  <!-- the big centre gear, ticking -->
  ${gear('br-c', CX, CY, Z0, M, 0, 18, N, '')}
  ${face}
  <!-- every tick: an arc of energy jumps to both crystals at the same moment -->
  ${[0, 1].map((k) => {
    const A = k ? [[-3.4, -2.2], [-7, -7.6], [-10.6, -5.4], [-14.4, -10.8], [-18.6, -9], [-24, -12]] : [[-3.4, -1], [-8.4, -5], [-12.4, -2.4], [-16.6, -7.4], [-20.4, -6], [-24, -10.6]];
    const br = k ? [[-10.6, -5.4], [-12.6, -1.8], [-14.6, -2.6]] : [[-16.6, -7.4], [-17.4, -12.4], [-19.6, -13.6]];
    const path = (sg: number, pts: number[][]) => 'M' + pts.map(([x, y]) => `${f(CX + sg * x)} ${f(CY + y)}`).join(' L');
    return bolt(path(1, A) + ' ' + path(1, br), BLUE2, k) + bolt(path(-1, A) + ' ' + path(-1, br), RED2, k);
  }).join('')}
  ${crystal(LX, CY + 1, 15, 3.2, BLUE, BLUE2)}
  ${crystal(RX, CY + 1, 15, 3.2, RED, RED2)}
  <g>${flashOnTick(0, 0.9)}
    <circle cx="${LX}" cy="${CY - 7}" r="5" fill="${BLUE2}" filter="url(#nb-${id})"/><circle cx="${RX}" cy="${CY - 7}" r="5" fill="${RED2}" filter="url(#nb-${id})"/>
  </g>`;
  const big = (e: string) => `<g transform="translate(60 56.5) scale(1.27) translate(-60 -60)">${e}</g>`;
  return `<g style="color:#ede5d5">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="46%" r="64%"><stop offset="0" stop-color="#1c1236"/><stop offset=".55" stop-color="#0c0a1c"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.8"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4.5"/></filter>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
    ${engineDefs}
  </defs>
  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>
  ${stars}
  <circle cx="60" cy="60" r="56" fill="url(#vig-${id})"/>
  ${big(engine)}
  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">${code} · ${year}</textPath></text>
</g>`;
}


// A Small World: the tiny planet, turning under the hooded explorer. The landmarks ride around its edge
// (The Hearth, the lighthouse, the Learning Tree, the Arcade Spire, the Lens Perch, the Signal Terminal),
// flowers sprout behind his feet, and the sun and moon circle it: when the moon is up, the sky darkens,
// stars come out and the lanterns and lighthouse glow brighter. Soft toon: lilac shadows, a storybook outline.
function asw(id: string, code: string, year: string) {
  year = (year.match(/\d{4}/) || [year])[0]; // the ring has room for the year only
  const C = [60, 60] as const, R = 22.5, P = 44, DAY = 30; // planet centre, radius, one turn (s), one day (s)
  const top = C[1] - R;
  // put something on the planet's edge, standing up: angle in degrees, clockwise from the top
  const at = (deg: number, body: string) => `<g transform="rotate(${deg} ${C[0]} ${C[1]}) translate(${C[0]} ${top})">${body}</g>`;
  const night = (lo: number, hi: number, b = 0) => `<animate attributeName="opacity" values="${lo};${hi};${lo}" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${DAY}s" begin="${b}s" repeatCount="indefinite"/>`;
  const pine = (s = 1) => `<g transform="scale(${s})"><rect x="-.35" y="-1.6" width=".7" height="1.8" fill="#6b4a3a"/><path d="M0 -7 L2.6 -1.4 H-2.6 Z" fill="#3f9a5a" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/><path d="M0 -7 L-2.6 -1.4 H-.6 Z" fill="#b9a2e8" opacity=".45"/></g>`;
  const lantern = (b: number) => `<rect x="-.3" y="-4.6" width=".6" height="4.6" fill="#4a3550"/>
      <circle cy="-5" r="3.4" fill="#ffcf7a" opacity=".5" filter="url(#nb-${id})">${night(0.35, 1, b)}</circle>
      <rect x="-1" y="-6.1" width="2" height="2.1" rx=".5" fill="#ffe7a8" stroke="#2d1f4f" stroke-width=".35"/>`;
  const cottage = `
      <g opacity=".85">${[0, 1.2, 2.4].map((b) => `<circle cx="2.2" cy="-9" r="1" fill="#efe6ff" opacity="0"><animate attributeName="cy" values="-9;-15" dur="3.6s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="r" values=".7;1.8" dur="3.6s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.7;0" dur="3.6s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('')}</g>
      <rect x="1.4" y="-9.2" width="1.4" height="3" fill="#8a5a4a" stroke="#2d1f4f" stroke-width=".35"/>
      <rect x="-3.4" y="-4.6" width="6.8" height="4.8" rx=".4" fill="#fff1dc" stroke="#2d1f4f" stroke-width=".45"/>
      <path d="M-4.4 -4.4 L0 -8.4 L4.4 -4.4 Z" fill="#e07a5f" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/>
      <rect x="-2.4" y="-3.4" width="1.6" height="1.6" fill="#ffd27a"><animate attributeName="fill" values="#c9b48a;#ffd27a;#c9b48a" dur="${DAY}s" repeatCount="indefinite"/></rect>
      <rect x=".7" y="-2.8" width="1.6" height="3" fill="#8a5a4a"/>
      <circle cx="-5.6" cy="-.6" r="1.6" fill="#ff9a3c" opacity=".7" filter="url(#nb-${id})"><animate attributeName="r" values="1.3;1.9;1.3" dur=".7s" repeatCount="indefinite"/></circle>
      <path d="M-6.4 0 Q-5.6 -2.6 -4.8 0 Z" fill="#ffd27a"/>`;
  const lighthouse = `
      <g transform="translate(0 -11.2)">
        <g><animateTransform attributeName="transform" type="rotate" values="-70;70;-70" dur="5s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" repeatCount="indefinite"/>
          <path d="M0 0 L-3.2 -22 Q0 -24 3.2 -22 Z" fill="url(#bm-${id})" opacity=".85">${night(0.35, 1)}</path>
        </g>
        <circle r="3.2" fill="#fff2b8" opacity=".75" filter="url(#nb-${id})">${night(0.5, 1)}</circle>
      </g>
      <path d="M-1.8 0 L-1.2 -10 H1.2 L1.8 0 Z" fill="#fffaf2" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/>
      <path d="M-1.6 -3 H1.6 L1.5 -4.6 H-1.5 Z M-1.4 -6.8 H1.4 L1.3 -8.2 H-1.3 Z" fill="#e85d5d"/>
      <rect x="-1.5" y="-12.4" width="3" height="2.4" rx=".5" fill="#fff6c8" stroke="#2d1f4f" stroke-width=".4"/>
      <path d="M-1.9 -12.4 L0 -14.2 L1.9 -12.4 Z" fill="#e85d5d" stroke="#2d1f4f" stroke-width=".4" stroke-linejoin="round"/>`;
  const bigTree = `<rect x="-.8" y="-5" width="1.6" height="5" fill="#7a5240" stroke="#2d1f4f" stroke-width=".35"/>
      <circle cy="-8.6" r="4.6" fill="#5cb86a" stroke="#2d1f4f" stroke-width=".45"/><circle cx="-2.6" cy="-6.4" r="2.8" fill="#4fa45a" stroke="#2d1f4f" stroke-width=".4"/><circle cx="2.8" cy="-6.6" r="2.9" fill="#68c474" stroke="#2d1f4f" stroke-width=".4"/>
      <path d="M-4.4 -7.6 A4.6 4.6 0 0 0 0 -4" fill="none" stroke="#b9a2e8" stroke-width="1.6" opacity=".45"/>
      ${[[-1.6, -9.6], [1.8, -8], [-.2, -11.4], [2.6, -6.2]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r=".45" fill="#fff3b0"><animate attributeName="opacity" values=".3;1;.3" dur="${1.6 + k * 0.3}s" repeatCount="indefinite"/></circle>`).join('')}`;
  const spire = `<path d="M-1.6 0 L-.9 -11 L0 -13.4 L.9 -11 L1.6 0 Z" fill="#8b6fd8" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/>
      <path d="M-.9 -11 L0 -13.4 L0 0 L-1.6 0 Z" fill="#b9a2e8" opacity=".5"/>
      <rect x="-.7" y="-8" width="1.4" height="1.4" fill="#5ee1ff"><animate attributeName="opacity" values=".4;1;.4" dur="1.3s" repeatCount="indefinite"/></rect>
      <circle cy="-14.2" r="2.2" fill="#ff6fd8" opacity=".75" filter="url(#nb-${id})"><animate attributeName="opacity" values=".4;1;.4" dur="1.8s" repeatCount="indefinite"/></circle><circle cy="-14.2" r=".9" fill="#ffd6f4"/>`;
  const lens = `<path d="M0 -4.4 L-2.2 0 M0 -4.4 L2.2 0 M0 -4.4 V0" stroke="#4a3550" stroke-width=".5"/>
      <rect x="-2.6" y="-7.4" width="5.2" height="3.2" rx=".6" fill="#3b3550" stroke="#2d1f4f" stroke-width=".4"/>
      <circle cx=".4" cy="-5.8" r="1.25" fill="#5ee1ff" stroke="#e6f9ff" stroke-width=".35"/>
      <circle cx=".4" cy="-5.8" r="2" fill="#5ee1ff" opacity="0" filter="url(#nb-${id})"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.86;.9;.96;1" dur="6s" repeatCount="indefinite"/></circle>`;
  const terminal = `<rect x="-1.8" y="-3.4" width="3.6" height="3.4" rx=".4" fill="#e6edf7" stroke="#2d1f4f" stroke-width=".4"/>
      <rect x="-1.2" y="-2.8" width="2.4" height="1.4" fill="#22c55e"><animate attributeName="opacity" values=".5;1;.5" dur="1.1s" repeatCount="indefinite"/></rect>
      <path d="M0 -3.4 V-6.2" stroke="#4a3550" stroke-width=".5"/><path d="M-2.4 -7.8 Q0 -5 2.4 -7.8" fill="none" stroke="#e6edf7" stroke-width=".8"/>
      ${[0, 0.7].map((b) => `<circle cy="-7" r="1" fill="none" stroke="#5ee1ff" stroke-width=".4" opacity="0"><animate attributeName="r" values="1;5" dur="1.4s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.4s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('')}`;
  // flowers: each one sprouts as it passes under the explorer's feet, and fades on the far side
  const cols = ['#ff8fb8', '#ffd27a', '#ffffff', '#c9a7ff', '#ff9a6a'];
  const flowers = Array.from({ length: 40 }, (_, k) => {
    const deg = 4 + k * 9, c = cols[k % cols.length];
    // a spot at +deg reaches the top (his feet) after deg/360 of a turn; sprout a moment later, just behind him
    const b = ((deg + 5) / 360) * P;
    const sz = 0.85 + ((k * 37) % 5) * 0.08;
    return at(deg, `<g transform="scale(0)"><animateTransform attributeName="transform" type="scale" values="0;${sz};${sz};0;0" keyTimes="0;.025;.34;.42;1" dur="${P}s" begin="${b.toFixed(2)}s" repeatCount="indefinite"/>
        <path d="M0 0 V-1.7" stroke="#3f9a5a" stroke-width=".35"/>
        <circle cy="-2.1" r="1.25" fill="${c}" opacity=".55" filter="url(#nb-${id})"/>
        ${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(0.55 * Math.sin((a * Math.PI) / 180)).toFixed(2)}" cy="${(-2.1 - 0.55 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" r=".42" fill="${c}"/>`).join('')}
        <circle cy="-2.1" r=".3" fill="#fff6c8"/></g>`);
  }).join('');
  const rim = [
    at(14, lantern(0.2)), at(30, pine(0.9)), at(56, cottage), at(88, pine(1.05)), at(104, lantern(1.4)),
    at(126, lighthouse), at(150, pine(0.85)), at(178, bigTree), at(206, pine(1)), at(232, spire),
    at(254, lantern(2.6)), at(276, lens), at(300, pine(0.95)), at(326, terminal), at(344, pine(0.8)),
  ].join('');
  const fireflies = [[28, 46, 0], [92, 50, 1.1], [34, 86, 2.2], [88, 82, 0.6], [46, 30, 1.7], [76, 32, 2.8]].map(([x, y, b], k) =>
    `<g><animateMotion path="M0 0 C3 -2 5 2 2 4 S-4 3 0 0" dur="${5 + k}s" begin="${b}s" repeatCount="indefinite"/>
      <circle cx="${x}" cy="${y}" r="1.6" fill="#d9ff8a" opacity=".6" filter="url(#nb-${id})"><animate attributeName="opacity" values=".1;.8;.1" dur="${1.8 + k * 0.3}s" begin="${b}s" repeatCount="indefinite"/></circle>
      <circle cx="${x}" cy="${y}" r=".45" fill="#f4ffd0"/></g>`).join('');
  const stars = [[26, 30, 1.6], [92, 28, 1.9], [30, 92, 1.4], [94, 90, 1.5], [44, 22, 1.2], [80, 20, 1.3], [20, 62, 1.2], [100, 60, 1.3]].map(([x, y, sz], k) =>
    `<path d="M${x} ${y - sz} Q${x} ${y} ${x + sz} ${y} Q${x} ${y} ${x} ${y + sz} Q${x} ${y} ${x - sz} ${y} Q${x} ${y} ${x} ${y - sz}Z" fill="#fff8e6"><animate attributeName="opacity" values=".2;1;.2" dur="${2.2 + k * 0.35}s" begin="${k * 0.4}s" repeatCount="indefinite"/></path>`).join('');
  return `<g style="color:#ede5d5">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="40%" r="66%"><stop offset="0" stop-color="#3b2a5c"/><stop offset=".5" stop-color="#1a1430"/><stop offset="1" stop-color="#07070d"/></radialGradient>
    <radialGradient id="nt-${id}" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#0d1030"/><stop offset="1" stop-color="#04040a"/></radialGradient>
    <radialGradient id="pl-${id}" cx="64%" cy="30%" r="80%"><stop offset="0" stop-color="#b6ec8e"/><stop offset=".45" stop-color="#6cc46e"/><stop offset="1" stop-color="#2f7a52"/></radialGradient>
    <linearGradient id="sh-${id}" x1="1" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#b9a2e8" stop-opacity="0"/><stop offset="1" stop-color="#9a7fe0" stop-opacity=".62"/></linearGradient>
    <radialGradient id="at-${id}" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#ffcf9e" stop-opacity="0"/><stop offset=".78" stop-color="#ffb27a" stop-opacity=".55"/><stop offset=".9" stop-color="#c9a7ff" stop-opacity=".3"/><stop offset="1" stop-color="#c9a7ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="sun-${id}"><stop offset="0" stop-color="#fff4c8"/><stop offset=".35" stop-color="#ffc061" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient>
    <radialGradient id="mn-${id}"><stop offset="0" stop-color="#e6ecff" stop-opacity=".9"/><stop offset=".4" stop-color="#a9b8ff" stop-opacity=".35"/><stop offset="1" stop-color="#a9b8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="bm-${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff2b8" stop-opacity="0"/></linearGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.5"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4"/></filter>
    <clipPath id="dial-${id}"><circle cx="60" cy="60" r="55.5"/></clipPath>
    <clipPath id="pc-${id}"><circle cx="${C[0]}" cy="${C[1]}" r="${R}"/></clipPath>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial: a twilight sky that goes dark when the moon is up -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <circle cx="60" cy="60" r="56" fill="url(#nt-${id})" opacity="0">${night(0, 0.75)}</circle>
  <g opacity=".2">${night(0.15, 1)}${stars}</g>
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>

  <!-- the sun and the moon circle the planet: one day -->
  <g><animateTransform attributeName="transform" type="rotate" values="-35 ${C[0]} ${C[1]};325 ${C[0]} ${C[1]}" dur="${DAY}s" repeatCount="indefinite"/>
    <circle cx="${C[0]}" cy="${C[1] - 35}" r="13" fill="url(#sun-${id})"/>
    <circle cx="${C[0]}" cy="${C[1] - 35}" r="3.6" fill="#fff1b8"/>
    <circle cx="${C[0]}" cy="${C[1] + 35}" r="9" fill="url(#mn-${id})"/>
    <path d="M${C[0] - 1.2} ${C[1] + 32} A3 3 0 1 0 ${C[0] + 2.2} ${C[1] + 37.6} A2.4 2.4 0 1 1 ${C[0] - 1.2} ${C[1] + 32} Z" fill="#eef2ff"/>
  </g>

  <!-- clouds drift by -->
  <g clip-path="url(#dial-${id})" opacity=".8">
    <g><animateTransform attributeName="transform" type="translate" values="-30 0;130 0" dur="38s" repeatCount="indefinite"/>
      <path d="M0 30 a3 3 0 0 1 5 -2 a4 4 0 0 1 7 1 a3 3 0 0 1 2 4 h-14 a2.5 2.5 0 0 1 0 -3z" fill="#f6eeff" opacity=".75"/></g>
    <g><animateTransform attributeName="transform" type="translate" values="-60 0;110 0" dur="52s" begin="-20s" repeatCount="indefinite"/>
      <path d="M0 92 a2.6 2.6 0 0 1 4.4 -1.8 a3.4 3.4 0 0 1 6 .8 a2.6 2.6 0 0 1 1.8 3.4 h-12.2 a2.2 2.2 0 0 1 0 -2.4z" fill="#f6eeff" opacity=".6"/></g>
  </g>

  <!-- atmosphere glow -->
  <circle cx="${C[0]}" cy="${C[1]}" r="${R + 9}" fill="url(#at-${id})"/>
  <circle cx="${C[0]}" cy="${C[1]}" r="${R + 1.4}" fill="none" stroke="#ffb27a" stroke-width="2.6" opacity=".55" filter="url(#nb-${id})"/>
  ${fireflies}

  <!-- the planet turns under the explorer -->
  <g><animateTransform attributeName="transform" type="rotate" values="0 ${C[0]} ${C[1]};-360 ${C[0]} ${C[1]}" dur="${P}s" repeatCount="indefinite"/>
    <circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="url(#pl-${id})"/>
    <g clip-path="url(#pc-${id})">
      <path d="M44 52 C52 60 46 68 56 72 S70 66 76 74 S70 86 62 88" fill="none" stroke="#e9c98f" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>
      <path d="M44 52 C52 60 46 68 56 72 S70 66 76 74 S70 86 62 88" fill="none" stroke="#fff3d6" stroke-width=".5" stroke-dasharray="1 2.4" stroke-linecap="round"/>
      <ellipse cx="70" cy="58" rx="4.6" ry="2.8" fill="#6ec6f0" stroke="#2d1f4f" stroke-width=".4"/><ellipse cx="69" cy="57.2" rx="2" ry=".8" fill="#e6f9ff" opacity=".8"/>
      ${[[50, 62], [64, 80], [56, 50], [74, 66], [48, 76], [66, 50]].map(([x, y]) => `<path d="M${x} ${y} l.6 -1.4 l.6 1.4 m-.6 0 l1 -1 l.3 1" fill="none" stroke="#3f9a5a" stroke-width=".4"/>`).join('')}
    </g>
    ${rim}
    ${flowers}
  </g>
  <!-- soft toon: lilac shadow, storybook outline, warm rim light (they stay put while it turns) -->
  <circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="url(#sh-${id})"/>
  <path d="M${C[0] + 6} ${C[1] - R + 1.2} A${R - 1.2} ${R - 1.2} 0 0 1 ${C[0] + R - 1.6} ${C[1] + 4}" fill="none" stroke="#fff1cf" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
  <circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#2d1f4f" stroke-width="1.1"/>

  <!-- the hooded explorer, walking on top -->
  <g transform="translate(${C[0]} ${top})">
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -.6;0 0" dur=".55s" repeatCount="indefinite"/>
      <ellipse cy=".2" rx="2.8" ry=".7" fill="#2d1f4f" opacity=".35"/>
      <path d="M-.9 0 V-1.6 M.9 0 V-1.6" stroke="#3b2a5c" stroke-width=".8" stroke-linecap="round"><animate attributeName="d" values="M-.9 0 V-1.6 M.9 0 V-1.6;M-1.3 0 L-.9 -1.6 M1.2 -.2 L.9 -1.6;M-.9 0 V-1.6 M.9 0 V-1.6" dur=".55s" repeatCount="indefinite"/></path>
      <path d="M-2.6 -1.4 Q-2.4 -6.4 0 -7.6 Q2.4 -6.4 2.6 -1.4 Q0 -.6 -2.6 -1.4 Z" fill="#f4ecff" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/>
      <path d="M-2.6 -1.4 Q-2.4 -6.4 0 -7.6 L0 -1 Q-1.4 -.8 -2.6 -1.4 Z" fill="#b9a2e8" opacity=".5"/>
      <path d="M-1.7 -5.4 Q0 -4.6 1.7 -5.4 L1.5 -4.6 Q0 -3.9 -1.5 -4.6 Z" fill="#ff8a5c"/>
      <circle cy="-8.2" r="2.3" fill="#f4ecff" stroke="#2d1f4f" stroke-width=".45"/>
      <path d="M-2.3 -8.2 A2.3 2.3 0 0 1 0 -10.5 L.4 -11.6 L.9 -10.2" fill="#f4ecff" stroke="#2d1f4f" stroke-width=".45" stroke-linejoin="round"/>
      <ellipse cx=".7" cy="-7.9" rx="1.25" ry="1.15" fill="#2d1f4f"/>
      <circle cx="1.05" cy="-8.1" r=".28" fill="#fff6c8"><animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.9;.93;.96;1" dur="4.5s" repeatCount="indefinite"/></circle>
      <circle cx="2.9" cy="-3.6" r="2.4" fill="#ffd27a" opacity=".55" filter="url(#nb-${id})">${night(0.3, 1)}</circle>
      <path d="M2.2 -4.6 L3.4 -2.6" stroke="#4a3550" stroke-width=".4"/><rect x="2.5" y="-3.2" width="1.3" height="1.5" rx=".3" fill="#ffe7a8" stroke="#2d1f4f" stroke-width=".3"/>
    </g>
  </g>

  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">${code} · ${year}</textPath></text>
</g>`;
}

// Project AEGIS: a close pass, avoided. Inspired by the project's own patch: a shaded Earth (light from the
// upper left), a small gold and blue satellite on an ice-blue orbit and an amber fragment on a dashed one.
// The two orbits are real 3D circles, seen at a tilt, so each object goes behind Earth and comes back.
// Once a lap: a short burn (ice-blue flash), a faint ghost keeps flying the old path and meets the fragment
// (amber ring: the close call it avoided), while the satellite, now a little higher, passes clear:
// a white line joins the two at the closest moment.
function aegis(id: string, year: string) {
  year = (year.match(/\d{4}/) || [year])[0];
  const CX = 60, CY = 60, ER = 18.5, EK = 1.16, EV = ER * EK; // Earth: drawn at ER, shown EK times larger
  const T = 16, N = 96; // one lap (s), samples per lap
  type V = [number, number, number];
  // a circle of radius r: tilt about the screen x axis by i, then turn in the screen plane by f (degrees)
  const orbit = (i: number, f: number) => {
    const ri = (i * Math.PI) / 180, rf = (f * Math.PI) / 180;
    return (th: number, r: number): V => {
      const x = r * Math.cos(th), y0 = r * Math.sin(th);
      const y = y0 * Math.cos(ri), z = y0 * Math.sin(ri); // z > 0: towards us
      return [x * Math.cos(rf) - y * Math.sin(rf), x * Math.sin(rf) + y * Math.cos(rf), z];
    };
  };
  const A = orbit(74, -14), B = orbit(-50, -60);
  const RA = 35.5, RB = 37;
  // where the two paths cross in front (closest pair of angles, on the near side)
  let best = { d: 1e9, a: 0, b: 0 };
  for (let a = 0; a < 360; a += 1) for (let b = 0; b < 360; b += 1) {
    const p = A((a * Math.PI) / 180, RA), q = B((b * Math.PI) / 180, RB);
    if (p[2] < 4 || q[2] < 4 || Math.hypot(p[0], p[1]) < EV + 8 || Math.hypot(q[0], q[1]) < EV + 8) continue;
    const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d < best.d) best = { d, a, b };
  }
  const tc = 0.62; // the encounter, as a share of the lap
  const tb = 0.4; // the burn
  const w = (2 * Math.PI); // one lap
  const thA = (u: number) => (best.a * Math.PI) / 180 + w * (u - tc);
  const thB = (u: number) => (best.b * Math.PI) / 180 + w * (u - tc);
  const smooth = (e: number) => e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e);
  // after the burn the satellite climbs a little, then settles back on the far side so the loop is seamless
  const tr = 0.27; // the return burn, on the near side, before the next lap's burn
  const since = (u: number) => (((u - tb) % 1) + 1) % 1; // share of the lap since the burn
  const RET = (((tr - tb) % 1) + 1) % 1;
  const lift = (u: number) => { const v = since(u); return 12 * smooth(v / 0.06) * (1 - smooth((v - RET) / 0.07)); };
  const us = Array.from({ length: N + 1 }, (_, k) => k / N);
  const fx = (n: number) => n.toFixed(2);
  const scr = (p: V) => [CX + p[0], CY + p[1]] as const;
  const sat = us.map((u) => A(thA(u), RA + lift(u)));
  const ghost = us.map((u) => A(thA(u), RA));
  const frag = us.map((u) => B(thB(u), RB));
  const kt = us.map((u) => u.toFixed(4)).join(';');
  const at = (b: number) => (b ? ` begin="-${b.toFixed(3)}s"` : '');
  const motion = (ps: V[], b = 0) => `<animateMotion${at(b)} calcMode="linear" values="${ps.map((p) => { const [x, y] = scr(p); return `${fx(x)},${fx(y)}`; }).join(';')}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>`;
  // depth: the front copy shows while an object is towards us, the back copy (under Earth) the rest of the time
  const vis = (ps: V[], front: boolean, b = 0) => `<animate${at(b)} attributeName="opacity" calcMode="discrete" values="${ps.map((p) => ((p[2] >= 0) === front ? 1 : 0)).join(';')}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>`;
  const size = (ps: V[]) => `<animateTransform attributeName="transform" type="scale" values="${ps.map((p) => fx(1 + p[2] / 90)).join(';')}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>`;
  // a path line, split into its far and near halves
  const track = (f: (th: number) => V, front: boolean) => {
    let d = '', pen = false;
    for (let k = 0; k <= 180; k++) {
      const p = f((k / 180) * 2 * Math.PI), on = (p[2] >= 0) === front;
      const [x, y] = scr(p);
      if (on) { d += `${pen ? 'L' : 'M'}${fx(x)} ${fx(y)}`; pen = true; } else pen = false;
    }
    return d;
  };
  const trA = (th: number) => A(th, RA), trB = (th: number) => B(th, RB);
  const near = (z: number, R: number) => Math.max(0, Math.min(1, (z / R + 1) / 2)); // 0 = far side, 1 = nearest point
  const SEG = 180;
  // a solid path: short pieces, each as bright as its depth; the bloom fades in smoothly towards us
  const lineTrack = (f: (th: number) => V, R: number, c: string, w: number, front: boolean) => {
    // pieces of 6 steps each: long enough to look like one smooth line, short enough to fade with depth
    let core = '', bloom = '';
    const CH = 6;
    for (let k = 0; k < SEG; k += CH) {
      const pts: V[] = [];
      for (let j = 0; j <= CH; j++) pts.push(f(((k + j) / SEG) * 2 * Math.PI));
      const z = pts[CH >> 1][2];
      if ((z >= 0) !== front) continue;
      const d = near(z, R), seg = pts.map((p, j) => { const [x, y] = scr(p); return `${j ? 'L' : 'M'}${fx(x)} ${fx(y)}`; }).join('');
      core += `<path d="${seg}" stroke-opacity="${fx(0.28 + 0.72 * d ** 1.3)}"/>`;
      if (front) bloom += `<path d="${seg}" stroke-opacity="${fx(0.5 * smooth((d - 0.5) * 2))}"/>`;
    }
    return (bloom ? `<g fill="none" stroke="${c}" stroke-width="${fx(w * 3.4)}" stroke-linejoin="round" filter="url(#nb-${id})">${bloom}</g>` : '') +
      `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">${core}</g>`;
  };
  // a dotted path (the fragment): evenly spaced round beads, larger and brighter towards us
  const dotTrack = (f: (th: number) => V, R: number, c: string, n: number, front: boolean) => {
    let core = '', bloom = '';
    for (let k = 0; k < n; k++) {
      const p = f((k / n) * 2 * Math.PI);
      if ((p[2] >= 0) !== front) continue;
      const d = near(p[2], R), [x, y] = scr(p);
      core += `<circle cx="${fx(x)}" cy="${fx(y)}" r="${fx(0.38 + 0.3 * d)}" opacity="${fx(0.3 + 0.7 * d ** 1.3)}"/>`;
      if (front) bloom += `<circle cx="${fx(x)}" cy="${fx(y)}" r="${fx(1.1 + 0.5 * d)}" opacity="${fx(0.45 * smooth((d - 0.5) * 2))}"/>`;
    }
    return (bloom ? `<g fill="${c}" filter="url(#nb-${id})">${bloom}</g>` : '') + `<g fill="${c}">${core}</g>`;
  };
  // a glowing tail: small dots that follow the object a moment later, fading out (they hide behind Earth too)
  const trail = (ps: V[], c: string, n: number, gap: number, r0: number, front: boolean) => Array.from({ length: n }, (_, k) => {
    const b = (k + 1) * gap, o = (1 - (k + 1) / (n + 1)) * 0.85;
    return `<g>${motion(ps, b)}${vis(ps, front, b)}<circle r="${fx(r0 * (1 - k / (n * 1.8)))}" fill="${c}" opacity="${fx(o)}"/></g>`;
  }).join('');
  // one moment of the lap, as a soft flash: on, peak, off (shares of the lap)
  const flash = (attr: string, lo: string, hi: string, a: number, b: number, c: number) =>
    `<animate attributeName="${attr}" values="${lo};${lo};${hi};${lo};${lo}" keyTimes="0;${a};${b};${c};1" dur="${T}s" repeatCount="indefinite"/>`;

  const satBody = (op = 1) => `<g opacity="${op}">
      <rect x="-6.6" y="-1.15" width="4.4" height="2.3" rx=".3" fill="#2f6fd6" stroke="#9fd2ff" stroke-width=".35"/>
      <rect x="2.2" y="-1.15" width="4.4" height="2.3" rx=".3" fill="#2f6fd6" stroke="#9fd2ff" stroke-width=".35"/>
      <path d="M-5.1 -1.15 V1.15 M-3.6 -1.15 V1.15 M3.7 -1.15 V1.15 M5.2 -1.15 V1.15" stroke="#9fd2ff" stroke-width=".22" stroke-opacity=".7"/>
      <path d="M-2.2 0 H-1.6 M1.6 0 H2.2" stroke="#d9c08a" stroke-width=".5"/>
      <rect x="-1.6" y="-1.6" width="3.2" height="3.2" rx=".45" fill="#e0a845" stroke="#fff0c2" stroke-width=".35"/>
      <path d="M-1.6 -1.6 L1.6 1.6" stroke="#fff3cf" stroke-width=".3" stroke-opacity=".6"/>
    </g>`;
  const shard = `<path d="M-1.9 -.6 L-.4 -1.9 L1.7 -1 L1.2 1.2 L-.9 1.6 Z" fill="#ffb347" stroke="#fff0d0" stroke-width=".3" stroke-linejoin="round">
      <animateTransform attributeName="transform" type="rotate" values="0;360" dur="3.4s" repeatCount="indefinite"/></path>`;
  // the burn: thrusters fire along the path for a moment
  const burn = `<g opacity="0">${flash('opacity', '0', '1', tb - 0.004, tb + 0.012, tb + 0.05)}
      <circle r="6" fill="#bfe8ff" opacity=".7" filter="url(#nb-${id})"/>
      <circle r="1.2" fill="#ffffff"/>
      <circle r="2" fill="none" stroke="#bfe8ff" stroke-width=".6"><animate attributeName="r" values="2;2;9;9" keyTimes="0;${tb};${tb + 0.05};1" dur="${T}s" repeatCount="indefinite"/></circle>
    </g>`;
  const sA = sat.map(scr), sF = frag.map(scr);
  // a piece of the flown path, from v0 to v1 (shares of the lap after the burn), split into its near or far part
  const flownPath = (v0: number, v1: number, front: boolean) => {
    let d = '', pen = false;
    for (let v = v0; v <= v1; v += 0.003) {
      const u = (tb + v) % 1, p = A(thA(u), RA + lift(u)), on = (p[2] >= 0) === front && lift(u) > 0.25;
      const [x, y] = scr(p);
      if (on) { d += `${pen ? 'L' : 'M'}${fx(x)} ${fx(y)}`; pen = true; } else pen = false;
    }
    return d;
  };
  // fade a piece in from a to b, hold, fade out from c to e (shares of the lap; may wrap past the loop point)
  const window4 = (a: number, b: number, c: number, e: number) => {
    const ks = [a, b, c, e].map((x) => ((x % 1) + 1) % 1), vs = [0, 0.9, 0.9, 0];
    const pts = ks.map((k, i) => [k, vs[i]] as const).sort((p, q) => p[0] - q[0]);
    const at0 = (() => { // the value at the loop point, by going round from the last key
      const last = pts[pts.length - 1], first = pts[0], span = 1 - last[0] + first[0];
      return span > 0 ? last[1] + (first[1] - last[1]) * ((1 - last[0]) / span) : first[1];
    })();
    const all = [[0, at0], ...pts, [1, at0]] as const;
    return `<animate attributeName="opacity" values="${all.map((p) => fx(p[1])).join(';')}" keyTimes="${all.map((p) => p[0].toFixed(4)).join(';')}" dur="${T}s" repeatCount="indefinite"/>`;
  };
  const piece = (v0: number, v1: number, front: boolean, vis4: string) => `<g opacity="0">${vis4}
    <path d="${flownPath(v0, v1, front)}" fill="none" stroke="#8fd3ff" stroke-width="2" stroke-opacity="${front ? 0.28 : 0.12}" filter="url(#nb-${id})"/>
    <path d="${flownPath(v0, v1, front)}" fill="none" stroke="#dff2ff" stroke-width=".5" stroke-opacity="${front ? 0.8 : 0.4}" stroke-linecap="round"/>
  </g>`;
  // 1: from the burn past the close call; 2: the last stretch, dropping back onto the old orbit
  const flownLine = (front: boolean) =>
    piece(0.004, tc - tb + 0.05, front, window4(tb + 0.01, tb + 0.05, tc + 0.08, tc + 0.14)) +
    piece(RET - 0.12, RET + 0.07, front, window4(tr - 0.12, tr - 0.08, tr + 0.07, tr + 0.11));
  // the return burn: a smaller flash where the satellite drops back onto its old orbit
  const back = `<g opacity="0">${flash('opacity', '0', '.9', tr - 0.004, tr + 0.01, tr + 0.045)}
      <circle r="4.5" fill="#bfe8ff" opacity=".6" filter="url(#nb-${id})"/>
      <circle r=".9" fill="#ffffff"/>
      <circle r="2" fill="none" stroke="#bfe8ff" stroke-width=".5"><animate attributeName="r" values="2;2;7;7" keyTimes="0;${tr};${fx(tr + 0.045)};1" dur="${T}s" repeatCount="indefinite"/></circle>
    </g>`;
  const kc = Math.round(tc * N);
  // the white line at the closest moment: it follows both ends while it is lit
  const lineVals = (j: 0 | 1, xy: 0 | 1) => us.map((_, k) => fx((j ? sF : sA)[k][xy])).join(';');
  const stars = [[22, 34, 1.5], [96, 30, 1.8], [30, 92, 1.2], [92, 92, 1.4], [44, 20, 1.1], [80, 18, 1.2], [18, 60, 1], [102, 64, 1.1], [70, 102, 1]].map(([x, y, s2], k) =>
    `<path d="M${x} ${y - s2} Q${x} ${y} ${x + s2} ${y} Q${x} ${y} ${x} ${y + s2} Q${x} ${y} ${x - s2} ${y} Q${x} ${y} ${x} ${y - s2}Z" fill="#eaf4ff"><animate attributeName="opacity" values=".15;.9;.15" dur="${2.4 + k * 0.37}s" begin="${k * 0.45}s" repeatCount="indefinite"/></path>`).join('');
  // city lights on the night side (lower right): they drift with the land
  const cities = [[4, 6], [9, 3], [12, 9], [7, 12], [15, 4], [2, 14], [11, 15], [17, 11], [-3, 12], [5, 17]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".5" fill="#ffcf7a"/>`).join('');
  const land = `<path d="M-14 -9 C-10 -13 -4 -12 -2 -8 C0 -5 -5 -3 -4 1 C-3 5 -8 6 -11 3 C-14 0 -17 -5 -14 -9 Z M4 -14 C8 -16 13 -13 12 -9 C11 -6 6 -7 5 -4 C4 -1 1 -3 1 -7 C1 -10 2 -12 4 -14 Z M6 2 C10 0 15 3 14 8 C13 12 8 14 5 11 C3 8 3 4 6 2 Z" fill="#3f8a6a" opacity=".85"/>
      <path d="M-14 -9 C-10 -13 -4 -12 -2 -8" fill="none" stroke="#a8d8a0" stroke-width=".5" stroke-opacity=".6"/>
      <g opacity=".9">${cities}</g>`;
  const clouds = `<path d="M-18 -3 C-12 -5 -6 -2 0 -4 S10 -7 16 -4" fill="none" stroke="#f4f8ff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
      <path d="M-10 7 C-4 5 2 8 8 6" fill="none" stroke="#f4f8ff" stroke-width="1.2" stroke-linecap="round" opacity=".45"/>
      <path d="M-4 -12 C0 -13 4 -11 9 -12" fill="none" stroke="#f4f8ff" stroke-width="1" stroke-linecap="round" opacity=".5"/>`;
  return `<g style="color:#d6e6f5">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#193957"/><stop offset=".55" stop-color="#0c1a2e"/><stop offset="1" stop-color="#05070c"/></radialGradient>
    <radialGradient id="oc-${id}" cx="30%" cy="24%" r="85%"><stop offset="0" stop-color="#87dfff"/><stop offset=".26" stop-color="#2b6ea4"/><stop offset=".66" stop-color="#132340"/><stop offset="1" stop-color="#070d18"/></radialGradient>
    <linearGradient id="nt-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset=".42" stop-color="#03060d" stop-opacity="0"/><stop offset=".78" stop-color="#03060d" stop-opacity=".72"/></linearGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.4"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3.4"/></filter>
    <clipPath id="ec-${id}"><circle cx="${CX}" cy="${CY}" r="${ER}"/></clipPath>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  ${stars}
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="#867966" stroke-opacity=".8"/>

  <!-- far halves of both paths, and the objects while they are behind -->
  ${lineTrack(trA, RA, '#8fd3ff', 0.85, false)}
  ${dotTrack(trB, RB, '#ffb347', 64, false)}
  ${flownLine(false)}
  ${trail(frag, '#ffb347', 5, 0.08, 0.7, false)}${trail(sat, '#9fd6ff', 6, 0.06, 0.6, false)}
  <g>${motion(frag)}${vis(frag, false)}<g>${size(frag)}<g transform="scale(1.05)">${shard}</g></g></g>
  <g>${motion(sat)}${vis(sat, false)}<g>${size(sat)}<g transform="scale(.8)">${satBody(0.9)}</g></g></g>

  <!-- Earth: lit from the upper left, land and clouds drifting, city lights on the night side -->
  <g transform="translate(${CX} ${CY}) scale(${EK}) translate(${-CX} ${-CY})">
  <circle cx="${CX}" cy="${CY}" r="${ER + 0.9}" fill="none" stroke="#6fc0ff" stroke-width="2.6" stroke-opacity=".42" filter="url(#nb-${id})"/>
  <circle cx="${CX}" cy="${CY}" r="${ER}" fill="url(#oc-${id})"/>
  <g clip-path="url(#ec-${id})">
    <g><animateTransform attributeName="transform" type="translate" values="${CX - 40} ${CY};${CX + 40} ${CY}" dur="48s" repeatCount="indefinite"/>
      <g>${land}</g><g transform="translate(40 0)">${land}</g><g transform="translate(-40 0)">${land}</g>
    </g>
    <g><animateTransform attributeName="transform" type="translate" values="${CX - 40} ${CY};${CX + 40} ${CY}" dur="30s" repeatCount="indefinite"/>
      <g>${clouds}</g><g transform="translate(40 0)">${clouds}</g><g transform="translate(-40 0)">${clouds}</g>
    </g>
    <circle cx="${CX}" cy="${CY}" r="${ER}" fill="url(#nt-${id})"/>
    <circle cx="${CX - 7}" cy="${CY - 8}" r="7" fill="#d8f4ff" opacity=".18" filter="url(#sb-${id})"/>
  </g>
  <circle cx="${CX}" cy="${CY}" r="${ER + 0.25}" fill="none" stroke="#9fdcff" stroke-width=".4" stroke-opacity=".5"/>
  </g>

  <!-- near halves of both paths -->
  ${lineTrack(trA, RA, '#8fd3ff', 0.85, true)}
  ${dotTrack(trB, RB, '#ffb347', 64, true)}
  ${trail(frag, '#ffc46b', 5, 0.08, 0.8, true)}${trail(sat, '#bfe6ff', 6, 0.06, 0.7, true)}

  <!-- the path the satellite flies after the burn, until it returns to its old orbit -->
  ${flownLine(true)}
  <!-- the ghost: where the satellite would have gone without the burn -->
  <g opacity="0">${flash('opacity', '0', '.55', tb + 0.01, tb + 0.06, tc + 0.05)}
    <g>${motion(ghost)}<circle r="2.4" fill="none" stroke="#cfe6ff" stroke-width=".5" stroke-dasharray=".8 .8"/></g>
  </g>
  <!-- the close call it avoided: an amber ring where the ghost meets the fragment -->
  <g transform="translate(${fx(scr(ghost[kc])[0])} ${fx(scr(ghost[kc])[1])})" opacity="0">${flash('opacity', '0', '1', tc - 0.03, tc, tc + 0.07)}
    <circle r="3" fill="none" stroke="#ff9d4d" stroke-width=".7"><animate attributeName="r" values="3;3;3;8;8" keyTimes="0;${tc - 0.03};${tc};${tc + 0.07};1" dur="${T}s" repeatCount="indefinite"/></circle>
    <circle r="3.6" fill="#ff8a3c" opacity=".45" filter="url(#nb-${id})"/>
  </g>
  <!-- the closest approach: a white line between the satellite and the fragment -->
  <g opacity="0">${flash('opacity', '0', '1', tc - 0.06, tc, tc + 0.08)}
    <line stroke="#ffffff" stroke-width="2.2" stroke-opacity=".35" filter="url(#nb-${id})">
      <animate attributeName="x1" values="${lineVals(0, 0)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/><animate attributeName="y1" values="${lineVals(0, 1)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="${lineVals(1, 0)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/><animate attributeName="y2" values="${lineVals(1, 1)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>
    </line>
    <line stroke="#ffffff" stroke-width=".7" stroke-linecap="round">
      <animate attributeName="x1" values="${lineVals(0, 0)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/><animate attributeName="y1" values="${lineVals(0, 1)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="${lineVals(1, 0)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/><animate attributeName="y2" values="${lineVals(1, 1)}" keyTimes="${kt}" dur="${T}s" repeatCount="indefinite"/>
    </line>
  </g>

  <!-- the objects while they are in front -->
  <g>${motion(frag)}${vis(frag, true)}
    <circle r="2.8" fill="#ff9d4d" opacity=".65" filter="url(#nb-${id})"/>
    <g>${size(frag)}<g transform="scale(1.2)">${shard}</g></g>
  </g>
  <g>${motion(sat)}${vis(sat, true)}
    <circle r="3" fill="#8fd3ff" opacity=".45" filter="url(#nb-${id})"/>
    <g>${size(sat)}<g transform="scale(.76)">${satBody()}</g></g>
  </g>
  <g>${motion(sat)}${burn}</g>
  <g>${motion(sat)}${back}</g>

  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">AEGIS · ${year}</textPath></text>
</g>`;
}

export function emblemSVG(name: Emblem, code: string, year: string) {
  const id = 'em' + code.replace(/\W/g, '');
  if (name === 'lumen') return lumen(id, code, year);
  if (name === 'futurecast') return futurecast(id, code, year);
  if (name === 'p300') return p300(id, code, year);
  if (name === 'asw') return asw(id, code, year);
  if (name === 'aegis') return aegis(id, year);
  return '';
}
