// Cinematic page transitions: black bars close, the next page loads, the bars open.
import gsap from 'gsap';

export function initTransitions({ reduce, onEnter }: { reduce: boolean; onEnter: boolean }) {
  const bars = Array.from(document.querySelectorAll<HTMLElement>('.letterbox'));
  if (!bars.length || reduce) return;
  gsap.set('.letterbox--top', { transformOrigin: '50% 0%' });
  gsap.set('.letterbox--bot', { transformOrigin: '50% 100%' });
  if (onEnter) {
    gsap.set(bars, { height: '50vh', scaleY: 1 });
    gsap.to(bars, { height: 0, duration: 1.1, ease: 'expo.inOut', delay: 0.05 });
  }
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href') || '';
    // only other pages of this site (index.html#..., mission-*.html, ...), not in-page anchors
    if (!/\.html(#.*)?$/.test(href) || href.startsWith('http')) return;
    const here = location.pathname.split('/').pop() || 'index.html';
    if (href.split('#')[0] === here) return;
    e.preventDefault();
    gsap.killTweensOf(bars);
    gsap.set(bars, { scaleY: 1 });
    gsap.to(bars, { height: '50vh', duration: 0.6, ease: 'expo.in', onComplete: () => { location.href = href; } });
  });
  // coming back via the browser's back button: make sure the bars are open
  addEventListener('pageshow', (ev) => { if ((ev as PageTransitionEvent).persisted) gsap.set(bars, { height: 0 }); });
}
