// ─────────────────────────────────────────────────────────────
//  Easter eggs. Small, harmless, and a bit silly.
//  Try: the Konami code, typing "magnus", "spice" or "hire",
//  clicking the moon (3x), the star, the satellite, or the logo (3x).
// ─────────────────────────────────────────────────────────────
import gsap from 'gsap';

type Opts = { warp: (seconds: number) => void; reduce: boolean };

/* "Incoming transmission" toast */
let toastTimer: number | undefined;
export function toast(text: string, kicker = 'Incoming transmission') {
  let el = document.querySelector<HTMLDivElement>('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<p class="toast__k"><i></i><span></span></p><p class="toast__t"></p>';
    document.body.appendChild(el);
  }
  el.querySelector('.toast__k span')!.textContent = kicker;
  el.querySelector('.toast__t')!.textContent = text;
  el.classList.remove('is-on');
  void el.offsetWidth; // restart the entrance animation
  el.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el!.classList.remove('is-on'), 4600);
}

export function initEggs({ warp, reduce }: Opts) {
  /* Konami code → hyperdrive */
  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let k = 0;
  /* Typed words */
  let typed = '';
  const words: Record<string, () => void> = {
    magnus: () => toast('Magnus, if you are reading this: rematch? Technically I am still undefeated.', 'Message to M. Carlsen'),
    spice: () => {
      toast('The spice must flow.', 'Arrakis control');
      document.body.animate([{ filter: 'sepia(0) saturate(1)' }, { filter: 'sepia(.6) saturate(1.6)' }, { filter: 'sepia(0) saturate(1)' }], { duration: 2400, easing: 'ease-in-out' });
    },
    hire: () => toast('Excellent decision. The contact section is at the bottom — no countdown required.', 'Recruiter detected'),
    hello: () => toast('Hello there. Thanks for exploring this far.', 'Signal received'),
  };

  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName))) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    k = key === konami[k] ? k + 1 : key === konami[0] ? 1 : 0;
    if (k === konami.length) {
      k = 0;
      warp(4);
      toast('Hyperdrive engaged. Please keep your arms inside the portfolio.', 'Konami protocol');
    }
    if (key.length === 1) {
      typed = (typed + key).slice(-12);
      for (const w in words) if (typed.endsWith(w)) { words[w](); typed = ''; }
    }
  });

  /* Moon: "That's no moon." */
  const moon = document.querySelector('[data-layer="moon"]');
  let moonClicks = 0;
  moon?.addEventListener('click', () => {
    moonClicks++;
    if (!reduce) gsap.fromTo(moon, { rotate: 0 }, { rotate: 360, duration: 0.8, ease: 'power2.inOut', transformOrigin: '50% 50%' });
    if (moonClicks === 3) { moonClicks = 0; toast('That’s no moon.', 'Long-range scan'); }
  });

  /* Star */
  document.querySelector('[data-layer="sun"] .sun__svg')?.addEventListener('click', () =>
    toast('Please don’t look directly at the star. It has feelings, and also 5,800 K.', 'Safety notice'),
  );

  /* Footer satellite */
  document.querySelector('.sat')?.addEventListener('click', () => toast('beep · boop · telemetry received. Satellite says hi.', 'Downlink'));

  /* Logo ×3 → barrel roll */
  let logoClicks = 0, logoTimer = 0;
  document.querySelector('.mark')?.addEventListener('click', () => {
    logoClicks++;
    window.clearTimeout(logoTimer);
    logoTimer = window.setTimeout(() => (logoClicks = 0), 700);
    if (logoClicks === 3 && !reduce) {
      logoClicks = 0;
      gsap.fromTo('main', { rotation: 0 }, { rotation: 360, duration: 1.3, ease: 'power3.inOut', transformOrigin: '50% 50vh', clearProps: 'transform' });
      toast('Do a barrel roll!', 'Wingmate');
    }
  });

  /* Tab away → signal lost */
  const title = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? 'Signal lost… come back 📡' : title;
  });

  /* A note for developers who open the console */
  const css = 'font: 12px/1.5 monospace; color: #e2793a;';
  // eslint-disable-next-line no-console
  console.log(
    `%c
        /\\
       /  \\      Mission Log — console access granted.
      |    |
      | IU |     Hey, fellow developer. Thanks for looking under the hood.
      |    |     Built with Astro, GSAP and Lenis. No frameworks were harmed.
     /|    |\\
    / |    | \\   Try the Konami code. Or type "magnus".
   /__|____|__\\
       ||||      Want to talk code? utochkinihor@gmail.com
       ''''
`,
    css,
  );
}
