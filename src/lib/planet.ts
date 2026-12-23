// ─────────────────────────────────────────────────────────────
//  Mission patches: a badge with a small, living world inside.
//  Each mission chooses a `world` type in src/data/site.ts.
// ─────────────────────────────────────────────────────────────

import { emblemSVG, type Emblem } from './emblems';

export type World = 'ocean' | 'gas' | 'desert' | 'forest' | 'ice' | 'data' | 'lava' | 'crystal' | 'earth' | 'bloom';
export const WORLDS: World[] = ['ocean', 'gas', 'desert', 'forest', 'ice', 'data', 'lava', 'crystal', 'earth', 'bloom'];

const PALETTE: Record<World, [string, string, string]> = {
  // [main, deep, ring]
  ocean: ['#4f93c4', '#0b2440', '#9cc3dd'],
  gas: ['#e9965a', '#3a1608', '#e2793a'],
  desert: ['#d0643f', '#2b0c07', '#e2793a'],
  forest: ['#47ad86', '#0a2a20', '#8fd6b4'],
  ice: ['#d7ecf6', '#28485e', '#cfe6f3'],
  data: ['#d8bd8f', '#33240f', '#d8bd8f'],
  lava: ['#5a3a32', '#070505', '#ff8a3d'],
  crystal: ['#efe4c8', '#4a3a1c', '#ede5d5'],
  earth: ['#7fc98a', '#1f5a4a', '#8fd6a0'],
  bloom: ['#f2a9bc', '#4a1a2c', '#f6c3d0'],
};

type M = { code: string; year: string; disc: string[]; world?: World };

function rng(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (n: number) => ((h = (h * 1103515245 + 12345) >>> 0) % n);
}

