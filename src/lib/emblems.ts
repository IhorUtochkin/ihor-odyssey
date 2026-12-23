// ─────────────────────────────────────────────────────────────
//  Custom mission emblems (instead of a planet). Same 120 × 120 badge as the planets:
//  dark dial, tick ring and "CODE · YEAR" along the bottom, so they sit well next to each other.
//  A mission uses one when its data has `emblem: '<name>'`. Remove that line (or pick a planet
//  in /#admin → Planets) and its planet comes back.
//  Glows are SVG-native (filters with a generous region, and radial gradients), never CSS filters
//  on SVG parts, so no box or hard edge appears around the light.
// ─────────────────────────────────────────────────────────────
export type Emblem = 'lumen' | 'futurecast' | 'p300';
export const EMBLEMS: Emblem[] = ['lumen', 'futurecast', 'p300'];
export const emblemName: Record<Emblem, string> = { lumen: 'Lumi, the firefly', futurecast: 'The Future Cast core', p300: 'The arena, red against blue' };
// the glow colour of each emblem's display stage on the mission card
export const emblemGlow: Record<Emblem, string> = { lumen: '#ffb020', futurecast: '#3b82f6', p300: '#8b5cf6' };

const ticksPath = () =>
  Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r1 = i % 4 === 0 ? 51.5 : 53.5;
    return `M${(60 + Math.cos(a) * r1).toFixed(2)} ${(60 + Math.sin(a) * r1).toFixed(2)} L${(60 + Math.cos(a) * 56).toFixed(2)} ${(60 + Math.sin(a) * 56).toFixed(2)}`;
  }).join(' ');

