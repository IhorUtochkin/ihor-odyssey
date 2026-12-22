// ─────────────────────────────────────────────────────────────
//  Extras: ambient space sound (generated live, off by default),
//  keyboard navigation (J / K, ?), and the mission clock.
// ─────────────────────────────────────────────────────────────
import { toast } from './eggs';

/* ── Ambient sound: a soft drone + filtered noise "wind". No audio files. ── */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let soundOn = false;
let lastBlip = 0;

function buildAudio() {
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  filter.Q.value = 0.7;
  filter.connect(master);

  // Two low, slightly detuned tones
  [55, 82.6, 110.3].forEach((f, i) => {
    const o = ctx!.createOscillator();
    o.type = i === 2 ? 'triangle' : 'sine';
    o.frequency.value = f;
    const g = ctx!.createGain();
    g.gain.value = i === 2 ? 0.05 : 0.11;
    o.connect(g).connect(filter);
    o.start();
  });

  // Slow breathing of the filter
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.06;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 160;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  // Soft noise, like distant solar wind
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.5; }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 320;
  bp.Q.value = 0.6;
  const ng = ctx.createGain();
  ng.gain.value = 0.18;
  noise.connect(bp).connect(ng).connect(master);
  noise.start();
}

function setSound(on: boolean, btn: HTMLElement) {
  try {
    if (!ctx) buildAudio();
    if (!ctx || !master) return;
    soundOn = on;
    const t = ctx.currentTime;
    if (on) ctx.resume();
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(on ? 0.22 : 0, t + (on ? 2.2 : 0.8));
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('is-on', on);
    if (!on) window.setTimeout(() => !soundOn && ctx?.suspend(), 900);
  } catch {
    btn.remove(); // audio not allowed here: hide the control
  }
}

/* A tiny, quiet blip on hover (only when sound is on) */
function blip() {
  if (!soundOn || !ctx || !master) return;
  const now = performance.now();
  if (now - lastBlip < 70) return;
  lastBlip = now;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(1320, t);
  o.frequency.exponentialRampToValueAtTime(1980, t + 0.05);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 0.1);
}

type Opts = { scrollTo: (y: number) => void; reduce: boolean };

export function initExtras({ scrollTo }: Opts) {
  /* Sound toggle */
  const btn = document.querySelector<HTMLElement>('[data-sound]');
  btn?.addEventListener('click', () => {
    setSound(!soundOn, btn);
    if (soundOn) toast('Ambient sound on. Headphones recommended.', 'Audio');
  });
  document.addEventListener('pointerover', (e) => {
    if ((e.target as Element).closest?.('a, button, [data-hover]')) blip();
  });

  /* Keyboard: J / K = next / previous chapter, ? = help */
  const stops = () => [document.querySelector('#launch'), ...document.querySelectorAll('[data-chapter]')].filter(Boolean) as HTMLElement[];
  const absTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.metaKey || e.ctrlKey || e.altKey || (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName)))) return;
    const key = e.key.toLowerCase();
    if (key === 'j' || key === 'k') {
      const list = stops().map(absTop).sort((a, b) => a - b);
      const y = window.scrollY + 4;
      const target = key === 'j' ? list.find((v) => v > y + 2) : [...list].reverse().find((v) => v < y - 8);
      if (target !== undefined) { e.preventDefault(); scrollTo(target); }
    } else if (e.key === '?') {
      toast('J / K — next or previous chapter.  Esc — close menu.  There are also a few secrets on this page…', 'Keyboard');
    }
  });

  /* Mission clock: time since you arrived */
  const clock = document.querySelector('[data-met]');
  if (clock) {
    const start = performance.now();
    const tick = () => {
      const s = Math.floor((performance.now() - start) / 1000);
      clock.textContent = `T+${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    };
    tick();
    window.setInterval(tick, 1000);
  }
}