/* Surface details, drawn inside the planet's clip. cx = cy = 60, radius r. */
function surface(w: World, r: number, id: string, rnd: (n: number) => number) {
  const C = 60;
  const p = (fx: number, fy: number) => `${(C + fx * r).toFixed(2)} ${(C + fy * r).toFixed(2)}`;
  const twinkle = (d: number) => `<animate attributeName="opacity" values=".2;1;.2" dur="${d}s" repeatCount="indefinite"/>`;
  switch (w) {
    case 'ocean': {
      const lights = Array.from({ length: 9 }, (_, i) => {
        const a = 0.2 + (i / 9) * 1.3, rr = 0.35 + (rnd(50) / 100);
        return `<circle cx="${(C + Math.cos(a) * rr * r).toFixed(2)}" cy="${(C + Math.sin(a) * rr * r).toFixed(2)}" r="${(r * 0.035).toFixed(2)}" fill="#ffd58a">${twinkle(1.4 + (i % 4) * 0.5)}</circle>`;
      }).join('');
      return `<path d="M${p(-0.8, -0.3)} q ${r * 0.3} -${r * 0.35} ${r * 0.7} -${r * 0.1} q ${r * 0.2} ${r * 0.25} -${r * 0.1} ${r * 0.4} q -${r * 0.4} ${r * 0.1} -${r * 0.6} -${r * 0.3} Z" fill="#5f8f6a" fill-opacity=".8"/>
        <ellipse cx="${C + r * 0.35}" cy="${C + r * 0.25}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#5f8f6a" fill-opacity=".75"/>
        <path d="M${p(-1, -0.6)} q ${r * 0.9} -${r * 0.15} ${r * 2} 0" stroke="#fff" stroke-opacity=".35" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>
        ${lights}`;
    }
    case 'gas':
      return `${[-0.62, -0.36, -0.1, 0.18, 0.44, 0.7].map((y, i) => `<rect x="${C - r}" y="${(C + y * r).toFixed(2)}" width="${r * 2}" height="${(r * (0.1 + (i % 3) * 0.05)).toFixed(2)}" fill="${i % 2 ? '#7a3412' : '#ffd0a0'}" fill-opacity="${i % 2 ? 0.45 : 0.3}"/>`).join('')}
        <ellipse cx="${C + r * 0.3}" cy="${C + r * 0.3}" rx="${r * 0.28}" ry="${r * 0.15}" fill="#9a3a14" fill-opacity=".85"/>
        <ellipse cx="${C + r * 0.3}" cy="${C + r * 0.3}" rx="${r * 0.15}" ry="${r * 0.07}" fill="#ffcfa0" fill-opacity=".7"/>`;
    case 'desert':
      return `<circle cx="${C - r * 0.25}" cy="${C - r * 0.15}" r="${r * 0.34}" fill="none" stroke="#ffd2a8" stroke-opacity=".6" stroke-width="${r * 0.06}"/>
        <circle cx="${C - r * 0.25}" cy="${C - r * 0.15}" r="${r * 0.2}" fill="#7a2410" fill-opacity=".55"/>
        <circle cx="${C - r * 0.25}" cy="${C - r * 0.15}" r="${r * 0.07}" fill="#ffb066">${twinkle(1.2)}</circle>
        <circle cx="${C + r * 0.45}" cy="${C + r * 0.35}" r="${r * 0.16}" fill="#5a1a0a" fill-opacity=".5"/>
        <circle cx="${C + r * 0.2}" cy="${C - r * 0.6}" r="${r * 0.09}" fill="#5a1a0a" fill-opacity=".45"/>
        <path d="M${p(-1, 0.45)} q ${r * 0.6} -${r * 0.15} ${r * 1.2} 0 t ${r} 0" stroke="#ffd2a8" stroke-opacity=".3" stroke-width="${r * 0.05}" fill="none"/>`;
    case 'forest':
      return `<path d="M${p(-0.9, -0.1)} q ${r * 0.4} -${r * 0.5} ${r * 0.9} -${r * 0.3} q ${r * 0.3} ${r * 0.3} -${r * 0.1} ${r * 0.55} q -${r * 0.5} ${r * 0.2} -${r * 0.8} -${r * 0.25} Z" fill="#1f6b4c" fill-opacity=".85"/>
        <path d="M${p(0.15, 0.25)} q ${r * 0.35} -${r * 0.1} ${r * 0.6} ${r * 0.15} q -${r * 0.1} ${r * 0.35} -${r * 0.45} ${r * 0.3} Z" fill="#1f6b4c" fill-opacity=".85"/>
        <path d="M${C + r * 0.05} ${C + r * 0.02} c ${r * 0.06} -${r * 0.1} ${r * 0.2} -${r * 0.04} ${r * 0.12} ${r * 0.08} l -${r * 0.12} ${r * 0.12} l -${r * 0.12} -${r * 0.12} c -${r * 0.08} -${r * 0.12} ${r * 0.06} -${r * 0.18} ${r * 0.12} -${r * 0.08} Z" fill="#7fd8ff" fill-opacity=".9"/>
        <path d="M${p(-1, -0.55)} q ${r * 0.8} -${r * 0.2} ${r * 2} ${r * 0.05}" stroke="#fff" stroke-opacity=".5" stroke-width="${r * 0.09}" fill="none" stroke-linecap="round"/>
        <path d="M${p(-0.7, 0.7)} q ${r * 0.6} -${r * 0.12} ${r * 1.3} 0" stroke="#fff" stroke-opacity=".35" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`;
    case 'ice': {
      const nodes: [number, number][] = [[-0.7, 0.3], [-0.35, -0.05], [0.05, 0.1], [0.3, -0.3], [0.65, -0.15]];
      const path = nodes.map(([x, y], i) => `${i ? 'L' : 'M'}${p(x, y)}`).join(' ');
      return `<path d="M${p(-0.6, -0.7)} l ${r * 0.3} ${r * 0.4} l ${r * 0.25} -${r * 0.1} M${p(0.2, 0.5)} l ${r * 0.3} ${r * 0.2} l ${r * 0.1} ${r * 0.3}" stroke="#7aa3bd" stroke-opacity=".6" stroke-width="${r * 0.04}" fill="none"/>
        <path d="${path}" stroke="#ff9a45" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round" stroke-dasharray="${r * 0.15} ${r * 0.08}"><animate attributeName="stroke-dashoffset" from="${r}" to="0" dur="2.4s" repeatCount="indefinite"/></path>
        ${nodes.map(([x, y], i) => `<circle cx="${(C + x * r).toFixed(2)}" cy="${(C + y * r).toFixed(2)}" r="${r * (i === 0 || i === nodes.length - 1 ? 0.09 : 0.055)}" fill="${i === nodes.length - 1 ? '#ffcf96' : '#fff'}"/>`).join('')}`;
    }
    case 'data':
      return `${[-0.6, -0.3, 0, 0.3, 0.6].map((y) => `<ellipse cx="${C}" cy="${(C + y * r).toFixed(2)}" rx="${(r * Math.sqrt(1 - y * y)).toFixed(2)}" ry="${(r * 0.08).toFixed(2)}" fill="none" stroke="#3a2a16" stroke-opacity=".45" stroke-width="${r * 0.03}"/>`).join('')}
        ${[0.35, 0.7].map((x) => `<ellipse cx="${C}" cy="${C}" rx="${(r * x).toFixed(2)}" ry="${r}" fill="none" stroke="#3a2a16" stroke-opacity=".35" stroke-width="${r * 0.03}"/>`).join('')}
        <circle cx="${C - r * 0.3}" cy="${C - r * 0.3}" r="${r * 0.06}" fill="#9cc3dd">${twinkle(1.1)}</circle>
        <circle cx="${C + r * 0.35}" cy="${C + r * 0.05}" r="${r * 0.06}" fill="#9cc3dd">${twinkle(1.7)}</circle>`;
    case 'lava':
      return `<path d="M${p(-0.9, -0.2)} l ${r * 0.4} ${r * 0.1} l ${r * 0.2} ${r * 0.35} l ${r * 0.35} -${r * 0.05} l ${r * 0.2} ${r * 0.3} M${p(-0.2, -0.8)} l ${r * 0.1} ${r * 0.4} l ${r * 0.35} ${r * 0.1} M${p(0.3, -0.1)} l ${r * 0.5} -${r * 0.2}" stroke="#ff7a2a" stroke-width="${r * 0.06}" fill="none" stroke-linecap="round"><animate attributeName="stroke-opacity" values=".55;1;.55" dur="2.2s" repeatCount="indefinite"/></path>
        <circle cx="${C + r * 0.1}" cy="${C - r * 0.1}" r="${r * 0.08}" fill="#ffcf96"/>
        <circle cx="${C + r * 0.1}" cy="${C - r * 0.1}" r="${r * 0.08}" fill="none" stroke="#ffcf96" stroke-width="${r * 0.03}"><animate attributeName="r" values="${r * 0.08};${r * 0.6}" dur="2.4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".9;0" dur="2.4s" repeatCount="indefinite"/></circle>`;
    case 'crystal': {
      const pts: [number, number][] = [[0, -1], [0.7, -0.6], [0.95, 0.15], [0.5, 0.85], [-0.35, 0.9], [-0.95, 0.25], [-0.75, -0.55]];
      const facets = pts.map(([x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return `<path d="M${p(0.1, 0.05)} L${p(x, y)} L${p(x2, y2)} Z" fill="${i % 2 ? '#fff6dc' : '#b89a5a'}" fill-opacity="${i % 2 ? 0.28 : 0.22}" stroke="#fff3d6" stroke-opacity=".45" stroke-width="${r * 0.025}"/>`; }).join('');
      return `${facets}<circle cx="${C + r * 0.1}" cy="${C + r * 0.05}" r="${r * 0.07}" fill="#fff">${twinkle(1.6)}</circle>`;
    }
    case 'earth':
      return `<ellipse cx="${C - r * 0.35}" cy="${C - r * 0.2}" rx="${r * 0.55}" ry="${r * 0.32}" fill="#2e8a58" transform="rotate(-25 ${C - r * 0.35} ${C - r * 0.2})"/>
        <ellipse cx="${C + r * 0.48}" cy="${C + r * 0.42}" rx="${r * 0.42}" ry="${r * 0.24}" fill="#2e8a58" transform="rotate(20 ${C + r * 0.48} ${C + r * 0.42})"/>
        <ellipse cx="${C + r * 0.3}" cy="${C - r * 0.58}" rx="${r * 0.3}" ry="${r * 0.14}" fill="#2e8a58"/>
        <path d="M${p(-1, -0.45)} q ${r * 0.6} -${r * 0.25} ${r * 1.1} 0 t ${r} 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${r * 0.1}" stroke-linecap="round"/>`;
    case 'bloom': {
      const flowers = [[-0.4, -0.3], [0.3, -0.45], [0.1, 0.2], [-0.5, 0.4], [0.55, 0.35]].map(([x, y], i) => {
        const fx = C + x * r, fy = C + y * r, s = r * 0.07;
        return `<g fill="${i % 2 ? '#fff4f6' : '#ffd36b'}">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(fx + Math.cos((a * Math.PI) / 180) * s).toFixed(2)}" cy="${(fy + Math.sin((a * Math.PI) / 180) * s).toFixed(2)}" r="${(s * 0.7).toFixed(2)}"/>`).join('')}<circle cx="${fx.toFixed(2)}" cy="${fy.toFixed(2)}" r="${(s * 0.6).toFixed(2)}" fill="#e2793a"/></g>`;
      }).join('');
      return `<path d="M${p(-1, 0.1)} q ${r} -${r * 0.3} ${r * 2} 0" stroke="#d86a8a" stroke-opacity=".4" stroke-width="${r * 0.12}" fill="none"/>${flowers}`;
    }
  }
}

/* Extra moons: one copy behind the planet, one clipped copy (lower half of the orbit) in front of it */
function extraMoons(w: World, r: number, rnd: (n: number) => number) {
  const C = 60;
  if (w === 'desert') {
    // second moon (multiplayer)
    return `<circle r="${(r * 0.14).toFixed(2)}" fill="#e8c9a8"><animateMotion dur="${9 + rnd(4)}s" repeatCount="indefinite" path="M ${C - r * 1.9} ${C - r * 0.55} A ${r * 2} ${r * 0.62} -16 1 0 ${C + r * 1.9} ${C + r * 0.55} A ${r * 2} ${r * 0.62} -16 1 0 ${C - r * 1.9} ${C - r * 0.55}"/></circle>`;
  }
  if (w === 'gas') {
    return `<circle r="${(r * 0.1).toFixed(2)}" fill="#cfe6f3"><animateMotion dur="11s" repeatCount="indefinite" path="M ${C - r * 2.3} ${C} A ${r * 2.3} ${r * 0.5} 0 1 0 ${C + r * 2.3} ${C} A ${r * 2.3} ${r * 0.5} 0 1 0 ${C - r * 2.3} ${C}"/></circle>`;
  }
  return '';
}

/* Small things standing on or near the surface (outside the clip) */
function extras(w: World, r: number, rnd: (n: number) => number) {
  const C = 60;
  if (w === 'earth') {
    // a tiny tree and a tiny house on top of the little world
    const top = C - r;
    return `<g>
      <rect x="${C - r * 0.32}" y="${top - r * 0.12}" width="${r * 0.04}" height="${r * 0.2}" fill="#6b4a2b"/>
      <circle cx="${C - r * 0.3}" cy="${top - r * 0.2}" r="${r * 0.13}" fill="#3fa36a"/>
      <rect x="${C + r * 0.12}" y="${top - r * 0.1}" width="${r * 0.2}" height="${r * 0.16}" fill="#ede5d5"/>
      <path d="M${C + r * 0.09} ${top - r * 0.09} L${C + r * 0.22} ${top - r * 0.24} L${C + r * 0.35} ${top - r * 0.09} Z" fill="#c4531c"/>
      <rect x="${C + r * 0.19}" y="${top - r * 0.04}" width="${r * 0.05}" height="${r * 0.07}" fill="#ffd58a"/>
    </g>`;
  }
  if (w === 'bloom') {
    return `<path d="M${C} ${C - r - r * 0.32} c ${r * 0.06} -${r * 0.1} ${r * 0.2} -${r * 0.04} ${r * 0.12} ${r * 0.08} l -${r * 0.12} ${r * 0.12} l -${r * 0.12} -${r * 0.12} c -${r * 0.08} -${r * 0.12} ${r * 0.06} -${r * 0.18} ${r * 0.12} -${r * 0.08} Z" fill="#ff7a9a"><animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="2.6s" repeatCount="indefinite"/></path>`;
  }
  return '';
}

export function patchSVG(m: M) {
  const r0 = rng(m.code);
  const id = m.code.replace(/\W/g, '');
  const w: World = (m.world && WORLDS.includes(m.world) ? m.world : 'data') as World;
  const [main, deep, ring] = PALETTE[w];
  const tilt = r0(50) - 25;
  const tilt2 = r0(120) + 30;
  const pr = 13 + r0(3);
  const orbit = 7 + r0(6);
  const dur = 7 + r0(6);
  const ticks = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r1 = i % 4 === 0 ? 51.5 : 53.5;
    return `M${(60 + Math.cos(a) * r1).toFixed(2)} ${(60 + Math.sin(a) * r1).toFixed(2)} L${(60 + Math.cos(a) * 56).toFixed(2)} ${(60 + Math.sin(a) * 56).toFixed(2)}`;
  }).join(' ');
  const stars = Array.from({ length: 7 }, () => {
    const x = 24 + r0(72), y = 22 + r0(56), d = (1.6 + r0(30) / 10).toFixed(1);
    return `<circle cx="${x}" cy="${y}" r="${(r0(8) + 4) / 10}" fill="#ede5d5"><animate attributeName="opacity" values=".15;1;.15" dur="${d}s" begin="${(r0(20) / 10).toFixed(1)}s" repeatCount="indefinite"/></circle>`;
  }).join('');
  const ringPath = (front: boolean) => `M 18 60 A 42 11 0 0 ${front ? 0 : 1} 102 60`;
  const xm = extraMoons(w, pr, rng(m.code + 'x'));
  const moon = `<circle r="2.3" fill="#fff6e8"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M 18 60 A 42 11 0 1 0 102 60 A 42 11 0 1 0 18 60"/></circle>`;
  return `<g style="color:#ede5d5">
  <defs>
    <radialGradient id="pg-${id}" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="#fff6e8"/><stop offset=".28" stop-color="${main}"/><stop offset=".78" stop-color="${deep}"/><stop offset="1" stop-color="#05060a"/></radialGradient>
    <radialGradient id="gl-${id}"><stop offset="0" stop-color="${main}" stop-opacity=".45"/><stop offset="1" stop-color="${main}" stop-opacity="0"/></radialGradient>
    <radialGradient id="bg-${id}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#1b2030"/><stop offset="1" stop-color="#07080c"/></radialGradient>
    <radialGradient id="sh-${id}" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#05060a" stop-opacity="0"/><stop offset="1" stop-color="#05060a" stop-opacity=".72"/></radialGradient>
    <path id="tx-${id}" d="M 13 60 A 47 47 0 0 0 107 60"/>
    <clipPath id="cp-${id}"><circle cx="60" cy="60" r="${pr}"/></clipPath>
    <clipPath id="fr-${id}"><rect x="0" y="60" width="120" height="60"/></clipPath>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#bg-${id})"/>
  <path d="${ticks}" stroke="currentColor" stroke-opacity=".3" stroke-width=".8"/>
  <circle cx="60" cy="60" r="56.5" fill="none" stroke="currentColor" stroke-opacity=".45"/>
  <circle class="p-spin" cx="60" cy="60" r="44" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-dasharray="1.5 4"/>
  ${stars}
  <g class="p-spin p-spin--slow"><ellipse cx="60" cy="60" rx="34" ry="${orbit}" fill="none" stroke="#9cc3dd" stroke-opacity=".35" stroke-dasharray="2 3" transform="rotate(${tilt2} 60 60)"/></g>
  <circle cx="60" cy="60" r="${pr * 2.3}" fill="url(#gl-${id})"/>
  <g transform="rotate(${tilt} 60 60)">
    <path d="${ringPath(false)}" fill="none" stroke="${ring}" stroke-width="2.4" stroke-opacity=".35"/>
    <path d="${ringPath(false)}" fill="none" stroke="#ede5d5" stroke-width=".6" stroke-opacity=".45"/>
    ${moon}${xm}
    <circle cx="60" cy="60" r="${pr}" fill="url(#pg-${id})"/>
    <g clip-path="url(#cp-${id})">${surface(w, pr, id, r0)}<circle cx="60" cy="60" r="${pr}" fill="url(#sh-${id})"/></g>
    <circle cx="60" cy="60" r="${pr + 0.6}" fill="none" stroke="${main}" stroke-opacity=".35" stroke-width="1.2"/>
    ${extras(w, pr, r0)}
    <path d="${ringPath(true)}" fill="none" stroke="${ring}" stroke-width="2.8"/>
    <path d="${ringPath(true)}" fill="none" stroke="#fff3df" stroke-width=".7" stroke-opacity=".8"/>
    <g clip-path="url(#fr-${id})">${moon}${xm}</g>
  </g>
  <text font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.6" fill="currentColor" fill-opacity=".75"><textPath href="#tx-${id}" startOffset="50%" text-anchor="middle">${m.code} · ${m.year}</textPath></text></g>`;
}

// The badge a mission shows: its custom emblem if it has one, otherwise its planet.
export function badgeSVG(m: M & { emblem?: Emblem }) {
  return m.emblem ? emblemSVG(m.emblem, m.code, m.year) : patchSVG(m);
}
