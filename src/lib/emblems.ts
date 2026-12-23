// ─────────────────────────────────────────────────────────────
//  Custom mission emblems (instead of a planet). Same 120 × 120 badge as the planets:
//  dark dial, tick ring and "CODE · YEAR" along the bottom, so they sit well next to each other.
//  A mission uses one when its data has `emblem: '<name>'`. Remove that line (or pick a planet
//  in /#admin → Planets) and its planet comes back.
//  Glows are SVG-native (filters with a generous region, and radial gradients), never CSS filters
//  on SVG parts, so no box or hard edge appears around the light.
// ─────────────────────────────────────────────────────────────
export type Emblem = 'lumen' | 'futurecast' | 'p300' | 'asw';
export const EMBLEMS: Emblem[] = ['lumen', 'futurecast', 'p300', 'asw'];
export const emblemName: Record<Emblem, string> = { lumen: 'Lumi, the firefly', futurecast: 'The Future Cast core', p300: 'The arena, red against blue', asw: 'The small world, turning' };
// the glow colour of each emblem's display stage on the mission card
export const emblemGlow: Record<Emblem, string> = { lumen: '#ffb020', futurecast: '#3b82f6', p300: '#8b5cf6', asw: '#7ddc8a' };

const ticksPath = () =>
  Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r1 = i % 4 === 0 ? 51.5 : 53.5;
    return `M${(60 + Math.cos(a) * r1).toFixed(2)} ${(60 + Math.sin(a) * r1).toFixed(2)} L${(60 + Math.cos(a) * 56).toFixed(2)} ${(60 + Math.sin(a) * 56).toFixed(2)}`;
  }).join(' ');