// Lumen: Lumi the firefly, glowing inside the app's progress ring (3 of 5 done).
function lumen(id: string, code: string, year: string) {
  const C = 2 * Math.PI * 44; // ring length
  const done = (C * 3) / 5;
  // rising sparks from the lantern: [x, drift, size, duration, delay]
  const motes: [number, number, number, number, number][] = [
    [57, -6, 0.8, 5.2, 0], [63, 7, 0.6, 6.4, 1.1], [60, -2, 1, 4.6, 2.3], [55, -11, 0.55, 7, 3.2],
    [65, 12, 0.75, 5.8, 0.6], [61, 4, 0.5, 6.8, 2.9], [58, -8, 0.7, 5.6, 4.1], [62, 9, 0.6, 7.4, 1.8],
  ];
  const sparks = motes.map(([x, dx, r, d, b]) =>
    `<circle cx="${x}" cy="74" r="${r}" fill="#ffe7a0" opacity="0">
      <animate attributeName="cy" values="74;${(26 + r * 6).toFixed(1)}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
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
  // a wing with neon edge and veins; flutters around its root
  const wing = (cx: number, cy: number, rx: number, ry: number, rot: number, root: [number, number], swing: number, dur: number) => `
    <g><animateTransform attributeName="transform" type="rotate" values="0 ${root[0]} ${root[1]};${swing} ${root[0]} ${root[1]};0 ${root[0]} ${root[1]}" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${dur}s" repeatCount="indefinite"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="#b9b5ff" stroke-width="2.2" stroke-opacity=".55" filter="url(#nb-${id})"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="url(#wg-${id})" stroke="#dcdaff" stroke-width=".7"/>
      <path d="M${root[0]} ${root[1]} Q${((root[0] + cx) / 2).toFixed(1)} ${(cy - ry * 0.5).toFixed(1)} ${(cx + (cx - root[0]) * 0.6).toFixed(1)} ${(cy - ry * 0.1).toFixed(1)} M${root[0]} ${root[1]} Q${((root[0] + cx) / 2).toFixed(1)} ${(cy + ry * 0.3).toFixed(1)} ${(cx + (cx - root[0]) * 0.5).toFixed(1)} ${(cy + ry * 0.45).toFixed(1)}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width=".45"/>
    </g>`;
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
    <radialGradient id="ry-${id}" gradientUnits="userSpaceOnUse" cx="60" cy="71" r="34"><stop offset=".25" stop-color="#ffe9a6" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>
    <linearGradient id="tr-${id}" gradientUnits="userSpaceOnUse" x1="33" y1="88" x2="52" y2="55"><stop offset="0" stop-color="#ffc93c" stop-opacity="0"/><stop offset=".55" stop-color="#ffc93c" stop-opacity=".55"/><stop offset="1" stop-color="#fff1b8" stop-opacity=".95"/></linearGradient>
    <radialGradient id="bg-${id}" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#1f1940"/><stop offset=".55" stop-color="#0d0b1a"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <radialGradient id="ha-${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd25a" stop-opacity=".62"/><stop offset=".35" stop-color="#f5b301" stop-opacity=".22"/><stop offset="1" stop-color="#f5b301" stop-opacity="0"/></radialGradient>
    <radialGradient id="lt-${id}" cx="44%" cy="34%" r="70%"><stop offset="0" stop-color="#fffdf0"/><stop offset=".3" stop-color="#fff0a8"/><stop offset=".62" stop-color="#ffc93c"/><stop offset=".9" stop-color="#e59a00"/><stop offset="1" stop-color="#b86f00"/></radialGradient>
    <radialGradient id="hd-${id}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#8f8be0"/><stop offset=".45" stop-color="#5a57a8"/><stop offset="1" stop-color="#2a2862"/></radialGradient>
    <radialGradient id="th-${id}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#6a67bd"/><stop offset="1" stop-color="#2c2a66"/></radialGradient>
    <radialGradient id="wg-${id}" gradientUnits="userSpaceOnUse" cx="60" cy="72" r="28"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".62"/><stop offset=".45" stop-color="#e6e3ff" stop-opacity=".34"/><stop offset="1" stop-color="#b9b5ff" stop-opacity=".14"/></radialGradient>
    <filter id="nb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="sb-${id}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5.5"/></filter>
    <clipPath id="ab-${id}"><ellipse cx="60" cy="70.5" rx="9.6" ry="11.6"/></clipPath>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
  </defs>

  <!-- dial -->
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <circle cx="60" cy="74" r="40" fill="url(#ha-${id})" opacity=".55"/>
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
    <animateTransform attributeName="transform" type="rotate" values="0 60 71;360 60 71" dur="40s" repeatCount="indefinite"/>
    ${Array.from({ length: 10 }, (_, k) => `<path d="M60 71 L${(60 + Math.cos((k / 10) * Math.PI * 2) * 30).toFixed(1)} ${(71 + Math.sin((k / 10) * Math.PI * 2) * 30).toFixed(1)}" stroke="url(#ry-${id})" stroke-width="${k % 2 ? 0.45 : 0.8}" stroke-linecap="round" opacity="${k % 2 ? 0.45 : 0.8}"/>`).join('')}
  </g>

  <!-- the glow: pulses slowly, like a real firefly -->
  <g>
    <animate attributeName="opacity" values=".55;1;.55" keyTimes="0;.45;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="2.8s" repeatCount="indefinite"/>
    <circle cx="60" cy="71" r="34" fill="url(#ha-${id})"/>
    <circle cx="60" cy="71" r="17" fill="#ffb020" opacity=".7" filter="url(#sb-${id})"/>
    <circle cx="60" cy="71" r="11" fill="#ffe08a" opacity=".85" filter="url(#nb-${id})"/>
  </g>

  <!-- Lumi's flight trail, like a long-exposure photo of a firefly -->
  <path d="M33 88 C38 76 28 64 37 55 S51 53 52 63" fill="none" stroke="#ffb020" stroke-opacity=".5" stroke-width="3.4" stroke-linecap="round" filter="url(#nb-${id})"/>
  <path d="M33 88 C38 76 28 64 37 55 S51 53 52 63" fill="none" stroke="url(#tr-${id})" stroke-width="1.1" stroke-linecap="round"/>
  <path d="M33 88 C38 76 28 64 37 55 S51 53 52 63" fill="none" stroke="#fffbe8" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".1 5.5" stroke-opacity=".9">
    <animate attributeName="stroke-dashoffset" values="0;-11.2" dur="1.6s" repeatCount="indefinite"/>
  </path>
  ${sparks}

  <!-- wings, behind the body -->
  ${wing(47.5, 63, 7.6, 4.4, 24, [56, 59], -6, 1.7)}
  ${wing(72.5, 63, 7.6, 4.4, -24, [64, 59], 6, 1.7)}
  ${wing(44, 51, 13, 7.6, -24, [56, 55], -9, 1.5)}
  ${wing(76, 51, 13, 7.6, 24, [64, 55], 9, 1.5)}

  <!-- antennae with glowing tips -->
  <path d="M56.6 38.6 Q53 31 47.4 28.6 M63.4 38.6 Q67 31 72.6 28.6" fill="none" stroke="#2a2862" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M56.6 38.6 Q53 31 47.4 28.6 M63.4 38.6 Q67 31 72.6 28.6" fill="none" stroke="#8f8be0" stroke-width=".5" stroke-linecap="round" stroke-opacity=".8"/>
  <g><animate attributeName="opacity" values=".6;1;.6" dur="2.8s" begin=".4s" repeatCount="indefinite"/>
    <circle cx="47.4" cy="28.6" r="4" fill="#ffc93c" filter="url(#nb-${id})"/><circle cx="72.6" cy="28.6" r="4" fill="#ffc93c" filter="url(#nb-${id})"/>
  </g>
  <circle cx="47.4" cy="28.6" r="1.9" fill="#fff3c4"/><circle cx="72.6" cy="28.6" r="1.9" fill="#fff3c4"/>

  <!-- thorax -->
  <ellipse cx="60" cy="57.4" rx="6" ry="4.6" fill="url(#th-${id})"/>

  <!-- lantern (abdomen): bright core and soft amber bands -->
  <ellipse cx="60" cy="70.5" rx="9.6" ry="11.6" fill="url(#lt-${id})"/>
  <g clip-path="url(#ab-${id})" fill="none" stroke="#d98200" stroke-linecap="round">
    <path d="M49.5 67.4 Q60 71.4 70.5 67.4" stroke-width="1.7" stroke-opacity=".5"/>
    <path d="M50 74.4 Q60 78.2 70 74.4" stroke-width="1.7" stroke-opacity=".45"/>
  </g>
  <ellipse cx="55.8" cy="65" rx="1.6" ry="3" fill="#ffffff" opacity=".55" transform="rotate(18 55.8 65)"/>
  <circle cx="60" cy="72" r="5" fill="#fffef6" opacity=".55" filter="url(#nb-${id})"><animate attributeName="opacity" values=".3;.85;.3" dur="2.8s" repeatCount="indefinite"/></circle>

  <!-- head: Lumi's face -->
  <circle cx="60" cy="46" r="10.4" fill="url(#hd-${id})"/>
  <path d="M51.2 42.6 A10.4 10.4 0 0 1 66 37.6" fill="none" stroke="#c3c0ff" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round"/>
  <g>
    <ellipse cx="56" cy="45.4" rx="2.7" ry="3.1" fill="#fbfaff"><animate attributeName="ry" values="3.1;3.1;.3;3.1;3.1" keyTimes="0;.9;.93;.96;1" dur="5.5s" repeatCount="indefinite"/></ellipse>
    <ellipse cx="64" cy="45.4" rx="2.7" ry="3.1" fill="#fbfaff"><animate attributeName="ry" values="3.1;3.1;.3;3.1;3.1" keyTimes="0;.9;.93;.96;1" dur="5.5s" repeatCount="indefinite"/></ellipse>
    <circle cx="56.5" cy="46" r="1.65" fill="#1b1a3a"><animate attributeName="r" values="1.65;1.65;.2;1.65;1.65" keyTimes="0;.9;.93;.96;1" dur="5.5s" repeatCount="indefinite"/></circle>
    <circle cx="64.5" cy="46" r="1.65" fill="#1b1a3a"><animate attributeName="r" values="1.65;1.65;.2;1.65;1.65" keyTimes="0;.9;.93;.96;1" dur="5.5s" repeatCount="indefinite"/></circle>
    <circle cx="55.7" cy="44.7" r=".7" fill="#ffffff"/><circle cx="63.7" cy="44.7" r=".7" fill="#ffffff"/>
  </g>
  <ellipse cx="52.6" cy="49.6" rx="1.7" ry="1" fill="#ff9fb8" opacity=".55"/><ellipse cx="67.4" cy="49.6" rx="1.7" ry="1" fill="#ff9fb8" opacity=".55"/>
  <path d="M57.6 50.2 Q60 52.4 62.4 50.2" fill="none" stroke="#1b1a3a" stroke-width=".85" stroke-linecap="round"/>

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

export function emblemSVG(name: Emblem, code: string, year: string) {
  const id = 'em' + code.replace(/\W/g, '');
  if (name === 'lumen') return lumen(id, code, year);
  if (name === 'futurecast') return futurecast(id, code, year);
  if (name === 'p300') return p300(id, code, year);
  return '';
}
