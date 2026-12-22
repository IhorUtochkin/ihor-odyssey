// ─────────────────────────────────────────────────────────────
//  The crew: Cadet (astronaut) and Hover (camera drone).
//  Each function returns the inside of an <svg viewBox="0 0 200 200">.
//  Same palette and line weights as Station 2028:
//    ink #1d150c / #2a1e13, metal #3a2a1b, suit #ede5d5 → #cfc4b0, rust #a03f13, spice #e2793a, ice #9cc3dd.
//  `id` keeps gradient ids unique when the same character appears twice on a page.
// ─────────────────────────────────────────────────────────────

const INK = '#1d150c', INK2 = '#2a1e13', METAL = '#3a2a1b', RUST = '#a03f13', SPICE = '#e2793a', ICE = '#9cc3dd';

import { cadet, CADET } from './cadet';
export { cadet, CADET, POSES, ACCENT, Rig } from './cadet';
export type { CadetPose } from './cadet';
export type HoverPose = 'idle' | 'fly' | 'photo';

const shadow = (cx: number, rx: number, o = 0.22) => `<ellipse cx="${cx}" cy="183" rx="${rx}" ry="4" fill="${INK}" fill-opacity="${o}"/>`;

/* ───────────── Hover: a camera drone. Its "face" is the gimbal camera, which looks where it is interested. ───────────── */
export function hover(pose: HoverPose = 'idle', id = 'h') {
  const g = (n: string) => `${id}-${n}`;
  const rotor = (x: number, y: number, s = 1, back = false) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-6" y="-3" width="12" height="9" rx="3" fill="${back ? INK2 : METAL}"/>
      <rect x="-6.5" y="2" width="13" height="2" fill="${SPICE}" opacity="${back ? 0.6 : 1}"/>
      <rect x="-1.5" y="-7" width="3" height="5" rx="1" fill="${INK}"/>
      <ellipse class="hv-prop" cx="0" cy="-7.5" rx="24" ry="4.4" fill="#ede5d5" fill-opacity="${back ? 0.14 : 0.22}"/>
      <path class="hv-blade" d="M-21 -7.5 h42" stroke="#ede5d5" stroke-opacity="${back ? 0.4 : 0.7}" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;
  const tilt = pose === 'fly' ? 'rotate(-10 100 100)' : pose === 'photo' ? 'rotate(4 100 100)' : '';
  const camTilt = pose === 'photo' ? 18 : pose === 'fly' ? -10 : 6;
  const flash = `<g class="hv-flash${pose === 'photo' ? ' is-on' : ''}" transform="translate(108 132)"><circle r="16" fill="#fff6dc" opacity=".35"/><path d="M0 -22 L3 -4 L22 0 L3 4 L0 22 L-3 4 L-22 0 L-3 -4 Z" fill="#fff6dc"/></g>`;
  const trail = pose === 'fly'
    ? `<g stroke="#ede5d5" stroke-linecap="round" opacity=".35"><path d="M22 96 h26"/><path d="M14 108 h30"/><path d="M28 120 h18"/></g>`
    : '';
  return `
  <defs>
    <linearGradient id="${g('shell')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ef"/><stop offset=".6" stop-color="#e6dccb"/><stop offset="1" stop-color="#c9bea9"/></linearGradient>
    <radialGradient id="${g('cam')}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#5a4632"/><stop offset="1" stop-color="${INK}"/></radialGradient>
    <radialGradient id="${g('glass')}" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#e6f3fa"/><stop offset=".45" stop-color="${ICE}"/><stop offset="1" stop-color="#2c4a63"/></radialGradient>
  </defs>
  ${shadow(100, pose === 'fly' ? 22 : 30, 0.12)}
  ${trail}
  <g class="hv-body"><g transform="${tilt}">
    <g stroke="${INK2}" stroke-width="5" stroke-linecap="round"><path d="M84 86 L64 72"/><path d="M116 86 L136 72"/></g>
    ${rotor(64, 70, 0.82, true)}${rotor(136, 70, 0.82, true)}
    <g stroke="${METAL}" stroke-width="6" stroke-linecap="round"><path d="M80 96 L48 94"/><path d="M120 96 L152 94"/></g>
    <path d="M74 110 L68 128 M126 110 L132 128 M62 128 h12 M126 128 h12" stroke="${INK2}" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="66" y="76" width="68" height="36" rx="17" fill="url(#${g('shell')})"/>
    <path d="M70 84 C 84 78 116 78 130 84" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M72 100 h56" stroke="#cfc4b0" stroke-width="1.2"/>
    <g fill="#b8ad99"><rect x="90" y="86" width="20" height="2" rx="1"/><rect x="92" y="90.5" width="16" height="2" rx="1"/></g>
    <rect x="76" y="103" width="48" height="10" rx="5" fill="${INK2}"/>
    <circle cx="84" cy="108" r="1.8" fill="${ICE}"/><circle cx="116" cy="108" r="1.8" fill="${SPICE}"/>
    ${rotor(48, 92)}${rotor(152, 92)}
    <path d="M90 112 v8 a10 10 0 0 0 20 0 v-8" fill="none" stroke="${INK2}" stroke-width="3.6"/>
    <g transform="rotate(${camTilt} 100 124)">
      <g class="hv-cam">
        <circle cx="100" cy="124" r="14" fill="url(#${g('cam')})"/>
        <path d="M90 116 A 13 13 0 0 1 104 111" fill="none" stroke="#8a6a45" stroke-width="2" stroke-linecap="round" opacity=".7"/>
        <g class="hv-lens">
          <circle cx="104" cy="126" r="8.5" fill="${INK}" stroke="#5a4632" stroke-width="1.4"/>
          <circle class="hv-ring" cx="104" cy="126" r="7" fill="none" stroke="${ICE}" stroke-width=".8" opacity=".55"/>
          <circle cx="104" cy="126" r="5.6" fill="url(#${g('glass')})"/>
          <circle cx="102" cy="124" r="1.6" fill="#fff" opacity=".9"/>
          <ellipse class="hv-shutter" cx="104" cy="126" rx="5.8" ry="5.8" fill="${INK}"/>
        </g>
        <circle class="hv-rec" cx="91" cy="131" r="1.6" fill="${SPICE}"/>
      </g>
    </g>
  </g></g>
  ${flash}`;
}

// Tight framing for small sizes (viewBox values): the drawings sit in a 200×200 canvas with room for poses.
export const box = { cadet: CADET.box, hover: '20 56 160 92' };

export const crew = { cadet, hover };
