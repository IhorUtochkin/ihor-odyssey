// ─────────────────────────────────────────────────────────────
//  The name as a neon sign.
//   · Start-up: every letter begins as a dim, unlit tube and switches on with a short stutter, in random order.
//     The three "broken" letters (the R, T and H the Cadets sit and hang on) come on last and struggle the most.
//   · Afterwards: now and then one of the broken letters buzzes and flickers, sometimes going dark for a moment.
//     Each flicker is announced with a 'neon:flicker' event, so the Cadet on that letter can react.
//  Only opacity changes per letter; the glow itself is a fixed style on each line.
// ─────────────────────────────────────────────────────────────
import { gsap } from 'gsap';

const DIM = 0.11; // an unlit tube is still faintly visible
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export type Broken = { el: HTMLElement; letter: 'R' | 'T' | 'H' };

/** the broken letters: last letter of line 1 (R), 2nd and 5th of line 2 (T, H) */
export function brokenLetters(lines: HTMLElement[][]): Broken[] {
  const out: Broken[] = [];
  if (lines[0]?.length) out.push({ el: lines[0][lines[0].length - 1], letter: 'R' });
  if (lines[1]?.[1]) out.push({ el: lines[1][1], letter: 'T' });
  if (lines[1]?.[4]) out.push({ el: lines[1][4], letter: 'H' });
  return out;
}

/** a stutter: a list of [on?, seconds] steps that ends lit */
function stutter(hard: boolean): [boolean, number][] {
  const steps: [boolean, number][] = [];
  const n = hard ? (5 + Math.random() * 4) | 0 : (2 + Math.random() * 3) | 0;
  for (let i = 0; i < n; i++) {
    steps.push([true, rand(0.03, 0.11)]);
    // the broken ones give up for a moment once or twice before they catch
    steps.push([false, rand(0.06, hard && (i === 1 || i === n - 2) ? 0.55 : 0.2)]);
  }
  steps.push([true, 0]);
  return steps;
}

/** the start-up, as a timeline to place inside the intro (about 3.5 s) */
export function neonStartup(chars: HTMLElement[], broken: Broken[]) {
  const tl = gsap.timeline();
  const brokenEls = new Set(broken.map((b) => b.el));
  gsap.set(chars, { opacity: DIM });
  chars.forEach((c) => {
    const hard = brokenEls.has(c);
    let at = hard ? rand(1.5, 2.1) : rand(0, 1.5);
    for (const [on, dur] of stutter(hard)) {
      tl.set(c, { opacity: on ? 1 : DIM }, at);
      at += dur;
    }
  });
  return tl;
}

/** afterwards: the broken letters flicker every so often, for as long as the page is open */
export function neonFlicker(broken: Broken[]) {
  if (!broken.length) return;
  let busy = false;
  const flicker = () => {
    if (busy || document.hidden) return;
    const b = broken[(Math.random() * broken.length) | 0];
    const long = Math.random() < 0.25; // sometimes it goes dark for a moment
    busy = true;
    const tl = gsap.timeline({ onComplete: () => { busy = false; gsap.set(b.el, { opacity: 1 }); } });
    let at = 0;
    const n = (2 + Math.random() * 4) | 0;
    for (let i = 0; i < n; i++) {
      tl.set(b.el, { opacity: rand(DIM, 0.45) }, at); at += rand(0.04, 0.1);
      tl.set(b.el, { opacity: 1 }, at); at += rand(0.05, 0.16);
    }
    if (long) {
      tl.set(b.el, { opacity: DIM }, at); at += rand(0.7, 1.3);
      for (const [on, d] of stutter(true)) { tl.set(b.el, { opacity: on ? 1 : DIM }, at); at += d; }
    }
    document.dispatchEvent(new CustomEvent('neon:flicker', { detail: { letter: b.letter, long } }));
  };
  const loop = () => { flicker(); window.setTimeout(loop, rand(5500, 12000)); };
  window.setTimeout(loop, rand(4000, 7000));
}

/** a small neon start-up for any group of lit readouts (the telemetry), when they come into view */
export function neonOn(els: HTMLElement[], trigger: Element) {
  if (!els.length) return;
  gsap.set(els, { opacity: DIM });
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const tl = gsap.timeline({ delay: 0.25 });
    els.forEach((el, i) => {
      let at = rand(0, 0.5) + i * 0.08;
      for (const [on, dur] of stutter(Math.random() < 0.3)) { tl.set(el, { opacity: on ? 1 : DIM }, at); at += dur; }
    });
  }, { threshold: 0.35 });
  io.observe(trigger);
}
