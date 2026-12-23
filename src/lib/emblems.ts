// ─────────────────────────────────────────────────────────────
//  Custom mission emblems (instead of a planet). Same 120 × 120 badge as the planets:
//  dark dial, tick ring and "CODE · YEAR" along the bottom, so they sit well next to each other.
//  A mission uses one when its data has `emblem: '<name>'`. Remove that line (or pick a planet
//  in /#admin → Planets) and its planet comes back.
//  Glows are SVG-native (filters with a generous region, and radial gradients), never CSS filters
//  on SVG parts, so no box or hard edge appears around the light.
// ─────────────────────────────────────────────────────────────
export type Emblem = 'lumen';
export const EMBLEMS: Emblem[] = ['lumen'];
export const emblemName: Record<Emblem, string> = { lumen: 'Lumi, the firefly' };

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

export function emblemSVG(name: Emblem, code: string, year: string) {
  const id = 'em' + code.replace(/\W/g, '');
  if (name === 'lumen') return lumen(id, code, year);
  return '';
}