// Lumen: a real firefly (Photinus, seen from above in flight) glowing inside the app's progress ring (3 of 5 done).
function lumen(id: string, code: string, year: string) {
  const C = 2 * Math.PI * 44; // ring length
  const done = (C * 3) / 5;
  // rising sparks from the lantern: [x, drift, size, duration, delay]
  const motes: [number, number, number, number, number][] = [
    [57, -6, 0.8, 5.2, 0], [63, 7, 0.6, 6.4, 1.1], [60, -2, 1, 4.6, 2.3], [55, -11, 0.55, 7, 3.2],
    [65, 12, 0.75, 5.8, 0.6], [61, 4, 0.5, 6.8, 2.9], [58, -8, 0.7, 5.6, 4.1], [62, 9, 0.6, 7.4, 1.8],
  ];
  const sparks = motes.map(([x, dx, r, d, b]) =>
    `<circle cx="${x}" cy="80" r="${r}" fill="#ffe7a0" opacity="0">
      <animate attributeName="cy" values="80;${(26 + r * 6).toFixed(1)}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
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

  // ── the firefly, drawn as a real one seen from above in flight ──
  // Left side parts live in <defs> and are mirrored for the right side, so both sides always match.
  const mirror = 'matrix(-1 0 0 1 120 0)';
  const flap = (x: number, y: number, vals: string, dur = 0.7) =>
    `<animateTransform attributeName="transform" type="rotate" values="${vals.split(';').map((v) => `${v} ${x} ${y}`).join(';')}" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${dur}s" repeatCount="indefinite"/>`;
  const WING = 'M56 53.2 C51 47.8 43 43.4 35 42.6 C30 42.2 26.8 44.2 27.4 47.6 C28.2 51.4 33.6 55 40.6 56.8 C46.2 58.2 51.6 57.6 55.6 56.2 Z';
  const VEINS = 'M55.8 54.2 C49 50.2 41 47.2 32.6 46.8 M55.6 55.2 C49 54.2 41.6 53.6 35 53.6 M55.4 55.9 C50.4 56.6 46 56.9 42.4 56.6 M44.6 45.4 C43.8 48 43.4 50.6 43.8 54.2 M38 44.6 C37 47 36.8 50 37.6 53.4';
  const ELY = 'M0 0 C-3.2 .3 -4.7 2.3 -4.7 5.4 L-4.5 20.4 C-4.4 23.9 -2.7 25.6 -.4 25.6 C1.9 25.6 3.7 23.7 3.9 20.6 L3.9 2.8 C3.9 .9 2.1 0 0 0 Z'; // local frame: base at 0,0, tip at 0,25.6
  const ABD = 'M55.6 53 C54.4 60.4 54.6 70.4 56.6 78 C57.6 81.6 58.7 83.2 60 83.2 C61.3 83.2 62.4 81.6 63.4 78 C65.4 70.4 65.6 60.4 64.4 53 Z';
  const PRO = 'M50.4 51 C49.2 46.2 51.6 41.4 60 39.6 C68.4 41.4 70.8 46.2 69.6 51 Q60 52.8 50.4 51 Z';
  const ANT = 'M58.2 36.2 C56.4 31.6 52.2 28.2 46.8 26.6';
  const flyDefs = `
    <radialGradient id="lt-${id}" gradientUnits="userSpaceOnUse" cx="59.6" cy="77.8" r="7.4"><stop offset="0" stop-color="#ffffea"/><stop offset=".24" stop-color="#f4ff8e"/><stop offset=".55" stop-color="#ffd93a"/><stop offset=".84" stop-color="#ffa600"/><stop offset="1" stop-color="#c97700"/></radialGradient>
    <linearGradient id="el-${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="26"><stop offset="0" stop-color="#16121f"/><stop offset=".55" stop-color="#2a2131"/><stop offset="1" stop-color="#7a4a1c"/></linearGradient>
    <linearGradient id="ag-${id}" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="72"><stop offset="0" stop-color="#211a2c"/><stop offset="1" stop-color="#5a3a26"/></linearGradient>
    <radialGradient id="pn-${id}" gradientUnits="userSpaceOnUse" cx="60" cy="47" r="11"><stop offset="0" stop-color="#e9a874"/><stop offset=".55" stop-color="#f2c88e"/><stop offset="1" stop-color="#fae2b4"/></radialGradient>
    <clipPath id="pc-${id}"><path d="${PRO}"/></clipPath>
    <filter id="pb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".9"/></filter>
    <radialGradient id="wm-${id}" gradientUnits="userSpaceOnUse" cx="58" cy="60" r="34"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".55"/><stop offset=".35" stop-color="#ebe8ff" stop-opacity=".3"/><stop offset=".75" stop-color="#a9d2ff" stop-opacity=".17"/><stop offset="1" stop-color="#cfb2ff" stop-opacity=".12"/></radialGradient>
    <radialGradient id="ey-${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#4b4488"/><stop offset=".55" stop-color="#1c1836"/><stop offset="1" stop-color="#0a0914"/></radialGradient>
    <filter id="fl-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".7"/></filter>
    <clipPath id="abc-${id}"><path d="${ABD}"/></clipPath>
    <clipPath id="elc-${id}"><path d="${ELY}"/></clipPath>
    <g id="wgL-${id}">
      <!-- motion-blur ghosts at the ends of the wing beat -->
      <path d="${WING}" transform="rotate(10 56 54)" fill="#cfd8ff" opacity=".1" filter="url(#nb-${id})"/>
      <path d="${WING}" transform="rotate(-5 56 54)" fill="#cfd8ff" opacity=".08" filter="url(#nb-${id})"/>
      <g>${flap(56, 54, '-5;10;-5')}
        <path d="${WING}" fill="none" stroke="#b9c4ff" stroke-width="1.8" stroke-opacity=".4" filter="url(#nb-${id})"/>
        <path d="${WING}" fill="url(#wm-${id})" stroke="#e4e2ff" stroke-width=".5" stroke-opacity=".85"/>
        <path d="M56 53.2 C51 47.8 43 43.4 35 42.6" fill="none" stroke="#f2f0ff" stroke-width=".7" stroke-opacity=".7" stroke-linecap="round"/>
        <path d="${VEINS}" fill="none" stroke="#ffffff" stroke-width=".3" stroke-opacity=".4" stroke-linecap="round"/>
      </g>
    </g>
    <g id="lgL-${id}" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M56 46.6 L51.4 44.2 L49.8 40.4 L49.2 39 M55.6 52.6 L49.4 54.4 L46.4 59 L45.6 60.4 M56.2 58.4 L52.6 63.4 L50.6 67.8 L50 69" stroke="#15122a" stroke-width="1"/>
      <path d="M56 46.6 L51.4 44.2 L49.8 40.4 M55.6 52.6 L49.4 54.4 L46.4 59 M56.2 58.4 L52.6 63.4 L50.6 67.8" stroke="#a39ee8" stroke-width=".3" stroke-opacity=".45"/>
    </g>
    <g id="elL-${id}">${flap(55.4, 51.2, '0;-2;0')}
      <g transform="translate(55.4 51.2) rotate(31) scale(.95 .88)">
        <path d="${ELY}" fill="none" stroke="#b9b5ff" stroke-width="1.6" stroke-opacity=".28" filter="url(#nb-${id})"/>
        <path d="${ELY}" fill="url(#el-${id})"/>
        <g clip-path="url(#elc-${id})" fill="none" stroke-linecap="round">
          <path d="M-.6 .2 C-3.4 .6 -4.7 2.4 -4.7 5.4 L-4.5 20.4 C-4.4 23.9 -2.7 25.6 -.4 25.6" stroke="#ecc878" stroke-width="2.4" stroke-opacity=".95"/>
          <path d="M3.9 2.8 L3.9 20.6" stroke="#ecc878" stroke-width=".45" stroke-opacity=".3"/>
          <path d="M-1.8 3.4 L-1.6 22.6 M1.2 3 L1.3 22.8" stroke="#a39ee8" stroke-width=".28" stroke-opacity=".42"/>
          <path d="M-2.4 2.8 C-2.9 6 -3 9.6 -2.8 13" stroke="#ffffff" stroke-width=".75" stroke-opacity=".38"/>
        </g>
        <path d="${ELY}" fill="none" stroke="#d6d2ff" stroke-width=".35" stroke-opacity=".4"/>
      </g>
    </g>
    <g id="anL-${id}">${flap(58.2, 36.2, '0;3;0', 3.4)}
      <path d="${ANT}" fill="none" stroke="#b9b5ff" stroke-width="1.8" stroke-opacity=".3" filter="url(#nb-${id})"/>
      <path d="${ANT}" fill="none" stroke="#221c36" stroke-width="1.1" stroke-linecap="round"/>
      <path d="${ANT}" fill="none" stroke="#7b75c6" stroke-width=".6" stroke-dasharray="1.3 .5" stroke-linecap="round"/>
    </g>`;
  const firefly = `
    <!-- legs and wings behind the body -->
    <use href="#lgL-${id}"/><use href="#lgL-${id}" transform="${mirror}"/>
    <use href="#wgL-${id}"/><use href="#wgL-${id}" transform="${mirror}"/>
    <!-- abdomen: segmented; its last segments are the lantern -->
    <path d="${ABD}" fill="none" stroke="#c3c0ff" stroke-width="1.4" stroke-opacity=".25" filter="url(#nb-${id})"/>
    <path d="${ABD}" fill="url(#ag-${id})"/>
    <g clip-path="url(#abc-${id})">
      <rect x="50" y="71.2" width="20" height="14" fill="url(#lt-${id})"/>
      <path d="M50 56.8 Q60 58.4 70 56.8 M50 60.6 Q60 62.2 70 60.6 M50 64.4 Q60 66 70 64.4 M50 68.2 Q60 69.8 70 68.2" fill="none" stroke="#0e0b16" stroke-width=".7" stroke-opacity=".7"/>
      <path d="M50 57.5 Q60 59.1 70 57.5 M50 61.3 Q60 62.9 70 61.3 M50 65.1 Q60 66.7 70 65.1" fill="none" stroke="#a39ee8" stroke-width=".25" stroke-opacity=".35"/>
      <path d="M50 71.2 Q60 72.8 70 71.2" fill="none" stroke="#ff9a00" stroke-width="1" stroke-opacity=".6"/>
      <path d="M50 74.8 Q60 76.4 70 74.8 M50 78.4 Q60 80 70 78.4" fill="none" stroke="#e39a10" stroke-width=".6" stroke-opacity=".45"/>
      <ellipse cx="57.8" cy="75" rx="1" ry="2.2" fill="#ffffff" opacity=".55" transform="rotate(12 57.8 75)"/>
    </g>
    <path d="${ABD}" fill="none" stroke="#d6d2ff" stroke-width=".35" stroke-opacity=".5"/>
    <circle cx="60" cy="78.4" r="3.6" fill="#fbffc8" opacity=".5" filter="url(#nb-${id})"><animate attributeName="opacity" values=".25;.7;.25" keyTimes="0;.4;1" calcMode="spline" keySplines=".3 0 .6 1;.4 0 .6 1" dur="2.8s" repeatCount="indefinite"/></circle>
    <!-- wing covers (elytra), raised and spread for flight -->
    <use href="#elL-${id}"/><use href="#elL-${id}" transform="${mirror}"/>
    <!-- head, eyes and antennae, peeking out under the shield -->
    <use href="#anL-${id}"/><use href="#anL-${id}" transform="${mirror}"/>
    <ellipse cx="60" cy="37.6" rx="4.6" ry="3.1" fill="url(#ey-${id})" stroke="#c3c0ff" stroke-width=".35" stroke-opacity=".55"/>
    <path d="M58.6 35.2 L59.3 34.1 M61.4 35.2 L60.7 34.1" stroke="#3a3360" stroke-width=".5" stroke-linecap="round"/>
    <ellipse cx="56.1" cy="38" rx="2.3" ry="2.05" fill="#0b0a16" stroke="#8f8be0" stroke-width=".35" stroke-opacity=".7"/><ellipse cx="63.9" cy="38" rx="2.3" ry="2.05" fill="#0b0a16" stroke="#8f8be0" stroke-width=".35" stroke-opacity=".7"/>
    <ellipse cx="55.3" cy="37.4" rx=".75" ry=".45" fill="#cfcbff" opacity=".55" transform="rotate(-30 55.3 37.4)"/><ellipse cx="63.1" cy="37.4" rx=".75" ry=".45" fill="#cfcbff" opacity=".55" transform="rotate(-30 63.1 37.4)"/>
    <path d="M54.4 39.2 A2.3 2.05 0 0 0 57.8 39.4 M62.2 39.4 A2.3 2.05 0 0 0 65.6 39.2" fill="none" stroke="#ffc062" stroke-width=".35" stroke-opacity=".55"/>
    <!-- the shield (pronotum): gold rim, rose ring, dark centre spot -->
    <path d="${PRO}" fill="none" stroke="#ffcf8a" stroke-width="1.6" stroke-opacity=".3" filter="url(#nb-${id})"/>
    <path d="${PRO}" fill="url(#pn-${id})"/>
    <g clip-path="url(#pc-${id})">
      <ellipse cx="56.4" cy="46.4" rx="3.2" ry="3.4" fill="#d2525c" opacity=".75" filter="url(#pb-${id})"/>
      <ellipse cx="63.6" cy="46.4" rx="3.2" ry="3.4" fill="#d2525c" opacity=".75" filter="url(#pb-${id})"/>
      <ellipse cx="60" cy="46.8" rx="2.1" ry="5" fill="#140d1c" opacity=".92" filter="url(#pb-${id})"/>
      <path d="M60 41.6 L60 51.4" stroke="#000" stroke-opacity=".5" stroke-width=".5"/>
    </g>
    <ellipse cx="55.4" cy="42.8" rx="1.7" ry=".95" fill="#fff3d6" opacity=".35" transform="rotate(-24 55.4 42.8)"/>
    <ellipse cx="64.6" cy="42.8" rx="1.7" ry=".95" fill="#fff3d6" opacity=".35" transform="rotate(24 64.6 42.8)"/>
    <path d="M53.4 46 C54.2 43 56.6 41.2 59.2 40.6" fill="none" stroke="#ffffff" stroke-width=".6" stroke-opacity=".45" stroke-linecap="round"/>
    <path d="${PRO}" fill="none" stroke="#ffe8c0" stroke-width=".4" stroke-opacity=".6"/>
    <g><animate attributeName="opacity" values=".45;1;.45" keyTimes="0;.45;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="2.8s" repeatCount="indefinite"/>
      <circle cx="60" cy="78.4" r="6.4" fill="#ffc93c" opacity=".42" filter="url(#nb-${id})"/>
      <ellipse cx="60" cy="78.4" rx="17" ry=".7" fill="#fff2b0" opacity=".55" filter="url(#fl-${id})"/>
      <ellipse cx="60" cy="78.4" rx="9" ry=".28" fill="#fffbe6" opacity=".9"/>
    </g>
    <path d="M58.2 51.3 L61.8 51.3 L60 54.4 Z" fill="#2a1f2c" stroke="#c3c0ff" stroke-width=".3" stroke-opacity=".45"/>`;

  // five habit segments around Lumi (top, clockwise). The first three are done and glow.
  const R = 38.5, gap = 7;
  const pt = (deg: number) => [(60 + R * Math.cos((deg * Math.PI) / 180)).toFixed(2), (60 + R * Math.sin((deg * Math.PI) / 180)).toFixed(2)];
  const segments = Array.from({ length: 5 }, (_, k) => {
    const a0 = -90 + k * 72 + gap / 2, a1 = -90 + (k + 1) * 72 - gap / 2;
    const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
    const d = `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`;
    if (k >= 3) return `<path d="${d}" fill="none" stroke="#c3c0ff" stroke-opacity=".16" stroke-width="2.4" stroke-linecap="round"/>`;
    const [hx, hy] = pt(a1);
    return `<path d="${d}" fill="none" stroke="#ff9d00" stroke-opacity=".9" stroke-width="6" stroke-linecap="round" filter="url(#nb-${id})"/>
    <path d="${d}" fill="none" stroke="url(#ar-${id})" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#fffbe8" stroke-width=".7" stroke-linecap="round"/>
    <circle cx="${hx}" cy="${hy}" r="1.3" fill="#fffbe8"><animate attributeName="opacity" values=".4;1;.4" dur="2.8s" begin="${k * 0.25}s" repeatCount="indefinite"/></circle>`;
  }).join('');
  return `<g style="color:#ede5d5">
  <defs>
    <linearGradient id="ar-${id}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="100" y2="100"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff8a00"/></linearGradient>
    <radialGradient id="ry-${id}" gradientUnits="userSpaceOnUse" cx="60" cy="78" r="28"><stop offset=".25" stop-color="#ffe9a6" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>
    <linearGradient id="tr-${id}" gradientUnits="userSpaceOnUse" x1="33" y1="88" x2="58" y2="78"><stop offset="0" stop-color="#ffc93c" stop-opacity="0"/><stop offset=".55" stop-color="#ffc93c" stop-opacity=".55"/><stop offset="1" stop-color="#fff1b8" stop-opacity=".95"/></linearGradient>
    <radialGradient id="bg-${id}" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#1f1940"/><stop offset=".55" stop-color="#0d0b1a"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <radialGradient id="ha-${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd25a" stop-opacity=".62"/><stop offset=".35" stop-color="#f5b301" stop-opacity=".22"/><stop offset="1" stop-color="#f5b301" stop-opacity="0"/></radialGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5.5"/></filter>
${flyDefs}
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <circle cx="60" cy="76" r="40" fill="url(#ha-${id})" opacity=".55"/>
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

  <!-- light rays from the lantern, turning slowly -->
  <g opacity=".55">
    <animateTransform attributeName="transform" type="rotate" values="0 60 78;360 60 78" dur="40s" repeatCount="indefinite"/>
    ${Array.from({ length: 10 }, (_, k) => `<path d="M60 78 L${(60 + Math.cos((k / 10) * Math.PI * 2) * 27).toFixed(1)} ${(78 + Math.sin((k / 10) * Math.PI * 2) * 27).toFixed(1)}" stroke="url(#ry-${id})" stroke-width="${k % 2 ? 0.45 : 0.8}" stroke-linecap="round" opacity="${k % 2 ? 0.45 : 0.8}"/>`).join('')}
  </g>

  <!-- the glow: pulses slowly, like a real firefly -->
  <g>
    <animate attributeName="opacity" values=".55;1;.55" keyTimes="0;.45;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="2.8s" repeatCount="indefinite"/>
    <circle cx="60" cy="77" r="31" fill="url(#ha-${id})"/>
    <circle cx="60" cy="77.5" r="14" fill="#ffb020" opacity=".72" filter="url(#sb-${id})"/>
    <circle cx="60" cy="78" r="8.5" fill="#f4ff9a" opacity=".55" filter="url(#nb-${id})"/>
  </g>

  <!-- Lumi's flight trail, like a long-exposure photo of a firefly -->
  <path d="M33 88 C37 80 30 72 35 66 S47 63 51 71 S57 80 60 79" fill="none" stroke="#ffb020" stroke-opacity=".5" stroke-width="3.4" stroke-linecap="round" filter="url(#nb-${id})"/>
  <path d="M33 88 C37 80 30 72 35 66 S47 63 51 71 S57 80 60 79" fill="none" stroke="url(#tr-${id})" stroke-width="1.1" stroke-linecap="round"/>
  <path d="M33 88 C37 80 30 72 35 66 S47 63 51 71 S57 80 60 79" fill="none" stroke="#fffbe8" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".1 5.5" stroke-opacity=".9">
    <animate attributeName="stroke-dashoffset" values="0;-11.2" dur="1.6s" repeatCount="indefinite"/>
  </path>
  ${sparks}

  <!-- the firefly hovers gently -->
  <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.2;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="3.6s" repeatCount="indefinite"/>
  ${firefly}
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


// Project 300: the arena from above, like the game's camera. Blue base on the left, red on the right,
// three lanes and a glowing river. Minions march and clash with sparks, towers fire bolts, crossed
// swords mark the fight, and a gold "server tick" sweeps the arena: players ask, the server decides.
// Five blue and five red player lights around the dial: the 5v5 goal.
function p300(id: string, code: string, year: string) {
  const BLUE = '#3b82f6', BLUE2 = '#7cc4ff', RED = '#ef4444', RED2 = '#ff8a8a', GOLD = '#ffd27a', CYAN = '#5ee1ff';
  const L: [number, number] = [26, 60], T: [number, number] = [60, 30], R: [number, number] = [94, 60], B: [number, number] = [60, 90];
  const diamond = `M${L} L${T} L${R} L${B} Z`;
  // grid lines parallel to the map's edges
  const grid: string[] = [];
  for (let k = 1; k < 6; k++) {
    const f = k / 6;
    const a = [L[0] + (B[0] - L[0]) * f, L[1] + (B[1] - L[1]) * f], b = [a[0] + (T[0] - L[0]), a[1] + (T[1] - L[1])];
    const c = [L[0] + (T[0] - L[0]) * f, L[1] + (T[1] - L[1]) * f], d = [c[0] + (B[0] - L[0]), c[1] + (B[1] - L[1])];
    grid.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, `M${c[0].toFixed(1)} ${c[1].toFixed(1)} L${d[0].toFixed(1)} ${d[1].toFixed(1)}`);
  }
  // an isometric cube (the throne is a big cube in the game)
  const cube = (cx: number, cy: number, sz: number, top: string, left: string, right: string) => {
    const y = cy - sz / 4;
    const P = (x: number, yy: number) => `${x.toFixed(2)} ${yy.toFixed(2)}`;
    return `<path d="M${P(cx, y - sz)} L${P(cx + sz, y - sz / 2)} L${P(cx, y)} L${P(cx - sz, y - sz / 2)} Z" fill="${top}"/>
      <path d="M${P(cx - sz, y - sz / 2)} L${P(cx, y)} L${P(cx, y + sz)} L${P(cx - sz, y + sz / 2)} Z" fill="${left}"/>
      <path d="M${P(cx, y)} L${P(cx + sz, y - sz / 2)} L${P(cx + sz, y + sz / 2)} L${P(cx, y + sz)} Z" fill="${right}"/>
      <path d="M${P(cx, y - sz)} L${P(cx + sz, y - sz / 2)} L${P(cx + sz, y + sz / 2)} L${P(cx, y + sz)} L${P(cx - sz, y + sz / 2)} L${P(cx - sz, y - sz / 2)} Z M${P(cx - sz, y - sz / 2)} L${P(cx, y)} L${P(cx + sz, y - sz / 2)} M${P(cx, y)} L${P(cx, y + sz)}" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width=".35" stroke-linejoin="round"/>`;
  };
  const tower = (x: number, y: number, c: string, c2: string, b: number) => `
    <ellipse cx="${x}" cy="${y + 3.6}" rx="7.5" ry="4.2" fill="none" stroke="${c}" stroke-width=".6" stroke-dasharray="1.2 1.6" opacity=".5"><animate attributeName="opacity" values=".25;.7;.25" dur="2.4s" begin="${b}s" repeatCount="indefinite"/></ellipse>
    <rect x="${x - 1.3}" y="${y - 3.2}" width="2.6" height="7" rx=".6" fill="${c}" opacity=".95"/>
    <rect x="${x - 1.3}" y="${y - 3.2}" width="1" height="7" fill="#ffffff" opacity=".35"/>
    <circle cx="${x}" cy="${y - 4.4}" r="2.6" fill="${c}" opacity=".8" filter="url(#nb-${id})"/>
    <circle cx="${x}" cy="${y - 4.4}" r="1.25" fill="${c2}"><animate attributeName="r" values="1.1;1.5;1.1" dur="1.2s" begin="${b}s" repeatCount="indefinite"/></circle>`;
  // minions marching to the middle of each lane; they meet every 1.5 s, and sparks fly where they do
  const lanes: { blue: string; red: string; meet: [number, number]; off: number }[] = [
    { blue: 'M33 60 L57.2 60', red: 'M87 60 L62.8 60', meet: [60, 60], off: 0 },
    { blue: 'M31.5 57.6 L57.8 34.4', red: 'M88.5 57.6 L62.2 34.4', meet: [60, 33], off: 0.5 },
    { blue: 'M31.5 62.4 L57.8 85.6', red: 'M88.5 62.4 L62.2 85.6', meet: [60, 87], off: 1 },
  ];
  const minion = (path: string, c: string, c2: string, b: number) => `<g opacity="0">
      <animateMotion path="${path}" dur="3s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.9;1" dur="3s" begin="${b}s" repeatCount="indefinite"/>
      <circle r="2.1" fill="${c}" opacity=".75" filter="url(#nb-${id})"/><circle r="1.05" fill="${c2}"/>
    </g>`;
  const spark = (x: number, y: number, off: number) => `<g opacity="0" transform="translate(${x} ${y})">
      <animate attributeName="opacity" values="1;0;0" keyTimes="0;.4;1" dur="1.5s" begin="${off}s" repeatCount="indefinite"/>
      <circle r="3.2" fill="${GOLD}" opacity=".7" filter="url(#nb-${id})"/>
      <path d="M0 -3.4 L.5 -.5 L3.4 0 L.5 .5 L0 3.4 L-.5 .5 L-3.4 0 L-.5 -.5 Z" fill="#fff6dc"><animateTransform attributeName="transform" type="scale" values=".4;1.25;.6" keyTimes="0;.25;1" dur="1.5s" begin="${off}s" repeatCount="indefinite"/></path>
    </g>`;
  const units = lanes.map((ln) =>
    [0, 1.5].map((d) => minion(ln.blue, BLUE, BLUE2, ln.off + d) + minion(ln.red, RED, RED2, ln.off + d)).join('') + spark(ln.meet[0], ln.meet[1], ln.off)).join('');
  // tower bolts with a trail
  const bolt = (path: string, c: string, c2: string, b: number) => `<g opacity="0">
      <animateMotion path="${path}" dur="2.8s" begin="${b}s" keyPoints="0;1;1" keyTimes="0;.32;1" calcMode="linear" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.3;.34;1" dur="2.8s" begin="${b}s" repeatCount="indefinite"/>
      <path d="M-5 0 L0 -.9 L1.6 0 L0 .9 Z" fill="${c}" opacity=".7" filter="url(#nb-${id})"/><path d="M-4 0 L0 -.5 L1.3 0 L0 .5 Z" fill="${c2}"/>
    </g>`;
  const bolts = bolt('M38 52.8 Q47 48 55.5 59.2', BLUE, '#e6f3ff', 0.3) + bolt('M82 52.8 Q73 48 64.5 59.2', RED, '#ffe9e9', 1.7);
  // the 5v5 lights around the dial
  const pips = (side: -1 | 1, c: string, c2: string) => Array.from({ length: 5 }, (_, k) => {
    const a = ((side < 0 ? 180 : 0) + (k - 2) * 9) * Math.PI / 180;
    const x = 60 + 46 * Math.cos(a), y = 60 + 46 * Math.sin(a);
    const b = (k * 0.22 + (side < 0 ? 0 : 1.1)).toFixed(2);
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.3" fill="${c}" opacity=".55" filter="url(#nb-${id})"><animate attributeName="opacity" values=".3;.9;.3" dur="2.2s" begin="${b}s" repeatCount="indefinite"/></circle>
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.15" fill="${c2}"/>`;
  }).join('');
  // a sword pointing up, centred on 0 0
  const sword = `<path d="M-.95 2.8 L-.95 -7.6 L0 -10.4 L.95 -7.6 L.95 2.8 Z" fill="url(#bl-${id})"/>
      <path d="M0 -10.4 L0 2.8" stroke="#ffffff" stroke-opacity=".7" stroke-width=".3"/>
      <rect x="-3.4" y="2.8" width="6.8" height="1.5" rx=".7" fill="${GOLD}"/>
      <rect x="-.65" y="4.3" width="1.3" height="3.6" fill="#b07a2a"/>
      <circle cx="0" cy="8.6" r="1.05" fill="${GOLD}"/>`;
  const twinkles: [number, number, number, number][] = [[24, 30, 1.8, 0.3], [96, 32, 2, 1.4], [92, 86, 1.5, 2.2], [27, 88, 1.4, 0.9]];
  const stars = twinkles.map(([x, y, sz, b]) => `<path d="M${x} ${y - sz} Q${x} ${y} ${x + sz} ${y} Q${x} ${y} ${x} ${y + sz} Q${x} ${y} ${x - sz} ${y} Q${x} ${y} ${x} ${y - sz}Z" fill="#f3e9ff" opacity=".2"><animate attributeName="opacity" values=".15;1;.15" dur="${(2.6 + b / 3).toFixed(1)}s" begin="${b}s" repeatCount="indefinite"/></path>`).join('');
  return `<g style="color:#ede5d5">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="46%" r="64%"><stop offset="0" stop-color="#1c1236"/><stop offset=".55" stop-color="#0c0a1c"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <linearGradient id="pl-${id}" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="94" y2="0"><stop offset="0" stop-color="#0c1a3a"/><stop offset=".5" stop-color="#120f24"/><stop offset="1" stop-color="#2c0c18"/></linearGradient>
    <linearGradient id="ed-${id}" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="94" y2="0"><stop offset="0" stop-color="${BLUE2}"/><stop offset=".45" stop-color="#a78bfa"/><stop offset=".55" stop-color="#c084fc"/><stop offset="1" stop-color="${RED2}"/></linearGradient>
    <radialGradient id="hb-${id}"><stop offset="0" stop-color="${BLUE}" stop-opacity=".65"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
    <radialGradient id="hr-${id}"><stop offset="0" stop-color="${RED}" stop-opacity=".65"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient>
    <radialGradient id="hg-${id}"><stop offset="0" stop-color="${GOLD}" stop-opacity=".55"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
    <linearGradient id="bl-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd8ea"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#9aa8c4"/></linearGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.8"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4.5"/></filter>
    <clipPath id="map-${id}"><path d="${diamond}"/></clipPath>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <path d="${ticksPath()}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>
  ${stars}
  ${pips(-1, BLUE, BLUE2)}${pips(1, RED, RED2)}

  <g transform="translate(60 60) scale(1.1) translate(-60 -60)">
  <!-- the arena: a neon-edged plate -->
  <path d="${diamond}" fill="none" stroke="url(#ed-${id})" stroke-width="3.2" opacity=".75" filter="url(#nb-${id})"/>
  <path d="${diamond}" fill="url(#pl-${id})"/>
  <g clip-path="url(#map-${id})">
    <path d="${grid.join(' ')}" stroke="#c4b5fd" stroke-opacity=".09" stroke-width=".4"/>
    <circle cx="26" cy="60" r="26" fill="url(#hb-${id})"/>
    <circle cx="94" cy="60" r="26" fill="url(#hr-${id})"/>
    <!-- river -->
    <path d="M60 28 C55.5 41 64.5 49 60 60 S64.5 79 60 92" fill="none" stroke="${CYAN}" stroke-width="4.6" opacity=".35" filter="url(#nb-${id})"/>
    <path d="M60 28 C55.5 41 64.5 49 60 60 S64.5 79 60 92" fill="none" stroke="${CYAN}" stroke-width="1.6" opacity=".55"/>
    <path d="M60 28 C55.5 41 64.5 49 60 60 S64.5 79 60 92" fill="none" stroke="#e8fbff" stroke-width=".7" stroke-dasharray="1.2 3.2" opacity=".9"><animate attributeName="stroke-dashoffset" values="0;-8.8" dur="1.4s" repeatCount="indefinite"/></path>
    <!-- lanes -->
    <path d="M31 58 L60 34 L89 58 M31 62 L60 86 L89 62 M32 60 H88" fill="none" stroke="#efe6ff" stroke-opacity=".22" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M31 58 L60 34 L89 58 M31 62 L60 86 L89 62 M32 60 H88" fill="none" stroke="#efe6ff" stroke-opacity=".5" stroke-width=".4" stroke-dasharray=".8 1.8"/>
    <!-- jungle camps: the treasure chest has teeth -->
    <g><animate attributeName="opacity" values=".55;1;.55" dur="2.6s" repeatCount="indefinite"/>
      <circle cx="46" cy="47" r="2.6" fill="${GOLD}" opacity=".45" filter="url(#nb-${id})"/><rect x="44.7" y="45.9" width="2.6" height="2" rx=".4" fill="${GOLD}"/>
      <circle cx="74" cy="73" r="2.6" fill="${GOLD}" opacity=".45" filter="url(#nb-${id})"/><rect x="72.7" y="71.9" width="2.6" height="2" rx=".4" fill="${GOLD}"/>
    </g>
    <!-- server tick: a gold sweep across the arena -->
    ${[0, 1.6].map((b) => `<circle cx="60" cy="60" r="4" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0">
      <animate attributeName="r" values="4;42" dur="3.2s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;.6;.25;0" keyTimes="0;.12;.6;1" dur="3.2s" begin="${b}s" repeatCount="indefinite"/>
      <animate attributeName="stroke-width" values="1.4;.3" dur="3.2s" begin="${b}s" repeatCount="indefinite"/>
    </circle>`).join('')}
  </g>
  <path d="${diamond}" fill="none" stroke="url(#ed-${id})" stroke-width=".9"/>

  <!-- towers and thrones -->
  ${tower(38, 54.2, BLUE, BLUE2, 0)}${tower(82, 54.2, RED, RED2, 1.2)}
  <circle cx="30.5" cy="60" r="7" fill="${BLUE}" opacity=".55" filter="url(#sb-${id})"><animate attributeName="opacity" values=".35;.75;.35" dur="2.8s" repeatCount="indefinite"/></circle>
  <circle cx="89.5" cy="60" r="7" fill="${RED}" opacity=".55" filter="url(#sb-${id})"><animate attributeName="opacity" values=".35;.75;.35" dur="2.8s" begin="1.4s" repeatCount="indefinite"/></circle>
  ${cube(30.5, 60, 4.4, '#93c5fd', '#2563eb', '#1d4ed8')}
  ${cube(89.5, 60, 4.4, '#fca5a5', '#dc2626', '#b91c1c')}

  ${units}
  ${bolts}

  <!-- crossed swords: the fight in the middle -->
  <circle cx="60" cy="59" r="13" fill="url(#hg-${id})"><animate attributeName="opacity" values=".6;1;.6" dur="2.4s" repeatCount="indefinite"/></circle>
  <g transform="translate(60 59)">
    <g filter="url(#nb-${id})" opacity=".9"><g transform="rotate(-40) translate(0 3.4)">${sword}</g><g transform="rotate(40) translate(0 3.4)">${sword}</g></g>
    <g transform="rotate(-40) translate(0 3.4)">${sword}</g><g transform="rotate(40) translate(0 3.4)">${sword}</g>
  </g>

  </g>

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

export function emblemSVG(name: Emblem, code: string, year: string) {
  const id = 'em' + code.replace(/\W/g, '');
  if (name === 'lumen') return lumen(id, code, year);
  if (name === 'futurecast') return futurecast(id, code, year);
  if (name === 'p300') return p300(id, code, year);
  if (name === 'asw') return asw(id, code, year);
  return '';
}
